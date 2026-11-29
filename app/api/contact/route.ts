const recipientEmail = "maatabillclipford@gmail.com";

type ContactSubmission = {
  name?: unknown;
  email?: unknown;
  message?: unknown;
  website?: unknown;
};

export async function POST(request: Request) {
  let submission: ContactSubmission;

  try {
    const body: unknown = await request.json();
    if (typeof body !== "object" || body === null) {
      return Response.json({ error: "Please check your message and try again." }, { status: 400 });
    }
    submission = body as ContactSubmission;
  } catch {
    return Response.json({ error: "Please check your message and try again." }, { status: 400 });
  }

  if (typeof submission.website === "string" && submission.website.trim()) {
    return Response.json({ error: "Please check your message and try again." }, { status: 400 });
  }

  const name =
    typeof submission.name === "string"
      ? submission.name.trim().replace(/[\r\n\t]+/g, " ")
      : "";
  const email = typeof submission.email === "string" ? submission.email.trim() : "";
  const message = typeof submission.message === "string" ? submission.message.trim() : "";

  if (
    !name ||
    name.length > 100 ||
    !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) ||
    email.length > 254 ||
    !message ||
    message.length > 5000
  ) {
    return Response.json({ error: "Please enter a name, valid email, and message under 5000 characters." }, { status: 400 });
  }

  const apiKey = process.env.RESEND_API_KEY;
  const from = process.env.CONTACT_FROM_EMAIL;
  if (!apiKey || !from) {
    return Response.json(
      { error: "The contact form is not configured yet. Please use the email link instead." },
      { status: 503 },
    );
  }

  try {
    const response = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${apiKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        from,
        to: [recipientEmail],
        reply_to: email,
        subject: `Portfolio message from ${name}`,
        text: `Name: ${name}\nEmail: ${email}\n\n${message}`,
      }),
      cache: "no-store",
    });

    if (!response.ok) {
      console.error("Contact message delivery failed with status:", response.status);
      return Response.json(
        { error: "Your message could not be delivered. Please try again or email directly." },
        { status: 502 },
      );
    }

    return Response.json({ success: true });
  } catch (error) {
    console.error("Contact message delivery request failed:", error);
    return Response.json(
      { error: "Your message could not be delivered. Please try again or email directly." },
      { status: 502 },
    );
  }
}
