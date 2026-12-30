import { useEffect, useRef } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { ExternalLink, Github, PlayCircle, X } from "lucide-react";
import { profile } from "../data/profile";
import { EASE, SPRING, fadeInUp, staggerContainer } from "../lib/motion";
import ProjectDiagram from "./ProjectDiagram";

const accentBgMap = {
  lime: "bg-lime",
  lilac: "bg-lilac",
  mint: "bg-mint",
};

export default function CaseStudyModal({ project, onClose }) {
  const reduce = useReducedMotion();
  const closeBtnRef = useRef(null);
  const lastFocusedRef = useRef(null);

  useEffect(() => {
    if (!project) return;
    lastFocusedRef.current = document.activeElement;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const focusTimer = window.setTimeout(() => {
      closeBtnRef.current?.focus();
    }, 30);

    const onKeyDown = (e) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKeyDown);

    return () => {
      window.clearTimeout(focusTimer);
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKeyDown);
      if (lastFocusedRef.current && typeof lastFocusedRef.current.focus === "function") {
        lastFocusedRef.current.focus();
      }
    };
  }, [project, onClose]);

  return (
    <AnimatePresence>
      {project && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-labelledby="case-study-title"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: reduce ? 0 : 0.2, ease: EASE.standard }}
          className="fixed inset-0 z-50 flex items-center justify-center bg-ink/60 p-3 backdrop-blur-[2px] sm:p-6"
          onClick={onClose}
        >
          <motion.div
            initial={reduce ? false : { opacity: 0, y: 28, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={
              reduce
                ? undefined
                : {
                    opacity: 0,
                    y: 16,
                    scale: 0.97,
                    transition: { duration: 0.16, ease: EASE.exit },
                  }
            }
            transition={SPRING.modal}
            className="relative max-h-[90vh] w-full max-w-3xl overflow-y-auto rounded-2xl border-[2.5px] border-ink bg-cream shadow-[8px_8px_0_#111111]"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Header bar */}
            <div
              className={`sticky top-0 z-10 flex items-start justify-between gap-4 border-b-[2.5px] border-ink px-5 py-4 sm:px-7 ${
                accentBgMap[project.accent] || "bg-lime"
              }`}
            >
              <div className="min-w-0">
                <div className="mb-1 flex flex-wrap items-center gap-2">
                  <span className="rounded-full border-2 border-ink bg-cream px-2.5 py-0.5 font-mono text-[11px] font-bold uppercase tracking-wider">
                    Case Study 0{project.order}
                  </span>
                  <span className="font-mono text-xs font-semibold text-ink/80">
                    {project.badge}
                  </span>
                </div>
                <h2
                  id="case-study-title"
                  className="text-2xl font-bold leading-tight text-ink sm:text-3xl"
                >
                  {project.title}
                </h2>
                {project.subtitle && (
                  <p className="mt-1 text-xs font-semibold text-ink/80 sm:text-sm">
                    {project.subtitle}
                  </p>
                )}
              </div>

              <motion.button
                ref={closeBtnRef}
                type="button"
                onClick={onClose}
                whileTap={reduce ? undefined : { scale: 0.92 }}
                aria-label="Close case study"
                className="nb-btn inline-flex h-10 w-10 shrink-0 cursor-pointer items-center justify-center rounded-xl bg-cream text-ink"
              >
                <X className="h-5 w-5" />
              </motion.button>
            </div>

            {/* Body with subtle staggered section reveal */}
            <motion.div
              variants={staggerContainer(0.06, 0.04)}
              initial={reduce ? false : "hidden"}
              animate="visible"
              className="space-y-6 p-5 sm:p-7"
            >
              <motion.p
                variants={fadeInUp}
                className="text-base font-medium leading-relaxed text-ink sm:text-lg"
              >
                {project.tagline}
              </motion.p>

              {/* Action links */}
              <motion.div variants={fadeInUp} className="flex flex-wrap gap-2.5">
                {project.demoUrl && (
                  <motion.a
                    href={project.demoUrl}
                    target="_blank"
                    rel="noreferrer"
                    whileTap={reduce ? undefined : { scale: 0.96 }}
                    className="nb-btn inline-flex items-center gap-2 rounded-xl bg-lilac px-4 py-2 text-sm font-bold text-ink"
                  >
                    <ExternalLink className="h-4 w-4" />
                    Live demo
                  </motion.a>
                )}

                {project.videoUrl && (
                  <motion.a
                    href={project.videoUrl}
                    target="_blank"
                    rel="noreferrer"
                    whileTap={reduce ? undefined : { scale: 0.96 }}
                    className="nb-btn inline-flex items-center gap-2 rounded-xl bg-lime px-4 py-2 text-sm font-bold text-ink"
                  >
                    <PlayCircle className="h-4 w-4" />
                    Watch video
                  </motion.a>
                )}

                <motion.a
                  href={project.repoUrl || profile.githubUrl}
                  target="_blank"
                  rel="noreferrer"
                  whileTap={reduce ? undefined : { scale: 0.96 }}
                  className="nb-btn inline-flex items-center gap-2 rounded-xl bg-paper px-4 py-2 text-sm font-bold text-ink"
                >
                  <Github className="h-4 w-4" />
                  {project.repoUrl
                    ? "GitHub repo"
                    : `GitHub (@${profile.githubHandle})`}
                </motion.a>
              </motion.div>

              {/* 1. The Problem */}
              <motion.section
                variants={fadeInUp}
                className="rounded-xl border-2 border-ink bg-paper p-4 sm:p-5"
              >
                <h3 className="mb-2 font-mono text-xs font-bold uppercase tracking-wider text-ink-muted">
                  01 / The Problem
                </h3>
                <p className="text-sm leading-relaxed text-ink-soft sm:text-base">
                  {project.caseStudy.problem}
                </p>
              </motion.section>

              {/* 2. What I Built */}
              <motion.section
                variants={fadeInUp}
                className="rounded-xl border-2 border-ink bg-paper p-4 sm:p-5"
              >
                <h3 className="mb-3 font-mono text-xs font-bold uppercase tracking-wider text-ink-muted">
                  02 / What I Built
                </h3>
                <ul className="space-y-2 text-sm leading-relaxed text-ink-soft sm:text-base">
                  {project.caseStudy.built.map((item) => (
                    <li key={item} className="flex items-start gap-2.5">
                      <span
                        className="mt-2 h-2 w-2 shrink-0 rounded-full border border-ink bg-ink"
                        aria-hidden="true"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
                <div className="mt-4 flex flex-wrap gap-2">
                  {project.tags.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-full border-2 border-ink bg-cream px-2.5 py-0.5 font-mono text-xs font-semibold text-ink"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </motion.section>

              {/* 3. Architecture Diagram */}
              <motion.section variants={fadeInUp}>
                <h3 className="mb-2 font-mono text-xs font-bold uppercase tracking-wider text-ink-muted">
                  03 / Architecture Diagram
                </h3>
                <div className="overflow-hidden rounded-xl border-2 border-ink shadow-[4px_4px_0_#111111]">
                  <ProjectDiagram diagramKey={project.diagramKey} />
                </div>
              </motion.section>

              {/* 4. One Hard Decision & Why */}
              <motion.section
                variants={fadeInUp}
                className="rounded-xl border-2 border-ink bg-lilac-soft p-4 sm:p-5"
              >
                <h3 className="mb-2 font-mono text-xs font-bold uppercase tracking-wider text-ink">
                  04 / One Hard Decision &amp; Why
                </h3>
                <p className="mb-1.5 font-display text-base font-bold text-ink sm:text-lg">
                  {project.caseStudy.hardDecision.title}
                </p>
                <p className="text-sm leading-relaxed text-ink-soft sm:text-base">
                  {project.caseStudy.hardDecision.why}
                </p>
              </motion.section>

              {/* 5. The Result */}
              <motion.section
                variants={fadeInUp}
                className="rounded-xl border-2 border-ink bg-lime-soft p-4 sm:p-5"
              >
                <h3 className="mb-2 font-mono text-xs font-bold uppercase tracking-wider text-ink">
                  05 / The Result
                </h3>
                <p className="text-sm leading-relaxed text-ink sm:text-base">
                  {project.caseStudy.result}
                </p>
              </motion.section>

              {/* Footer */}
              <motion.div
                variants={fadeInUp}
                className="flex flex-wrap items-center justify-end gap-3 border-t-2 border-ink pt-4"
              >
                <motion.button
                  type="button"
                  onClick={onClose}
                  whileTap={reduce ? undefined : { scale: 0.96 }}
                  className="nb-btn cursor-pointer rounded-xl bg-ink px-4 py-2 text-sm font-bold text-cream hover:bg-ink/90"
                >
                  Back to projects
                </motion.button>
              </motion.div>
            </motion.div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
