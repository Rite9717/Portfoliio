import { useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import {
  ArrowDown,
  ArrowDownRight,
  ArrowUp,
  ArrowUpRight,
  Award,
  Briefcase,
  CheckCircle2,
  Download,
  ExternalLink,
  Github,
  GraduationCap,
  Linkedin,
  Mail,
  Menu,
  Send,
  Trophy,
  X,
} from "lucide-react";
import { profile } from "./data/profile";
import { projects } from "./data/projects";
import HeroAvatar from "./components/HeroAvatar";
import ProjectDiagram from "./components/ProjectDiagram";
import CaseStudyModal from "./components/CaseStudyModal";
import {
  HeroBackdropParallax,
  Reveal,
  ScrollProgressBar,
} from "./components/MotionPrimitives";
import {
  DURATION,
  EASE,
  SPRING,
  VIEWPORT,
  cardReveal,
  chipPop,
  fadeInUp,
  heroItem,
  shakeAnimation,
  slideInLeft,
  staggerContainer,
} from "./lib/motion";

const navLinks = [
  { label: "Projects", href: "#projects" },
  { label: "About", href: "#about" },
  { label: "Skills", href: "#skills" },
  { label: "Achievements", href: "#achievements" },
];

const cardHeaderColors = {
  lime: "bg-lime",
  lilac: "bg-lilac",
  mint: "bg-mint",
  cream: "bg-lime-soft",
};

const skillCardColors = {
  lilac: "bg-lilac-soft",
  lime: "bg-lime",
  "lime-soft": "bg-lime-soft",
  mint: "bg-mint-soft",
  cream: "bg-paper",
};

export default function App() {
  const reduce = useReducedMotion();
  const [selectedProject, setSelectedProject] = useState(null);
  const [menuOpen, setMenuOpen] = useState(false);
  const [resumeNotice, setResumeNotice] = useState(false);

  const [formState, setFormState] = useState({ name: "", email: "", message: "" });
  const [formStatus, setFormStatus] = useState({ type: "idle", text: "" });
  const [formShakeKey, setFormShakeKey] = useState(0);
  const [submitting, setSubmitting] = useState(false);

  function handleResumeClick() {
    if (profile.resumeUrl) {
      return;
    }
    setResumeNotice(true);
  }

  async function handleFormSubmit(e) {
    e.preventDefault();
    const trimmedName = formState.name.trim();
    const trimmedEmail = formState.email.trim();
    const trimmedMessage = formState.message.trim();

    if (!trimmedName || !trimmedEmail || !trimmedMessage) {
      setFormShakeKey((k) => k + 1);
      setFormStatus({
        type: "error",
        text: "Please fill in your name, email, and a short message.",
      });
      return;
    }

    if (!profile.contactFormEndpoint) {
      const subject = encodeURIComponent(`Portfolio inquiry from ${trimmedName}`);
      const body = encodeURIComponent(
        `Name: ${trimmedName}\nEmail: ${trimmedEmail}\n\n${trimmedMessage}`,
      );
      window.location.href = `mailto:${profile.email}?subject=${subject}&body=${body}`;
      setFormStatus({
        type: "info",
        text: `Opening your email app addressed to ${profile.email}.`,
      });
      return;
    }

    setSubmitting(true);
    setFormStatus({ type: "idle", text: "" });
    try {
      const res = await fetch(profile.contactFormEndpoint, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({
          name: trimmedName,
          email: trimmedEmail,
          message: trimmedMessage,
        }),
      });
      if (!res.ok) throw new Error("Submission failed");
      setFormStatus({
        type: "success",
        text: "Thanks — your message was sent. I will get back to you soon.",
      });
      setFormState({ name: "", email: "", message: "" });
    } catch {
      setFormShakeKey((k) => k + 1);
      setFormStatus({
        type: "error",
        text: `Could not send right now. Please email ${profile.email} directly.`,
      });
    } finally {
      setSubmitting(false);
    }
  }

  const resumeProps = profile.resumeUrl
    ? {
        href: profile.resumeUrl,
        download: profile.resumeFilename || "Ritesh-Kumar-Resume.pdf",
      }
    : { type: "button", onClick: handleResumeClick };

  const ResumeTag = profile.resumeUrl ? "a" : "button";
  const MotionResumeTag = profile.resumeUrl ? motion.a : motion.button;

  return (
    <div id="top" className="min-h-screen bg-cream text-ink">
      {/* Skip link for keyboard navigation */}
      <a
        href="#projects"
        className="sr-only focus:not-sr-only focus:fixed focus:left-3 focus:top-3 focus:z-50 focus:rounded-lg focus:border-2 focus:border-ink focus:bg-lime focus:px-4 focus:py-2 focus:text-sm focus:font-bold"
      >
        Skip to projects
      </a>

      {/* Krinova-style hard-bordered header with GPU scroll progress bar */}
      <header className="sticky top-0 z-40 border-b-[2.5px] border-ink bg-cream/95 backdrop-blur-sm">
        <div className="mx-auto flex max-w-6xl items-stretch justify-between">
          <a
            href="#top"
            className="group flex items-center gap-2 border-r-[2.5px] border-ink px-4 py-3.5 font-display text-lg font-bold tracking-tight text-ink sm:px-6 sm:text-xl"
          >
            <span
              className="inline-flex h-7 w-7 items-center justify-center rounded-md border-2 border-ink bg-lime font-mono text-xs font-bold transition-transform duration-150 group-hover:-rotate-6"
              aria-hidden="true"
            >
              RK
            </span>
            <span>{profile.brandMark}</span>
          </a>

          <nav
            aria-label="Primary"
            className="hidden items-center justify-center gap-7 px-6 md:flex"
          >
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="nav-link text-sm font-semibold text-ink"
              >
                {link.label}
              </a>
            ))}
          </nav>

          <div className="hidden items-stretch md:flex">
            <a
              href="#contact"
              className="flex items-center border-l-[2.5px] border-ink px-5 text-sm font-bold text-ink transition-colors hover:bg-lilac-soft"
            >
              Contact
            </a>
            <ResumeTag
              {...resumeProps}
              aria-label="Download resume"
              title="Download resume"
              className="flex cursor-pointer items-center gap-1.5 border-l-[2.5px] border-ink bg-lime px-4 text-sm font-bold text-ink transition-colors hover:bg-lime-soft"
            >
              <Download className="h-4 w-4" />
              <span className="hidden lg:inline">Resume</span>
            </ResumeTag>
          </div>

          {/* Mobile menu button with animated icon swap */}
          <motion.button
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            whileTap={reduce ? undefined : { scale: 0.92 }}
            aria-expanded={menuOpen}
            aria-controls="mobile-nav"
            aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
            className="flex cursor-pointer items-center justify-center border-l-[2.5px] border-ink bg-lime px-4 text-ink md:hidden"
          >
            <AnimatePresence mode="wait" initial={false}>
              <motion.span
                key={menuOpen ? "close" : "menu"}
                initial={reduce ? false : { rotate: -90, opacity: 0 }}
                animate={{ rotate: 0, opacity: 1 }}
                exit={reduce ? undefined : { rotate: 90, opacity: 0 }}
                transition={{ duration: 0.14, ease: EASE.standard }}
                className="inline-flex"
              >
                {menuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
              </motion.span>
            </AnimatePresence>
          </motion.button>
        </div>

        {/* Scroll progress bar */}
        <ScrollProgressBar />

        {/* Mobile slide-down menu with AnimatePresence */}
        <AnimatePresence>
          {menuOpen && (
            <motion.nav
              id="mobile-nav"
              aria-label="Mobile"
              initial={reduce ? false : { opacity: 0, y: -12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={
                reduce
                  ? undefined
                  : {
                      opacity: 0,
                      y: -10,
                      transition: { duration: 0.15, ease: EASE.exit },
                    }
              }
              transition={{ duration: 0.24, ease: EASE.standard }}
              className="border-t-[2.5px] border-ink bg-cream md:hidden"
            >
              <div className="flex flex-col divide-y-2 divide-ink">
                {navLinks.map((link) => (
                  <a
                    key={link.href}
                    href={link.href}
                    onClick={() => setMenuOpen(false)}
                    className="px-5 py-3.5 text-base font-bold text-ink transition-colors hover:bg-lilac-soft"
                  >
                    {link.label}
                  </a>
                ))}
                <a
                  href="#contact"
                  onClick={() => setMenuOpen(false)}
                  className="px-5 py-3.5 text-base font-bold text-ink transition-colors hover:bg-lime-soft"
                >
                  Contact
                </a>
                <ResumeTag
                  {...resumeProps}
                  onClick={() => {
                    setMenuOpen(false);
                    if (!profile.resumeUrl) handleResumeClick();
                  }}
                  className="flex cursor-pointer items-center gap-2 bg-lime px-5 py-3.5 text-left text-base font-bold text-ink"
                >
                  <Download className="h-4 w-4" />
                  Download resume
                </ResumeTag>
              </div>
            </motion.nav>
          )}
        </AnimatePresence>
      </header>

      <main>
        {/* Inline notice when resume PDF isn't linked yet */}
        <AnimatePresence>
          {resumeNotice && (
            <motion.div
              initial={reduce ? false : { opacity: 0, y: -12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={reduce ? undefined : { opacity: 0, y: -12 }}
              transition={{ duration: DURATION.fast, ease: EASE.standard }}
              className="border-b-[2.5px] border-ink bg-lime px-4 py-3"
            >
              <div className="mx-auto flex max-w-6xl items-center justify-between gap-4">
                <p className="text-sm font-semibold text-ink">
                  Upload your resume to{" "}
                  <code className="rounded border border-ink bg-cream px-1.5 py-0.5 font-mono text-xs">
                    public/resume.pdf
                  </code>{" "}
                  and set{" "}
                  <code className="rounded border border-ink bg-cream px-1.5 py-0.5 font-mono text-xs">
                    resumeUrl: &quot;/resume.pdf&quot;
                  </code>{" "}
                  in <code className="font-mono text-xs">src/data/profile.js</code>.
                </p>
                <button
                  type="button"
                  onClick={() => setResumeNotice(false)}
                  aria-label="Dismiss resume notice"
                  className="shrink-0 cursor-pointer rounded-lg border-2 border-ink bg-cream p-1"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* 1. HERO (Krinova layout + Motion avatar + backdrop parallax) */}
        <section className="border-b-[2.5px] border-ink">
          <HeroBackdropParallax>
            <div className="mx-auto grid max-w-6xl grid-cols-1 items-center gap-10 px-5 py-12 sm:px-8 sm:py-16 lg:grid-cols-12 lg:gap-12 lg:py-20">
              <motion.div
                variants={staggerContainer(0.08, 0.04)}
                initial={reduce ? false : "hidden"}
                animate="visible"
                className="order-2 lg:order-1 lg:col-span-7"
              >
                <motion.p
                  variants={heroItem}
                  className="mb-4 inline-flex items-center gap-2 rounded-full border-2 border-ink bg-paper px-3.5 py-1 font-mono text-xs font-semibold text-ink shadow-[2px_2px_0_#111111] sm:text-sm"
                >
                  <span
                    className="h-2 w-2 rounded-full border border-ink bg-mint"
                    aria-hidden="true"
                  />
                  {profile.eyebrow}
                </motion.p>

                <motion.h1
                  variants={heroItem}
                  className="text-4xl font-bold leading-[1.08] tracking-tight text-ink sm:text-5xl lg:text-[3.75rem]"
                >
                  {profile.heroHeadlineStart}{" "}
                  <motion.span
                    initial={reduce ? false : { opacity: 0, scale: 0.92, rotate: -3 }}
                    animate={{ opacity: 1, scale: 1, rotate: -1.5 }}
                    transition={{ ...SPRING.snappy, delay: 0.24 }}
                    className="highlight-box mt-2 sm:mt-1"
                  >
                    {profile.heroHeadlineHighlight}
                  </motion.span>
                </motion.h1>

                <motion.p
                  variants={heroItem}
                  className="mt-6 max-w-xl text-base leading-relaxed text-ink-soft sm:text-lg"
                >
                  Software engineer specializing in{" "}
                  <strong className="font-semibold text-ink">Java (Spring Boot)</strong>,{" "}
                  <strong className="font-semibold text-ink">Python (FastAPI)</strong>, and{" "}
                  <strong className="font-semibold text-ink">applied Agentic AI</strong> —
                  building fault-tolerant microservices, ML pipelines, and real-time
                  voice/data systems.
                </motion.p>

                <motion.div
                  variants={heroItem}
                  className="mt-8 flex flex-wrap items-center gap-3.5"
                >
                  <motion.a
                    href="#projects"
                    whileTap={reduce ? undefined : { scale: 0.96 }}
                    className="nb-btn inline-flex items-center gap-2 rounded-xl bg-lilac px-5 py-3 text-sm font-bold text-ink sm:px-6 sm:text-base"
                  >
                    View projects
                    <ArrowDownRight className="h-4 w-4 sm:h-5 sm:w-5" />
                  </motion.a>

                  <MotionResumeTag
                    {...resumeProps}
                    whileTap={reduce ? undefined : { scale: 0.96 }}
                    className="nb-btn inline-flex cursor-pointer items-center gap-2 rounded-xl bg-paper px-5 py-3 text-sm font-bold text-ink sm:px-6 sm:text-base"
                  >
                    <Download className="h-4 w-4" />
                    Download resume
                  </MotionResumeTag>
                </motion.div>

                {/* Clean social links row */}
                <motion.div
                  variants={heroItem}
                  className="mt-8 flex flex-wrap items-center gap-3"
                >
                  <span className="font-mono text-xs font-semibold uppercase tracking-wider text-ink-muted">
                    Find me on
                  </span>
                  <div className="flex items-center gap-2.5">
                    <motion.a
                      href={profile.githubUrl}
                      target="_blank"
                      rel="noreferrer"
                      whileHover={reduce ? undefined : { scale: 1.08 }}
                      whileTap={reduce ? undefined : { scale: 0.94 }}
                      transition={SPRING.snappy}
                      aria-label="GitHub profile (Rite9717)"
                      className="nb-btn inline-flex h-10 w-10 items-center justify-center rounded-xl bg-cream text-ink"
                    >
                      <Github className="h-4 w-4" />
                    </motion.a>
                    <motion.a
                      href={profile.linkedinUrl}
                      target="_blank"
                      rel="noreferrer"
                      whileHover={reduce ? undefined : { scale: 1.08 }}
                      whileTap={reduce ? undefined : { scale: 0.94 }}
                      transition={SPRING.snappy}
                      aria-label="LinkedIn profile (Rite9717)"
                      className="nb-btn inline-flex h-10 w-10 items-center justify-center rounded-xl bg-cream text-ink"
                    >
                      <Linkedin className="h-4 w-4" />
                    </motion.a>
                    <motion.a
                      href={`mailto:${profile.email}`}
                      whileHover={reduce ? undefined : { scale: 1.08 }}
                      whileTap={reduce ? undefined : { scale: 0.94 }}
                      transition={SPRING.snappy}
                      aria-label={`Email ${profile.email}`}
                      className="nb-btn inline-flex h-10 w-10 items-center justify-center rounded-xl bg-cream text-ink"
                    >
                      <Mail className="h-4 w-4" />
                    </motion.a>
                  </div>
                </motion.div>
              </motion.div>

              <div className="order-1 lg:order-2 lg:col-span-5">
                <HeroAvatar />
              </div>
            </div>

            {/* Subtle scroll-down indicator */}
            <div className="hidden justify-center pb-4 lg:flex">
              <a
                href="#projects"
                aria-label="Scroll to projects"
                className="inline-flex items-center gap-1.5 rounded-full border-2 border-ink bg-paper/90 px-3 py-1 font-mono text-[11px] font-bold uppercase tracking-wider text-ink transition-colors hover:bg-lime"
              >
                <span>Scroll</span>
                <ArrowDown className="scroll-nudge h-3.5 w-3.5" aria-hidden="true" />
              </a>
            </div>
          </HeroBackdropParallax>
        </section>

        {/* 2. PROJECTS (Staggered reveals + tactile spring hover lift) */}
        <section
          id="projects"
          className="scroll-mt-16 border-b-[2.5px] border-ink bg-cream py-16 sm:py-20"
        >
          <div className="mx-auto max-w-6xl px-5 sm:px-8">
            <Reveal className="">
              <div className="mb-10 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
                <div>
                  <p className="mb-2 font-mono text-xs font-bold uppercase tracking-widest text-ink-muted">
                    Selected Work
                  </p>
                  <h2 className="text-3xl font-bold text-ink sm:text-4xl">
                    Four projects, documented properly
                  </h2>
                </div>
                <p className="max-w-sm text-sm leading-relaxed text-ink-soft">
                  Open any card to inspect the problem, build, architecture diagram, key
                  engineering decision, and result.
                </p>
              </div>
            </Reveal>

            <motion.div
              variants={staggerContainer(0.1)}
              initial={reduce ? false : "hidden"}
              whileInView="visible"
              viewport={VIEWPORT}
              className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:gap-8"
            >
              {projects.map((project) => (
                <motion.article
                  key={project.id}
                  variants={cardReveal}
                  whileHover={reduce ? undefined : { y: -6, scale: 1.015 }}
                  transition={SPRING.snappy}
                  className="group flex h-full flex-col overflow-hidden rounded-2xl border-[2.5px] border-ink bg-paper shadow-[6px_6px_0_#111111]"
                >
                  {/* Diagram preview header with subtle hover zoom */}
                  <button
                    type="button"
                    onClick={() => setSelectedProject(project)}
                    className="block w-full cursor-pointer overflow-hidden border-b-[2.5px] border-ink text-left focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-lilac"
                    aria-label={`Open ${project.title} case study diagram`}
                  >
                    <div className="transition-transform duration-300 ease-out group-hover:scale-[1.04]">
                      <ProjectDiagram diagramKey={project.diagramKey} compact />
                    </div>
                  </button>

                  {/* Accent badge bar */}
                  <div
                    className={`flex items-center justify-between gap-2 border-b-2 border-ink px-4 py-2 ${
                      cardHeaderColors[project.accent] || "bg-lime"
                    }`}
                  >
                    <span className="font-mono text-[11px] font-bold uppercase tracking-wider text-ink">
                      0{project.order} · {project.badge}
                    </span>
                  </div>

                  {/* Content */}
                  <div className="flex flex-1 flex-col p-5">
                    <h3 className="text-xl font-bold text-ink sm:text-2xl">
                      {project.title}
                    </h3>
                    <p className="mt-1 font-mono text-[11px] font-semibold text-ink-muted">
                      {project.highlightMetric}
                    </p>
                    <p className="mt-3 flex-1 text-sm leading-relaxed text-ink-soft">
                      {project.summary}
                    </p>

                    <div className="mt-4 flex flex-wrap gap-1.5">
                      {project.tags.slice(0, 6).map((tag) => (
                        <span
                          key={tag}
                          className="rounded-md border-[1.5px] border-ink bg-cream px-2 py-0.5 font-mono text-[11px] font-semibold text-ink"
                        >
                          {tag}
                        </span>
                      ))}
                      {project.tags.length > 6 && (
                        <span className="rounded-md border-[1.5px] border-ink bg-cream-dark px-2 py-0.5 font-mono text-[11px] font-semibold text-ink-muted">
                          +{project.tags.length - 6}
                        </span>
                      )}
                    </div>

                    <div className="mt-5 flex flex-wrap items-center justify-between gap-2.5 border-t-2 border-ink pt-4">
                      <div className="flex flex-wrap items-center gap-2">
                        <motion.button
                          type="button"
                          onClick={() => setSelectedProject(project)}
                          whileTap={reduce ? undefined : { scale: 0.96 }}
                          className="nb-btn inline-flex cursor-pointer items-center gap-1.5 rounded-xl bg-lilac px-3.5 py-2 text-sm font-bold text-ink"
                        >
                          Read case study
                          <ArrowUpRight className="h-4 w-4 transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                        </motion.button>

                        {project.demoUrl && (
                          <motion.a
                            href={project.demoUrl}
                            target="_blank"
                            rel="noreferrer"
                            whileTap={reduce ? undefined : { scale: 0.96 }}
                            className="nb-btn inline-flex items-center gap-1.5 rounded-xl bg-lime px-3 py-2 text-sm font-bold text-ink"
                          >
                            Live demo
                            <ExternalLink className="h-3.5 w-3.5" />
                          </motion.a>
                        )}
                      </div>

                      <motion.a
                        href={project.repoUrl || profile.githubUrl}
                        target="_blank"
                        rel="noreferrer"
                        whileHover={reduce ? undefined : { scale: 1.08 }}
                        whileTap={reduce ? undefined : { scale: 0.94 }}
                        aria-label={
                          project.repoUrl
                            ? `${project.title} GitHub repository`
                            : `${profile.githubHandle} on GitHub`
                        }
                        title={
                          project.repoUrl
                            ? "View repository"
                            : `GitHub (@${profile.githubHandle})`
                        }
                        className="nb-btn inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-cream text-ink"
                      >
                        <Github className="h-4 w-4" />
                      </motion.a>
                    </div>
                  </div>
                </motion.article>
              ))}
            </motion.div>
          </div>
        </section>

        {/* 3. ABOUT & EXPERIENCE (Slide-in identity + staggered cards) */}
        <section
          id="about"
          className="scroll-mt-16 border-b-[2.5px] border-ink bg-cream-dark py-16 sm:py-20"
        >
          <div className="mx-auto grid max-w-6xl grid-cols-1 gap-10 px-5 sm:px-8 lg:grid-cols-12 lg:gap-12">
            {/* Left identity column */}
            <motion.div
              variants={slideInLeft}
              initial={reduce ? false : "hidden"}
              whileInView="visible"
              viewport={VIEWPORT}
              className="flex flex-col items-center text-center lg:col-span-4 lg:items-start lg:text-left"
            >
              <motion.div
                whileHover={reduce ? undefined : { scale: 1.03, rotate: -1 }}
                transition={SPRING.snappy}
                className="relative mb-5 h-44 w-44 overflow-hidden rounded-full border-[3px] border-ink bg-sand shadow-[6px_6px_0_#C4A1FF] sm:h-48 sm:w-48"
              >
                <img
                  src="/avatar.jpg"
                  alt="Ritesh Kumar portrait"
                  width="512"
                  height="512"
                  loading="lazy"
                  decoding="async"
                  className="h-full w-full object-cover object-top"
                />
              </motion.div>
              <h2 className="text-2xl font-bold text-ink">{profile.name}</h2>
              <p className="mt-1 font-mono text-sm font-medium text-ink-soft">
                {profile.role}
              </p>

              <div className="mt-4 flex items-center gap-2.5">
                <motion.a
                  href={`mailto:${profile.email}`}
                  whileHover={reduce ? undefined : { scale: 1.08 }}
                  whileTap={reduce ? undefined : { scale: 0.94 }}
                  aria-label="Email"
                  className="nb-btn inline-flex h-10 w-10 items-center justify-center rounded-xl bg-paper text-ink"
                >
                  <Mail className="h-4 w-4" />
                </motion.a>
                <motion.a
                  href={profile.githubUrl}
                  target="_blank"
                  rel="noreferrer"
                  whileHover={reduce ? undefined : { scale: 1.08 }}
                  whileTap={reduce ? undefined : { scale: 0.94 }}
                  aria-label="GitHub"
                  className="nb-btn inline-flex h-10 w-10 items-center justify-center rounded-xl bg-paper text-ink"
                >
                  <Github className="h-4 w-4" />
                </motion.a>
                <motion.a
                  href={profile.linkedinUrl}
                  target="_blank"
                  rel="noreferrer"
                  whileHover={reduce ? undefined : { scale: 1.08 }}
                  whileTap={reduce ? undefined : { scale: 0.94 }}
                  aria-label="LinkedIn"
                  className="nb-btn inline-flex h-10 w-10 items-center justify-center rounded-xl bg-paper text-ink"
                >
                  <Linkedin className="h-4 w-4" />
                </motion.a>
              </div>
            </motion.div>

            {/* Right bio, experience & education column */}
            <motion.div
              variants={staggerContainer(0.09)}
              initial={reduce ? false : "hidden"}
              whileInView="visible"
              viewport={VIEWPORT}
              className="space-y-6 lg:col-span-8"
            >
              <motion.div variants={fadeInUp}>
                <p className="mb-2 inline-flex items-center gap-2 font-mono text-xs font-bold uppercase tracking-widest text-ink-muted">
                  <span
                    className="inline-block h-2.5 w-2.5 border-2 border-ink bg-lime"
                    aria-hidden="true"
                  />
                  About &amp; Experience
                </p>
                <h3 className="text-2xl font-bold text-ink sm:text-3xl">
                  {profile.about.heading}
                </h3>
                <div className="mt-4 space-y-3 text-base leading-relaxed text-ink-soft">
                  {profile.about.paragraphs.map((p) => (
                    <p key={p}>{p}</p>
                  ))}
                </div>
              </motion.div>

              <div className="grid grid-cols-1 gap-4 pt-2 sm:grid-cols-2">
                {profile.about.experience.map((exp) => (
                  <motion.div
                    key={exp.organization}
                    variants={cardReveal}
                    whileHover={reduce ? undefined : { y: -3 }}
                    transition={SPRING.snappy}
                    className="flex flex-col rounded-2xl border-[2.5px] border-ink bg-paper p-5 shadow-[4px_4px_0_#111111]"
                  >
                    <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
                      <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl border-2 border-ink bg-lilac">
                        <Briefcase className="h-5 w-5 text-ink" />
                      </span>
                      <span className="rounded-full border-2 border-ink bg-cream px-2.5 py-0.5 font-mono text-[11px] font-bold">
                        {exp.period}
                      </span>
                    </div>
                    <h4 className="text-lg font-bold text-ink">
                      {exp.organization} · {exp.location}
                    </h4>
                    <p className="font-mono text-xs font-semibold text-ink-muted">
                      {exp.title}
                    </p>
                    <ul className="mt-3 space-y-2 text-sm leading-relaxed text-ink-soft">
                      {exp.highlights.map((item) => (
                        <li key={item} className="flex items-start gap-2">
                          <span
                            className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-ink"
                            aria-hidden="true"
                          />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </motion.div>
                ))}

                <motion.div
                  variants={cardReveal}
                  whileHover={reduce ? undefined : { y: -3 }}
                  transition={SPRING.snappy}
                  className="flex flex-col rounded-2xl border-[2.5px] border-ink bg-paper p-5 shadow-[4px_4px_0_#111111]"
                >
                  <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
                    <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl border-2 border-ink bg-mint">
                      <GraduationCap className="h-5 w-5 text-ink" />
                    </span>
                    <span className="rounded-full border-2 border-ink bg-cream px-2.5 py-0.5 font-mono text-[11px] font-bold">
                      {profile.about.education.period}
                    </span>
                  </div>
                  <h4 className="text-lg font-bold text-ink">
                    {profile.about.education.institution}
                  </h4>
                  <p className="font-mono text-xs font-semibold text-ink-muted">
                    {profile.about.education.degree}
                  </p>
                  <div className="mt-3">
                    <span className="inline-block rounded-lg border-2 border-ink bg-lime-soft px-2.5 py-0.5 font-mono text-xs font-bold text-ink">
                      {profile.about.education.gpa}
                    </span>
                  </div>
                  <p className="mt-3 text-sm leading-relaxed text-ink-soft">
                    {profile.about.education.note}
                  </p>
                </motion.div>
              </div>
            </motion.div>
          </div>
        </section>

        {/* 4. SKILLS (Staggered cards + chips, zero percentage bars) */}
        <section
          id="skills"
          className="scroll-mt-16 border-b-[2.5px] border-ink bg-cream py-16 sm:py-20"
        >
          <div className="mx-auto max-w-6xl px-5 sm:px-8">
            <Reveal className="">
              <div className="mb-10">
                <p className="mb-2 font-mono text-xs font-bold uppercase tracking-widest text-ink-muted">
                  Toolbox
                </p>
                <h2 className="text-3xl font-bold text-ink sm:text-4xl">Skills</h2>
              </div>
            </Reveal>

            <motion.div
              variants={staggerContainer(0.08)}
              initial={reduce ? false : "hidden"}
              whileInView="visible"
              viewport={VIEWPORT}
              className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-6"
            >
              {profile.skillGroups.map((group, idx) => {
                const spanClass = idx < 3 ? "lg:col-span-2" : "lg:col-span-3";
                return (
                  <motion.div
                    key={group.title}
                    variants={cardReveal}
                    whileHover={reduce ? undefined : { y: -3 }}
                    transition={SPRING.snappy}
                    className={`rounded-2xl border-[2.5px] border-ink p-5 shadow-[5px_5px_0_#111111] ${spanClass} ${
                      skillCardColors[group.accent] || "bg-paper"
                    }`}
                  >
                    <h3 className="mb-4 border-b-2 border-ink pb-2 font-display text-lg font-bold text-ink">
                      {group.title}
                    </h3>
                    <motion.ul
                      variants={staggerContainer(0.04, 0.05)}
                      className="flex flex-wrap gap-2"
                    >
                      {group.items.map((item) => (
                        <motion.li
                          key={item}
                          variants={chipPop}
                          className="skill-chip cursor-default rounded-lg border-2 border-ink bg-paper px-2.5 py-1 font-mono text-xs font-semibold text-ink"
                        >
                          {item}
                        </motion.li>
                      ))}
                    </motion.ul>
                  </motion.div>
                );
              })}
            </motion.div>
          </div>
        </section>

        {/* 5. ACHIEVEMENTS */}
        <section
          id="achievements"
          className="scroll-mt-16 border-b-[2.5px] border-ink bg-cream-dark py-16 sm:py-20"
        >
          <div className="mx-auto max-w-6xl px-5 sm:px-8">
            <Reveal className="">
              <div className="mb-8">
                <p className="mb-2 font-mono text-xs font-bold uppercase tracking-widest text-ink-muted">
                  Recognition
                </p>
                <h2 className="text-3xl font-bold text-ink sm:text-4xl">Achievements</h2>
              </div>
            </Reveal>

            <motion.div
              variants={staggerContainer(0.1)}
              initial={reduce ? false : "hidden"}
              whileInView="visible"
              viewport={VIEWPORT}
              className="grid grid-cols-1 gap-5 lg:grid-cols-12"
            >
              {profile.achievements.map((item) => (
                <motion.div
                  key={item.title}
                  variants={cardReveal}
                  whileHover={reduce ? undefined : { y: -4 }}
                  transition={SPRING.snappy}
                  className={`flex items-start gap-4 rounded-2xl border-[2.5px] border-ink p-6 shadow-[6px_6px_0_#111111] sm:gap-5 sm:p-7 ${
                    item.primary
                      ? "bg-lime lg:col-span-7"
                      : "bg-paper lg:col-span-5"
                  }`}
                >
                  <span
                    className={`inline-flex h-13 w-13 shrink-0 items-center justify-center rounded-2xl border-[2.5px] border-ink shadow-[3px_3px_0_#111111] ${
                      item.primary ? "bg-cream" : "bg-mint"
                    }`}
                  >
                    {item.primary ? (
                      <Trophy className="h-6 w-6 text-ink" />
                    ) : (
                      <Award className="h-6 w-6 text-ink" />
                    )}
                  </span>
                  <div>
                    <span
                      className={`mb-2 inline-block rounded-full border-2 border-ink px-3 py-0.5 font-mono text-xs font-bold uppercase tracking-wider text-ink ${
                        item.primary ? "bg-lilac" : "bg-lime-soft"
                      }`}
                    >
                      {item.result}
                    </span>
                    <h3 className="text-xl font-bold text-ink sm:text-2xl">
                      {item.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-ink-soft sm:text-base">
                      {item.summary}
                    </p>
                  </div>
                </motion.div>
              ))}
            </motion.div>
          </div>
        </section>

        {/* 6. CONTACT (Staggered fields + shake on invalid submit) */}
        <section id="contact" className="scroll-mt-16 bg-cream py-16 sm:py-20">
          <div className="mx-auto grid max-w-6xl grid-cols-1 gap-10 px-5 sm:px-8 lg:grid-cols-12 lg:gap-12">
            <motion.div
              variants={staggerContainer(0.08)}
              initial={reduce ? false : "hidden"}
              whileInView="visible"
              viewport={VIEWPORT}
              className="lg:col-span-5"
            >
              <motion.p
                variants={fadeInUp}
                className="mb-2 font-mono text-xs font-bold uppercase tracking-widest text-ink-muted"
              >
                Get in touch
              </motion.p>
              <motion.h2
                variants={fadeInUp}
                className="text-3xl font-bold text-ink sm:text-4xl"
              >
                Let&apos;s talk about a role or a project
              </motion.h2>
              <motion.p
                variants={fadeInUp}
                className="mt-4 text-base leading-relaxed text-ink-soft"
              >
                Open to software engineering roles across Java (Spring Boot), Python
                (FastAPI), and applied Agentic AI — with select freelance work second.
              </motion.p>

              <ul className="mt-7 space-y-3">
                <motion.li variants={fadeInUp}>
                  <motion.a
                    href={`mailto:${profile.email}`}
                    whileTap={reduce ? undefined : { scale: 0.98 }}
                    className="nb-btn flex items-center gap-3 rounded-xl bg-paper px-4 py-3 text-sm font-bold text-ink"
                  >
                    <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border-2 border-ink bg-lime">
                      <Mail className="h-4 w-4" />
                    </span>
                    <span className="truncate">{profile.email}</span>
                  </motion.a>
                </motion.li>
                <motion.li variants={fadeInUp}>
                  <motion.a
                    href={profile.githubUrl}
                    target="_blank"
                    rel="noreferrer"
                    whileTap={reduce ? undefined : { scale: 0.98 }}
                    className="nb-btn flex items-center gap-3 rounded-xl bg-paper px-4 py-3 text-sm font-bold text-ink"
                  >
                    <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border-2 border-ink bg-lilac">
                      <Github className="h-4 w-4" />
                    </span>
                    <span className="truncate">github.com/{profile.githubHandle}</span>
                    <ArrowUpRight className="ml-auto h-4 w-4 shrink-0" />
                  </motion.a>
                </motion.li>
                <motion.li variants={fadeInUp}>
                  <motion.a
                    href={profile.linkedinUrl}
                    target="_blank"
                    rel="noreferrer"
                    whileTap={reduce ? undefined : { scale: 0.98 }}
                    className="nb-btn flex items-center gap-3 rounded-xl bg-paper px-4 py-3 text-sm font-bold text-ink"
                  >
                    <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border-2 border-ink bg-mint">
                      <Linkedin className="h-4 w-4" />
                    </span>
                    <span className="truncate">
                      linkedin.com/in/{profile.linkedinHandle}
                    </span>
                    <ArrowUpRight className="ml-auto h-4 w-4 shrink-0" />
                  </motion.a>
                </motion.li>
              </ul>
            </motion.div>

            <motion.div
              variants={cardReveal}
              initial={reduce ? false : "hidden"}
              whileInView="visible"
              viewport={VIEWPORT}
              className="lg:col-span-7"
            >
              <motion.form
                key={formShakeKey}
                animate={formShakeKey > 0 && !reduce ? shakeAnimation : undefined}
                onSubmit={handleFormSubmit}
                noValidate
                className="rounded-2xl border-[2.5px] border-ink bg-paper p-5 shadow-[6px_6px_0_#111111] sm:p-7"
              >
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="contact-name"
                      className="mb-1.5 block font-mono text-xs font-bold uppercase tracking-wider text-ink"
                    >
                      Name
                    </label>
                    <input
                      id="contact-name"
                      name="name"
                      type="text"
                      autoComplete="name"
                      value={formState.name}
                      onChange={(e) =>
                        setFormState((s) => ({ ...s, name: e.target.value }))
                      }
                      placeholder="Your name"
                      className="w-full rounded-xl border-2 border-ink bg-cream px-3.5 py-2.5 text-sm text-ink transition-colors placeholder:text-ink-muted/70 focus:bg-paper"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="contact-email"
                      className="mb-1.5 block font-mono text-xs font-bold uppercase tracking-wider text-ink"
                    >
                      Email
                    </label>
                    <input
                      id="contact-email"
                      name="email"
                      type="email"
                      autoComplete="email"
                      value={formState.email}
                      onChange={(e) =>
                        setFormState((s) => ({ ...s, email: e.target.value }))
                      }
                      placeholder="you@company.com"
                      className="w-full rounded-xl border-2 border-ink bg-cream px-3.5 py-2.5 text-sm text-ink transition-colors placeholder:text-ink-muted/70 focus:bg-paper"
                    />
                  </div>
                </div>

                <div className="mt-4">
                  <label
                    htmlFor="contact-message"
                    className="mb-1.5 block font-mono text-xs font-bold uppercase tracking-wider text-ink"
                  >
                    Message
                  </label>
                  <textarea
                    id="contact-message"
                    name="message"
                    rows={4}
                    value={formState.message}
                    onChange={(e) =>
                      setFormState((s) => ({ ...s, message: e.target.value }))
                    }
                    placeholder="Share a quick note about the role, team, or project..."
                    className="w-full resize-y rounded-xl border-2 border-ink bg-cream px-3.5 py-2.5 text-sm text-ink transition-colors placeholder:text-ink-muted/70 focus:bg-paper"
                  />
                </div>

                <AnimatePresence mode="wait">
                  {formStatus.type !== "idle" && (
                    <motion.p
                      key={formStatus.type + formStatus.text}
                      role="status"
                      initial={reduce ? false : { opacity: 0, y: 6 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={reduce ? undefined : { opacity: 0, y: -4 }}
                      transition={{ duration: DURATION.fast, ease: EASE.standard }}
                      className={`mt-4 flex items-start gap-2 rounded-xl border-2 border-ink px-3.5 py-2.5 text-xs font-semibold sm:text-sm ${
                        formStatus.type === "success"
                          ? "bg-mint-soft text-ink"
                          : formStatus.type === "error"
                            ? "bg-[#ffe1e1] text-ink"
                            : "bg-lime-soft text-ink"
                      }`}
                    >
                      {formStatus.type === "success" && (
                        <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0" />
                      )}
                      <span>{formStatus.text}</span>
                    </motion.p>
                  )}
                </AnimatePresence>

                <div className="mt-5 flex flex-wrap items-center justify-between gap-3">
                  <motion.button
                    type="submit"
                    disabled={submitting}
                    whileTap={reduce ? undefined : { scale: 0.95 }}
                    className="nb-btn inline-flex cursor-pointer items-center gap-2 rounded-xl bg-lilac px-5 py-2.5 text-sm font-bold text-ink disabled:cursor-not-allowed disabled:opacity-60"
                  >
                    <Send className="h-4 w-4" />
                    {submitting ? "Sending..." : "Send message"}
                  </motion.button>
                  <span className="font-mono text-[11px] text-ink-muted">
                    {profile.contactFormEndpoint
                      ? "Direct form delivery enabled"
                      : "Opens your email client to send"}
                  </span>
                </div>
              </motion.form>
            </motion.div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="border-t-[2.5px] border-ink bg-cream-dark">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-5 py-6 sm:flex-row sm:px-8">
          <p className="font-mono text-xs font-semibold text-ink-soft">
            © 2026 {profile.name} · Built with React, Vite, Tailwind &amp; Motion
          </p>
          <motion.a
            href="#top"
            whileHover={reduce ? undefined : { y: -2 }}
            whileTap={reduce ? undefined : { scale: 0.95 }}
            className="nb-btn inline-flex items-center gap-1.5 rounded-lg bg-paper px-3 py-1.5 font-mono text-xs font-bold text-ink"
          >
            Top
            <ArrowUp className="h-3.5 w-3.5" />
          </motion.a>
        </div>
      </footer>

      <CaseStudyModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />
    </div>
  );
}
