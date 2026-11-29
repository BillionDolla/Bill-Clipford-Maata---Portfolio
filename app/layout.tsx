import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Bill Clipford A. Maata — Developer, Designer, Problem Solver",
  description:
    "Personal portfolio of Bill Clipford A. Maata, a full stack web developer exploring the intersection of development, design, and technology.",
  openGraph: {
    title: "Bill Clipford A. Maata — Developer, Designer, Problem Solver",
    description:
      "Projects, creative experiments, and notes from a developer and designer in Bohol, Philippines.",
    type: "website",
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
