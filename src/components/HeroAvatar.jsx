import { motion, useReducedMotion } from "motion/react";
import { DURATION, EASE } from "../lib/motion";
import { HeroParallax } from "./MotionPrimitives";

function move(e) {
  if (
    e.pointerType !== "mouse" ||
    window.matchMedia("(prefers-reduced-motion: reduce)").matches
  ) {
    return;
  }
  const el = e.currentTarget;
  const r = el.getBoundingClientRect();
  el.style.setProperty("--x", ((e.clientX - r.left) / r.width - 0.5).toFixed(4));
  el.style.setProperty("--y", ((e.clientY - r.top) / r.height - 0.5).toFixed(4));
}

function reset(e) {
  e.currentTarget.style.setProperty("--x", "0");
  e.currentTarget.style.setProperty("--y", "0");
}

function StarburstIcon() {
  return (
    <svg
      width="56"
      height="56"
      viewBox="0 0 64 64"
      fill="none"
      aria-hidden="true"
      className="h-12 w-12 sm:h-14 sm:w-14"
    >
      <path
        d="M32 3L38.2 21.8L56.5 14.5L46.2 31.2L61 42.5L41.8 43.2L40.5 61L28.5 45.8L10.5 52.5L19.8 35.8L4 24.5L23.2 23.5L25.5 6L32 3Z"
        fill="#E7F48C"
        stroke="#111111"
        strokeWidth="2.8"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export default function HeroAvatar() {
  const reduce = useReducedMotion();

  return (
    <HeroParallax>
      <motion.div
        initial={reduce ? false : { opacity: 0, y: 20, scale: 0.97 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: DURATION.slow, ease: EASE.standard, delay: 0.12 }}
        className="mx-auto w-full max-w-[390px] px-4 py-6 sm:px-6 sm:py-8"
      >
        <div
          className="hero-art group select-none"
          onPointerMove={move}
          onPointerLeave={reset}
        >
          {/* Lilac offset frame behind the portrait (Krinova style) */}
          <div
            aria-hidden="true"
            className="absolute inset-0 translate-x-3 translate-y-3 rounded-[28px] border-[2.5px] border-ink bg-lilac sm:translate-x-4 sm:translate-y-4"
          />

          {/* Main portrait card — face stays completely still */}
          <div className="relative overflow-hidden rounded-[28px] border-[2.5px] border-ink bg-sand">
            <img
              src="/avatar.jpg"
              alt="Illustrated portrait of Ritesh Kumar"
              width="1024"
              height="1024"
              fetchPriority="high"
              decoding="async"
              className="aspect-[4/4.2] w-full object-cover object-top"
              draggable="false"
            />
          </div>

          {/* 1. </> code bubble — top left */}
          <span
            className="float left-[-12px] top-[-16px] z-10 inline-flex items-center justify-center rounded-xl border-[2.5px] border-ink bg-lime px-3 py-1.5 font-mono text-base font-bold text-ink shadow-[4px_4px_0_#111111] sm:left-[-26px] sm:top-[-20px] sm:px-3.5 sm:py-2 sm:text-lg"
            style={{ "--d": 30 }}
            aria-hidden="true"
          >
            &lt;/&gt;
          </span>

          {/* 2. "Java" tag pill — upper right */}
          <span
            className="float float-delay-1 right-[-10px] top-[20%] z-10 inline-flex items-center gap-1.5 rounded-full border-[2.5px] border-ink bg-lilac px-3 py-1 font-mono text-xs font-bold tracking-wide text-ink shadow-[3px_3px_0_#111111] sm:right-[-28px] sm:px-3.5 sm:py-1.5 sm:text-sm"
            style={{ "--d": 18 }}
          >
            <span className="h-2 w-2 rounded-full border border-ink bg-cream" aria-hidden="true" />
            Java
          </span>

          {/* 3. Starburst shape — bottom left */}
          <span
            className="float float-delay-2 bottom-[14%] left-[-18px] z-10 sm:left-[-30px]"
            style={{ "--d": 24 }}
            aria-hidden="true"
          >
            <StarburstIcon />
          </span>

          {/* 4. "AI" tag pill — bottom right */}
          <span
            className="float float-delay-3 bottom-[-12px] right-[6%] z-10 inline-flex items-center gap-1.5 rounded-xl border-[2.5px] border-ink bg-mint px-3.5 py-1.5 font-mono text-xs font-bold tracking-wide text-ink shadow-[4px_4px_0_#111111] sm:bottom-[-16px] sm:right-[-12px] sm:px-4 sm:py-2 sm:text-sm"
            style={{ "--d": 12 }}
          >
            <span className="h-2 w-2 rounded-full border border-ink bg-ink" aria-hidden="true" />
            AI
          </span>
        </div>
      </motion.div>
    </HeroParallax>
  );
}
