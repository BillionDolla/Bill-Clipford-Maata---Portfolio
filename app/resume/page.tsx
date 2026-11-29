import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import PrintButton from "./print-button";

export const metadata: Metadata = {
  title: "Resume | Bill Clipford A. Maata",
  description:
    "Resume for Bill Clipford A. Maata, a full stack web developer in Tubigon, Bohol.",
};

const skillGroups = [
  {
    name: "Frontend",
    skills: "HTML, CSS, JavaScript, TypeScript, React, Next.js, Tailwind CSS",
  },
  { name: "Backend", skills: "PHP, Laravel, Node.js, REST APIs" },
  { name: "Database", skills: "MySQL, PostgreSQL, Firebase, MongoDB" },
  {
    name: "Creative",
    skills:
      "Adobe Photoshop, Adobe Illustrator, Adobe Premiere Pro, CSS Animation, Framer Motion, GSAP",
  },
  {
    name: "Tools",
    skills: "Git, GitHub, VS Code, Vercel, ChatGPT, GitHub Copilot",
  },
];

const projects = [
  {
    name: "Sports Tournament Management System",
    description:
      "A web based system for managing sports tournaments, teams, schedules, and competition information.",
    technologies: "Laravel, PHP, MySQL, JavaScript",
  },
  {
    name: "Barangay Appointment Scheduling System",
    description:
      "A Flutter application for arranging community service appointments, using local storage.",
    technologies: "Flutter, Dart, Local Storage",
  },
  {
    name: "BarangayConnect",
    description:
      "A community issue reporting system for submitting and monitoring local concerns.",
    technologies: "Web Development, Database Management",
  },
  {
    name: "Interactive Business Website",
    description:
      "A responsive website project exploring interactive elements, animated sections, and clear navigation.",
    technologies: "React, Next.js, Tailwind CSS",
  },
];

const resumePdfUrl = "/Bill-Clipford-Maata-Full-Stack-Developer-Resume.pdf";
const resumeDriveUrl =
  "https://drive.google.com/file/d/1u0A5n__noBP1zNQwcCv8Tl4Fejf06buc/view?usp=sharing";

export default function ResumePage() {
  return (
    <main className="resume-page">
      <div className="resume-actionbar">
        <Link className="resume-back-link" href="/">
          <ArrowLeft size={15} />
          BACK TO PORTFOLIO
        </Link>
        <div className="resume-action-links">
          <a className="resume-file-button" href={resumePdfUrl} download>
            DOWNLOAD PDF
          </a>
          <a
            className="resume-file-button"
            href={resumeDriveUrl}
            target="_blank"
            rel="noreferrer"
          >
            GOOGLE DRIVE
          </a>
          <PrintButton />
        </div>
      </div>

      <header className="resume-header">
        <p className="resume-kicker">DEVELOPER · DESIGNER · PROBLEM SOLVER</p>
        <h1>Bill Clipford A. Maata</h1>
        <p className="resume-role">Full Stack Web Developer</p>
        <div className="resume-contact">
          <span>Tubigon, Bohol, Philippines</span>
          <a href="mailto:maatabillclipford@gmail.com">
            maatabillclipford@gmail.com
          </a>
          <a href="https://github.com/BillionDolla" target="_blank" rel="noreferrer">
            GitHub <ArrowUpRight size={12} />
          </a>
          <a
            href="https://www.linkedin.com/in/bill-clipford-maata-867a48452"
            target="_blank"
            rel="noreferrer"
          >
            LinkedIn <ArrowUpRight size={12} />
          </a>
        </div>
      </header>

      <section className="resume-section">
        <h2>PROFILE</h2>
        <p>
          I’m a developer with an interest in creating digital experiences that
          are both functional and visually engaging. I enjoy working on
          websites, applications, and interface design, and exploring different
          technologies to bring ideas to life.
        </p>
      </section>

      <section className="resume-section">
        <h2>DEVELOPMENT LEARNING</h2>
        <div className="resume-experience-heading">
          <h3>Self directed and academic learning</h3>
          <span>2023 to 2026</span>
        </div>
        <p>
          Learning through personal, academic, and practice projects, including
          frontend layouts, application features, database concepts, testing,
          and iteration. This period reflects learning and project practice,
          not professional employment.
        </p>
      </section>

      <section className="resume-section">
        <h2>SELECTED PROJECTS</h2>
        <div className="resume-projects">
          {projects.map((project) => (
            <article className="resume-project" key={project.name}>
              <h3>{project.name}</h3>
              <p>{project.description}</p>
              <span>{project.technologies}</span>
            </article>
          ))}
        </div>
      </section>

      <section className="resume-section">
        <h2>TECHNOLOGIES &amp; TOOLS</h2>
        <dl className="resume-skills">
          {skillGroups.map((group) => (
            <div key={group.name}>
              <dt>{group.name}</dt>
              <dd>{group.skills}</dd>
            </div>
          ))}
        </dl>
      </section>

      <section className="resume-section resume-education">
        <h2>EDUCATION</h2>
        <div>
          <h3>Bachelor of Science in Information Technology Graduate</h3>
          <p>Mater Dei College</p>
        </div>
      </section>

      <footer className="resume-footer">
        <span>Work preference: remote / work from home</span>
        <Link href="/">Back to portfolio</Link>
      </footer>
      <p className="resume-print-note">
        Download the original PDF or use “Print / Save as PDF” for this web
        version.
      </p>
    </main>
  );
}
