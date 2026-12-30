import { useEffect } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { ExternalLink, Github, PlayCircle, X } from "lucide-react";
import { profile } from "../data/profile";
import ProjectDiagram from "./ProjectDiagram";

const accentBgMap = {
  lime: "bg-lime",
  lilac: "bg-lilac",
  mint: "bg-mint",
};

export default function CaseStudyModal({ project, onClose }) {
  const reduce = useReducedMotion();

  useEffect(() => {
    if (!project) return;
    const onKeyDown = (e) => {
      if (e.key === "Escape") onClose();
    };
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKeyDown);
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
          transition={{ duration: reduce ? 0 : 0.16 }}
          className="fixed inset-0 z-50 flex items-center justify-center bg-ink/60 p-3 backdrop-blur-[2px] sm:p-6"
          onClick={onClose}
        >
          <motion.div
            initial={reduce ? false : { opacity: 0, y: 24, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={reduce ? undefined : { opacity: 0, y: 16, scale: 0.98 }}
            transition={{ type: "spring", stiffness: 260, damping: 24 }}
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

              <button
                type="button"
                onClick={onClose}
                aria-label="Close case study"
                className="nb-btn inline-flex h-10 w-10 shrink-0 cursor-pointer items-center justify-center rounded-xl bg-cream text-ink"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            {/* Body */}
            <div className="space-y-6 p-5 sm:p-7">
              <p className="text-base font-medium leading-relaxed text-ink sm:text-lg">
                {project.tagline}
              </p>

              {/* Action links */}
              <div className="flex flex-wrap gap-2.5">
                {project.demoUrl && (
                  <a
                    href={project.demoUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="nb-btn inline-flex items-center gap-2 rounded-xl bg-lilac px-4 py-2 text-sm font-bold text-ink"
                  >
                    <ExternalLink className="h-4 w-4" />
                    Live demo
                  </a>
                )}

                {project.videoUrl && (
                  <a
                    href={project.videoUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="nb-btn inline-flex items-center gap-2 rounded-xl bg-lime px-4 py-2 text-sm font-bold text-ink"
                  >
                    <PlayCircle className="h-4 w-4" />
                    Watch video
                  </a>
                )}

                <a
                  href={project.repoUrl || profile.githubUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="nb-btn inline-flex items-center gap-2 rounded-xl bg-paper px-4 py-2 text-sm font-bold text-ink"
                >
                  <Github className="h-4 w-4" />
                  {project.repoUrl
                    ? "GitHub repo"
                    : `GitHub (@${profile.githubHandle})`}
                </a>
              </div>

              {/* 1. The Problem */}
              <section className="rounded-xl border-2 border-ink bg-paper p-4 sm:p-5">
                <h3 className="mb-2 font-mono text-xs font-bold uppercase tracking-wider text-ink-muted">
                  01 / The Problem
                </h3>
                <p className="text-sm leading-relaxed text-ink-soft sm:text-base">
                  {project.caseStudy.problem}
                </p>
              </section>

              {/* 2. What I Built */}
              <section className="rounded-xl border-2 border-ink bg-paper p-4 sm:p-5">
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
              </section>

              {/* 3. Architecture Diagram */}
              <section>
                <h3 className="mb-2 font-mono text-xs font-bold uppercase tracking-wider text-ink-muted">
                  03 / Architecture Diagram
                </h3>
                <div className="overflow-hidden rounded-xl border-2 border-ink shadow-[4px_4px_0_#111111]">
                  <ProjectDiagram diagramKey={project.diagramKey} />
                </div>
              </section>

              {/* 4. One Hard Decision & Why */}
              <section className="rounded-xl border-2 border-ink bg-lilac-soft p-4 sm:p-5">
                <h3 className="mb-2 font-mono text-xs font-bold uppercase tracking-wider text-ink">
                  04 / One Hard Decision &amp; Why
                </h3>
                <p className="mb-1.5 font-display text-base font-bold text-ink sm:text-lg">
                  {project.caseStudy.hardDecision.title}
                </p>
                <p className="text-sm leading-relaxed text-ink-soft sm:text-base">
                  {project.caseStudy.hardDecision.why}
                </p>
              </section>

              {/* 5. The Result */}
              <section className="rounded-xl border-2 border-ink bg-lime-soft p-4 sm:p-5">
                <h3 className="mb-2 font-mono text-xs font-bold uppercase tracking-wider text-ink">
                  05 / The Result
                </h3>
                <p className="text-sm leading-relaxed text-ink sm:text-base">
                  {project.caseStudy.result}
                </p>
              </section>

              {/* Footer */}
              <div className="flex flex-wrap items-center justify-end gap-3 border-t-2 border-ink pt-4">
                <button
                  type="button"
                  onClick={onClose}
                  className="nb-btn cursor-pointer rounded-xl bg-ink px-4 py-2 text-sm font-bold text-cream hover:bg-ink/90"
                >
                  Back to projects
                </button>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
