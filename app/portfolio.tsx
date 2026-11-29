"use client";

import { type FormEvent, type ReactNode, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import {
  ArrowDown,
  ArrowDownRight,
  ArrowRight,
  ArrowUpRight,
  Menu,
  MousePointer2,
  MoveUpRight,
  X,
} from "lucide-react";

const projects = [
  {
    number: "01",
    title: "Sports Tournament",
    subtitle: "Management System",
    description:
      "A web based system for organizing sports tournaments, teams, schedules, and competition information.",
    stack: ["Laravel", "PHP", "MySQL", "JavaScript"],
    variant: "tournament",
  },
  {
    number: "02",
    title: "Barangay Appointment",
    subtitle: "Scheduling System",
    description:
      "A Flutter application focused on making community service appointments easier to arrange.",
    stack: ["Flutter", "Dart", "Local Storage"],
    variant: "appointment",
  },
  {
    number: "03",
    title: "BarangayConnect",
    subtitle: "Community Issue Reporting",
    description:
      "A community issue reporting system designed to make it easier to share local concerns.",
    stack: [],
    variant: "community",
  },
  {
    number: "04",
    title: "Interactive Business",
    subtitle: "Website",
    description:
      "A responsive website project exploring clear navigation, lively interactions, and a modern visual style.",
    stack: ["React", "Next.js", "Tailwind CSS"],
    variant: "business",
  },
];

const skillGroups = [
  ["Frontend", "HTML", "CSS", "JavaScript", "TypeScript", "React", "Next.js", "Tailwind CSS"],
  ["Backend", "PHP", "Laravel", "Node.js", "REST APIs"],
  ["Database", "MySQL", "PostgreSQL", "Firebase", "MongoDB"],
  [
    "Creative",
    "Adobe Photoshop",
    "Adobe Illustrator",
    "Adobe Premiere Pro",
    "CSS Animation",
    "Framer Motion",
    "GSAP",
  ],
  ["Tools", "Git", "GitHub", "VS Code", "Vercel", "ChatGPT", "GitHub Copilot"],
];

const processSteps = [
  ["01", "Understand", "Get clear on the idea, the people it is for, and what it needs to do."],
  ["02", "Plan", "Break the work into a manageable structure and decide what to build first."],
  ["03", "Design", "Shape the interface so the experience feels clear, useful, and considered."],
  ["04", "Develop", "Build the frontend and backend in small, understandable steps."],
  ["05", "Test", "Check the main flows, different screen sizes, and any issues along the way."],
  ["06", "Deploy", "Prepare the finished work for the web and keep improving it as needed."],
];

const contactEmail = "maatabillclipford@gmail.com";
const githubUrl = "https://github.com/BillionDolla";
const linkedInUrl = "https://www.linkedin.com/in/bill-clipford-maata-867a48452";
const resumePdfUrl = "/Bill-Clipford-Maata-Full-Stack-Developer-Resume.pdf";
const resumeDriveUrl =
  "https://drive.google.com/file/d/1u0A5n__noBP1zNQwcCv8Tl4Fejf06buc/view?usp=sharing";

function ProjectPreview({ variant }: { variant: string }) {
  return (
    <div className={`project-art project-art--${variant}`} aria-hidden="true">
      {variant === "tournament" && (
        <div className="tournament-mock">
          <div className="mock-top"><span>COURTSIDE</span><span>TOURNAMENT / 2025</span></div>
          <div className="mock-title">THE GAME<br /><i>IS ON.</i></div>
          <div className="bracket">
            <div><b>ROUND ONE</b><span>VS</span><b>ROUND TWO</b><span>VS</span></div>
            <ArrowRight size={17} />
            <div className="bracket-winner"><b>TEAM NORTH</b><span>FINAL</span></div>
          </div>
          <div className="mock-foot"><span>PLAY / COMPETE / CONNECT</span><span>01 / 04</span></div>
        </div>
      )}
      {variant === "appointment" && (
        <div className="appointment-mock">
          <div className="phone-notch" />
          <div className="appointment-head"><small>GOOD MORNING</small><strong>Your day,<br />made simpler.</strong></div>
          <div className="appointment-date"><span>MON<br /><b>12</b></span><span>TUE<br /><b>13</b></span><span className="date-active">WED<br /><b>14</b></span><span>THU<br /><b>15</b></span></div>
          <div className="appointment-slot"><span className="slot-dot" /><span><b>Service appointment</b><small>Appointment overview</small></span><ArrowUpRight size={17} /></div>
        </div>
      )}
      {variant === "community" && (
        <div className="community-mock">
          <div className="community-nav"><span><i /> barangay<span>connect</span></span><span>REPORT AN ISSUE ↗</span></div>
          <div className="community-copy"><small>YOUR COMMUNITY, IN THE LOOP</small><strong>Better places<br />start with <em>us.</em></strong><p>A space for neighbors to share what matters.</p></div>
          <div className="community-map"><span className="map-road road-one" /><span className="map-road road-two" /><span className="map-pin pin-one">!</span><span className="map-pin pin-two">!</span><span className="map-label">TUBIGON, BOHOL</span></div>
        </div>
      )}
      {variant === "business" && (
        <div className="business-mock">
          <div className="business-top"><b>COMMON GROUND</b><span>STUDIO / SHOP / STORY</span></div>
          <div className="business-sun" />
          <div className="business-copy"><small>MADE FOR SLOWER DAYS</small><strong>Find your<br />own <i>rhythm.</i></strong><span>EXPLORE THE COLLECTION <ArrowUpRight size={14} /></span></div>
          <div className="business-orbit orbit-a" /><div className="business-orbit orbit-b" />
        </div>
      )}
      <span className="preview-label">VISUAL STUDY: NOT A LIVE SCREENSHOT</span>
    </div>
  );
}

function HeroGraphic() {
  return (
    <motion.div
      className="hero-graphic"
      initial={{ opacity: 0, scale: 0.88, rotate: -9 }}
      animate={{ opacity: 1, scale: 1, rotate: 0 }}
      transition={{ duration: 1.1, delay: 0.35, ease: [0.2, 0.75, 0.2, 1] }}
      aria-hidden="true"
    >
      <svg viewBox="0 0 460 460" fill="none" xmlns="http://www.w3.org/2000/svg">
        <circle className="graphic-orbit graphic-orbit--one" cx="230" cy="230" r="177" />
        <circle className="graphic-orbit graphic-orbit--two" cx="230" cy="230" r="133" />
        <path className="graphic-path" d="M75 248C109 108 213 77 300 138C386 198 365 318 266 352C179 382 112 328 130 255C148 182 239 168 292 211" />
        <circle className="graphic-dot" cx="292" cy="211" r="8" />
        <circle className="graphic-dot graphic-dot--small" cx="75" cy="248" r="4" />
        <path className="graphic-cross" d="M352 92V112M342 102H362M116 352V370M107 361H125" />
        <text x="231" y="239" textAnchor="middle" className="graphic-monogram">BM</text>
      </svg>
      <span className="graphic-caption">A LITTLE BIT OF<br />ORDER IN THE CHAOS</span>
    </motion.div>
  );
}

function Reveal({
  children,
  className,
  delay = 0,
}: {
  children: ReactNode;
  className?: string;
  delay?: number;
}) {
  const reduceMotion = useReducedMotion();
  return (
    <motion.div
      className={className}
      initial={reduceMotion ? false : { opacity: 0, y: 28 }}
      whileInView={reduceMotion ? { opacity: 1 } : { opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: reduceMotion ? 0.01 : 0.65, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  );
}

export default function Portfolio() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeExperiment, setActiveExperiment] = useState("hover");
  const [formMessage, setFormMessage] = useState<{ text: string; isError: boolean } | null>(null);
  const [isSending, setIsSending] = useState(false);
  const [helloSent, setHelloSent] = useState(false);
  const [playgroundText, setPlaygroundText] = useState("");
  const [orbitPaused, setOrbitPaused] = useState(false);

  async function handleContactSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    setIsSending(true);
    setFormMessage(null);

    try {
      const formData = new FormData(form);
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: formData.get("name"),
          email: formData.get("email"),
          message: formData.get("message"),
          website: formData.get("website"),
        }),
      });
      const result: { error?: string } = await response.json();

      if (!response.ok) {
        setFormMessage({
          text: result.error ?? "Your message could not be sent. Please try again.",
          isError: true,
        });
        return;
      }

      form.reset();
      setFormMessage({ text: "Your message was sent. Thank you for getting in touch.", isError: false });
    } catch {
      setFormMessage({ text: "We could not send your message right now. Please try again.", isError: true });
    } finally {
      setIsSending(false);
    }
  }

  function closeMenu() {
    setMenuOpen(false);
  }

  return (
    <motion.main initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.55 }} id="top">
      <header className="site-header">
        <a className="wordmark" href="#top" aria-label="Bill Clipford A. Maata, back to top"><span>BM<span className="wordmark-dot">.</span></span><small>DEVELOPER / DESIGNER</small></a>
        <button className="menu-toggle" onClick={() => setMenuOpen(!menuOpen)} aria-label={menuOpen ? "Close menu" : "Open menu"} aria-expanded={menuOpen}>
          {menuOpen ? <X size={20} /> : <Menu size={20} />}
        </button>
        <nav className={menuOpen ? "main-nav main-nav--open" : "main-nav"} aria-label="Main navigation">
          {[["About", "#about"], ["Work", "#work"], ["Playground", "#playground"], ["Contact", "#contact"]].map(([label, href]) => (
            <a key={href} href={href} onClick={closeMenu}>{label}<span>↗</span></a>
          ))}
        </nav>
        <a className="header-note" href="#contact"><span className="availability-dot" /> OPEN TO IDEAS</a>
      </header>

      <section className="hero section-wrap" aria-labelledby="hero-title">
        <div className="hero-copy">
          <motion.p className="eyebrow hero-eyebrow" initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.18 }}>HELLO, I’M BILL CLIPFORD A. MAATA <span>| TUBIGON, BOHOL</span></motion.p>
          <h1 id="hero-title"><motion.span initial={{ opacity: 0, y: 38 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.75, delay: 0.28 }}>TURNING IDEAS</motion.span><motion.span initial={{ opacity: 0, y: 38 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.75, delay: 0.4 }}>INTO <i>DIGITAL</i></motion.span><motion.span initial={{ opacity: 0, y: 38 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.75, delay: 0.52 }}>EXPERIENCES<span className="accent-dot">.</span></motion.span></h1>
          <div className="hero-bottom">
            <p className="hero-description">Developer. Designer. Problem Solver.<br />Exploring the intersection of development, design, and technology through projects and creative experimentation.</p>
            <div className="hero-actions"><a className="button button--primary" href="#work">VIEW MY WORK <ArrowDownRight size={17} /></a><a className="button button--text" href="#about">ABOUT ME <ArrowDown size={16} /></a></div>
          </div>
        </div>
        <HeroGraphic />
        <a href="#about" className="scroll-cue"><span className="scroll-line" /> SCROLL TO EXPLORE <ArrowDown size={14} /></a>
        <div className="hero-index">PORTFOLIO / 2026</div>
      </section>

      <section id="about" className="section section-wrap about-section">
        <Reveal className="section-heading"><span className="eyebrow">01 / A LITTLE ABOUT ME</span><h2>GET TO KNOW <i>ME.</i></h2></Reveal>
        <div className="about-grid">
          <Reveal className="about-lead"><p>I’m a developer with an interest in creating digital experiences that are both functional and visually engaging.</p><span className="handwritten">curious by nature <ArrowDownRight size={20} /></span></Reveal>
          <Reveal className="about-body" delay={0.1}><p>I enjoy working on websites, applications, and interface design, figuring out how the pieces fit together and exploring different technologies to bring ideas to life.</p><p>My project work spans frontend interfaces, backend functionality, and database integration. I like learning by making, testing an idea, and refining it until it feels useful.</p><p>Outside the code, I’m drawn to creative digital design and the small details that make a product feel considered.</p></Reveal>
        </div>
        <Reveal className="timeline" delay={0.08}>
          <div className="timeline-head"><span className="eyebrow">LEARNING TIMELINE</span><span>2023 TO 2026 ONLY ↘</span></div>
          <div className="timeline-track">
            {[["2023", "Learning through projects", "Learning development through practical project work."], ["2024", "Building skills through practice", "Continuing to learn about interfaces, data, and application logic."], ["2025", "Exploring new approaches", "Learning by building, testing, and refining ideas."], ["2026", "Still learning", "Continuing to explore technologies and practice through projects."]].map(([year, title, detail], index) => (
              <div className="timeline-item" key={year}><span className={index === 3 ? "timeline-dot timeline-dot--active" : "timeline-dot"} /><small>{year}</small><strong>{title}</strong><p>{detail}</p></div>
            ))}
          </div>
          <p className="timeline-note">A learning timeline, not employment history. 2023 to 2026 reflects learning and project practice.</p>
        </Reveal>
        <Reveal className="education-strip"><span className="eyebrow">EDUCATION</span><p><strong>Bachelor of Science in Information Technology Graduate</strong><span>Mater Dei College</span></p><p><strong>Tubigon, Bohol</strong><span>Philippines · Work from home</span></p><p><strong>2023 to 2026</strong><span>Learning and project practice</span></p></Reveal>
      </section>

      <section className="section skills-section">
        <div className="section-wrap">
          <Reveal className="section-heading"><span className="eyebrow">02 / TOOLS I REACH FOR</span><h2>WHAT I’M <i>WORKING WITH.</i></h2><p className="section-intro">A practical toolkit I’m building through projects, practice, and plenty of curiosity.</p></Reveal>
          <div className="skills-list">
            {skillGroups.map(([category, ...skills], index) => (
              <Reveal className="skill-row" key={category} delay={index * 0.06}><span className="skill-index">0{index + 1}</span><h3>{category}</h3><div className="skill-tags">{skills.map((skill) => <span key={skill}>{skill}</span>)}</div><ArrowUpRight className="skill-arrow" size={18} /></Reveal>
            ))}
          </div>
          <p className="skill-footnote">These are technologies and tools I work with and continue to learn, not claims of expert level proficiency.</p>
        </div>
      </section>

      <section id="work" className="section section-wrap work-section">
        <Reveal className="section-heading work-heading"><div><span className="eyebrow">03 / A FEW THINGS I’VE BEEN MAKING</span><h2>SELECTED <i>PROJECTS.</i></h2></div><p>Project work and one concept.<br />A small collection of things I have made.</p></Reveal>
        <div className="projects-grid">
          {projects.map((project, index) => (
            <Reveal className={`project-card project-card--${index + 1}`} key={project.number} delay={index % 2 ? 0.08 : 0}>
              <div className="project-preview-wrap"><ProjectPreview variant={project.variant} /><span className="project-number">{project.number} / 04</span></div>
              <div className="project-content">
                <div className="project-title-line"><h3>{project.title}<br /><i>{project.subtitle}</i></h3><span className="project-arrow"><MoveUpRight size={20} /></span></div>
                <p className="project-description">{project.description}</p>
                {project.stack.length > 0 && <div className="project-stack">{project.stack.map((item) => <span key={item}>{item}</span>)}</div>}
                <span className="project-link-placeholder"><ArrowUpRight size={14} /> LIVE LINK NOT PROVIDED</span>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      <section id="playground" className="section playground-section">
        <div className="section-wrap playground-layout">
          <Reveal className="playground-intro"><span className="eyebrow">04 / SMALL IDEAS, JUST FOR FUN</span><h2>PLAYGROUND <i>/ EXPERIMENTS</i></h2><p>A place for the little interactions and visual details I like to explore. Nothing too serious, just making the web feel a bit more alive.</p><span className="playground-doodle"><svg viewBox="0 0 110 75" aria-hidden="true"><path d="M8 55C25 12 51 9 59 32C66 51 42 65 34 47C27 31 52 15 74 26C92 35 93 48 101 19" /><path d="M90 18L102 15L104 27" /></svg>an ongoing practice</span></Reveal>
          <Reveal className="experiment-board" delay={0.12}>
            <div className="experiment-tabs" role="tablist" aria-label="Creative experiments">
              {[["hover", "01 / HOVER"], ["type", "02 / TYPE"], ["orbit", "03 / ORBIT"]].map(([id, label]) => <button key={id} id={`experiment-tab-${id}`} role="tab" aria-controls="experiment-panel" aria-selected={activeExperiment === id} onClick={() => setActiveExperiment(id)}>{label}</button>)}
            </div>
            <div id="experiment-panel" className={`experiment-stage experiment-stage--${activeExperiment}`} role="tabpanel" aria-labelledby={`experiment-tab-${activeExperiment}`}>
              <AnimatePresence mode="wait" initial={false}>
                {activeExperiment === "hover" && <motion.div key="hover" className="demo-hover" initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -8 }} transition={{ duration: 0.25 }}><span className="demo-caption">CLICK TO TRY THE BUTTON</span><div className="demo-action-stack"><button type="button" className="demo-cta" aria-pressed={helloSent} onClick={() => setHelloSent(!helloSent)}>{helloSent ? "SAY HELLO AGAIN" : "SAY HELLO"} <ArrowUpRight size={17} /></button><p className="demo-response" aria-live="polite">{helloSent ? "Hello there. Thanks for stopping by." : "Click the button to see a response."}</p></div><MousePointer2 className="demo-cursor" size={21} /></motion.div>}
                {activeExperiment === "type" && <motion.div key="type" className="demo-type" initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -8 }} transition={{ duration: 0.25 }}><span className="demo-caption">TYPE SOMETHING TO SEE IT MOVE</span><div className="demo-type-copy"><p className="demo-type-preview" aria-live="polite">{playgroundText ? Array.from(playgroundText).map((character, index) => <motion.span className="demo-typed-character" key={`${index}-${character}`} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.18, delay: Math.min(index * 0.02, 0.16) }}>{character === " " ? "\u00a0" : character}</motion.span>) : <span className="demo-type-placeholder">Your words</span>}<br /><i>in motion<span>.</span></i></p><label className="demo-type-label" htmlFor="playground-text">YOUR TEXT</label><div className="demo-type-entry"><input id="playground-text" type="text" value={playgroundText} maxLength={32} placeholder="Type a word or phrase" autoComplete="off" onChange={(event) => setPlaygroundText(event.target.value)} /><span>{playgroundText.length}/32</span></div></div></motion.div>}
                {activeExperiment === "orbit" && <motion.div key="orbit" className="demo-orbit" initial={{ opacity: 0, scale: 0.85 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.85 }} transition={{ duration: 0.28 }}><span className="demo-orbit-label">CONTROL THE ORBIT</span><div className={`demo-orbit-ring${orbitPaused ? " is-paused" : ""}`}><div className="demo-orbit-core">B<span>.</span></div><i /></div><button type="button" className="experiment-control demo-orbit-control" aria-pressed={orbitPaused} onClick={() => setOrbitPaused(!orbitPaused)}>{orbitPaused ? "RESUME ORBIT" : "PAUSE ORBIT"}</button><span className="demo-orbit-note">A little movement<br />goes a long way.</span></motion.div>}
              </AnimatePresence>
            </div>
            <div className="experiment-foot"><span>INTERACTION STUDIES / 001 TO 003</span><span>MADE WITH CSS + SVG</span></div>
          </Reveal>
        </div>
      </section>

      <section className="section approach-section section-wrap">
        <Reveal className="section-heading"><span className="eyebrow">05 / HOW I LIKE TO WORK</span><h2>MY <i>APPROACH.</i></h2></Reveal>
        <div className="approach-top"><Reveal className="approach-copy"><p>I enjoy learning by building, experimenting, and solving problems. My development process involves research, practical coding, testing, and refining ideas until they become useful digital experiences.</p><small>RESEARCH FIRST. BUILD WITH INTENTION. KEEP LEARNING.</small></Reveal><Reveal className="approach-note" delay={0.1}><span className="approach-asterisk">✳</span><p>Documentation, experiments, and the occasional AI tool are useful references along the way. The practical learning is the part I value most.</p></Reveal></div>
        <div className="process-grid">{processSteps.map(([num, title, detail], index) => <Reveal className="process-step" key={num} delay={index * 0.04}><span>{num} <ArrowUpRight size={14} /></span><h3>{title}</h3><p>{detail}</p></Reveal>)}</div>
      </section>

      <section id="contact" className="contact-section">
        <div className="contact-wrap section-wrap">
          <Reveal className="contact-heading"><span className="eyebrow">06 / YOUR TURN</span><h2>HAVE SOMETHING<br /><i>IN MIND?</i></h2><p>I’m always interested in exploring new ideas, creative projects, and opportunities to build something useful.</p></Reveal>
          <div className="contact-grid">
            <Reveal className="contact-details"><span className="eyebrow">FIND ME AROUND THE WEB</span><p className="contact-location">TUBIGON, BOHOL<br /><span>PHILIPPINES · WORK FROM HOME</span></p><div className="social-links"><a href={githubUrl} target="_blank" rel="noreferrer"><ArrowUpRight size={17} /> GitHub <small>BILLIONDOLLA</small></a><a href={linkedInUrl} target="_blank" rel="noreferrer"><ArrowUpRight size={17} /> LinkedIn <small>BILL CLIPFORD MAATA</small></a></div><div className="contact-email"><small>EMAIL</small><a href={`mailto:${contactEmail}`}>{contactEmail}</a></div><div className="cv-placeholder"><span>CV / RESUME</span><div className="resume-downloads"><a className="resume-link" href={resumePdfUrl} download>DOWNLOAD PDF <ArrowUpRight size={15} /></a><a className="resume-link" href={resumeDriveUrl} target="_blank" rel="noreferrer">OPEN GOOGLE DRIVE <ArrowUpRight size={15} /></a></div></div></Reveal>
            <Reveal className="contact-form-wrap" delay={0.1}><span className="eyebrow">SEND A NOTE</span><form className="contact-form" onSubmit={handleContactSubmit}><label htmlFor="contact-name">YOUR NAME<input id="contact-name" name="name" autoComplete="name" maxLength={100} placeholder="How should I address you?" required /></label><label htmlFor="contact-email">YOUR EMAIL<input id="contact-email" name="email" type="email" autoComplete="email" maxLength={254} placeholder="you@example.com" required /></label><label htmlFor="contact-message">A LITTLE ABOUT IT<textarea id="contact-message" name="message" rows={3} maxLength={5000} placeholder="What are you thinking?" required /></label><div className="contact-honeypot" aria-hidden="true"><label htmlFor="contact-website">Leave this field empty<input id="contact-website" name="website" tabIndex={-1} autoComplete="off" /></label></div><button className="button button--primary form-submit" type="submit" disabled={isSending}>{isSending ? "SENDING..." : "SEND MESSAGE"} <ArrowUpRight size={17} /></button>{formMessage && <p className={`form-message${formMessage.isError ? " is-error" : ""}`} role="status">{formMessage.text}</p>}{formMessage?.isError && <p className="form-disclaimer">You can also email <a href={`mailto:${contactEmail}`}>{contactEmail}</a>.</p>}</form></Reveal>
          </div>
          <div className="contact-bottom"><span>THANKS FOR STOPPING BY.</span><a href="#top">BACK TO TOP <ArrowUpRight size={14} /></a></div>
        </div>
      </section>

      <footer className="site-footer section-wrap"><span>© 2026 BILL CLIPFORD A. MAATA</span><span>BUILT WITH CURIOSITY IN BOHOL <span className="footer-heart">✳</span></span><a href="#top">TOP ↑</a></footer>
    </motion.main>
  );
}
