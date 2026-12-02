"use client";

import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import { useCallback, useEffect, useRef, useState } from "react";
import MagneticButton from "@/components/MagneticButton";

import { PROJECTS } from "@/lib/projects";

const SLIDE_COUNT = PROJECTS.length + 1; // +1 for intro slide

export default function ProjectsPage() {
  const scrollRef = useRef<HTMLDivElement>(null);
  const reducedMotion = useReducedMotion();
  const [active, setActive] = useState(0);
  const [progress, setProgress] = useState(0);

  const handleScroll = useCallback(() => {
    const el = scrollRef.current;
    if (!el) return;
    const max = el.scrollWidth - el.clientWidth;
    const ratio = max > 0 ? el.scrollLeft / max : 0;
    setProgress(ratio);
    const idx = Math.round(el.scrollLeft / el.clientWidth);
    setActive(Math.max(0, Math.min(SLIDE_COUNT - 1, idx)));
  }, []);

  useEffect(() => {
    const el = scrollRef.current;
    if (!el) return;
    el.addEventListener("scroll", handleScroll, { passive: true });
    return () => el.removeEventListener("scroll", handleScroll);
  }, [handleScroll]);

  useEffect(() => {
    const onWheel = (e: WheelEvent) => {
      const el = scrollRef.current;
      if (!el || e.ctrlKey) return;
      const target = e.target as HTMLElement | null;
      if (!target || !el.contains(target)) return;
      const inner = target?.closest<HTMLElement>("[data-project-scroll]");
      if (inner) {
        const canScrollY = inner.scrollHeight > inner.clientHeight + 1;
        const atTop = inner.scrollTop <= 0;
        const atBottom =
          Math.ceil(inner.scrollTop + inner.clientHeight) >= inner.scrollHeight;
        if (canScrollY && ((e.deltaY < 0 && !atTop) || (e.deltaY > 0 && !atBottom))) {
          return;
        }
      }
      const delta = Math.abs(e.deltaY) > Math.abs(e.deltaX) ? e.deltaY : e.deltaX;
      if (delta === 0) return;
      el.scrollLeft += delta;
      e.preventDefault();
    };
    window.addEventListener("wheel", onWheel, { passive: false });
    return () => window.removeEventListener("wheel", onWheel);
  }, []);

  // Mouse drag-to-pan (so a regular mouse can scroll horizontally too)
  useEffect(() => {
    const el = scrollRef.current;
    if (!el) return;
    let down = false;
    let startX = 0;
    let startScroll = 0;
    let moved = false;

    const onDown = (e: PointerEvent) => {
      if (e.pointerType !== "mouse" || e.button !== 0) return;
      const target = e.target as HTMLElement | null;
      if (target?.closest("[data-project-scroll]")) return;
      if (target?.closest("a,button,input,textarea,select,label")) return;
      down = true;
      moved = false;
      startX = e.clientX;
      startScroll = el.scrollLeft;
      el.setPointerCapture?.(e.pointerId);
      el.style.cursor = "grabbing";
    };
    const onMove = (e: PointerEvent) => {
      if (!down) return;
      const dx = e.clientX - startX;
      if (Math.abs(dx) > 4) moved = true;
      if (moved) {
        el.scrollLeft = startScroll - dx;
        e.preventDefault();
      }
    };
    const onUp = (e: PointerEvent) => {
      if (!down) return;
      down = false;
      el.releasePointerCapture?.(e.pointerId);
      el.style.cursor = "";
      if (moved) {
        const w = el.clientWidth;
        const idx = Math.round(el.scrollLeft / w);
        el.scrollTo({ left: idx * w, behavior: reducedMotion ? "auto" : "smooth" });
      }
    };

    el.addEventListener("pointerdown", onDown);
    el.addEventListener("pointermove", onMove);
    el.addEventListener("pointerup", onUp);
    el.addEventListener("pointercancel", onUp);
    return () => {
      el.removeEventListener("pointerdown", onDown);
      el.removeEventListener("pointermove", onMove);
      el.removeEventListener("pointerup", onUp);
      el.removeEventListener("pointercancel", onUp);
    };
  }, [reducedMotion]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const el = scrollRef.current;
      if (!el) return;
      const target = e.target as HTMLElement | null;
      if (target?.closest("input,textarea,select,button,a,[contenteditable=true]")) return;
      if (e.key === "ArrowRight" || e.key === "PageDown") {
        el.scrollBy({ left: el.clientWidth, behavior: reducedMotion ? "auto" : "smooth" });
      } else if (e.key === "ArrowLeft" || e.key === "PageUp") {
        el.scrollBy({ left: -el.clientWidth, behavior: reducedMotion ? "auto" : "smooth" });
      } else if (e.key === "Home") {
        el.scrollTo({ left: 0, behavior: reducedMotion ? "auto" : "smooth" });
      } else if (e.key === "End") {
        el.scrollTo({ left: el.scrollWidth, behavior: reducedMotion ? "auto" : "smooth" });
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [reducedMotion]);

  const goTo = useCallback((i: number) => {
    const el = scrollRef.current;
    if (!el) return;
    el.scrollTo({ left: Math.max(0, Math.min(i, SLIDE_COUNT - 1)) * el.clientWidth, behavior: reducedMotion ? "auto" : "smooth" });
  }, [reducedMotion]);

  return (
    <main className="relative h-stage w-full overflow-hidden text-slate-100">
      <div className="mesh-bg pointer-events-none absolute inset-0 -z-10" aria-hidden="true" />

      {/* Top progress */}
      <div className="absolute left-0 right-0 top-0 z-30 h-[2px] bg-white/5">
        <div
          className="h-full bg-gradient-to-r from-sky-400 via-fuchsia-400 to-amber-300 shadow-[0_0_10px_rgba(56,189,248,0.6)] transition-[width] duration-150 ease-out"
          style={{ width: `${Math.max(6, progress * 100)}%` }}
        />
      </div>

      {/* Counter + label */}
      <div className="pointer-events-none absolute left-4 top-4 z-20 hidden items-center gap-2 rounded-full border border-white/15 bg-black/25 px-3 py-1.5 text-[10px] font-semibold uppercase tracking-[0.3em] text-slate-200/80 backdrop-blur sm:inline-flex">
        <span>Projects</span>
        <span className="text-slate-400">·</span>
        <span>
          {String(active).padStart(2, "0")}
          <span className="text-slate-400"> / </span>
          {String(SLIDE_COUNT - 1).padStart(2, "0")}
        </span>
      </div>

      {/* Hint */}
      <div className="pointer-events-none absolute right-4 top-4 z-20 hidden items-center gap-2 rounded-full border border-white/15 bg-black/25 px-3 py-1.5 text-[10px] font-semibold uppercase tracking-[0.3em] text-slate-200/80 backdrop-blur md:inline-flex">
        <span>Scroll</span>
        <span aria-hidden="true">{"→"}</span>
      </div>

      {/* Compact project selector, matching the homepage controls. */}
      <nav aria-label="Projects" className="absolute bottom-3 left-1/2 z-30 w-[min(94%,36rem)] -translate-x-1/2">
        <div className="flex items-center gap-2 rounded-[22px] border border-white/50 bg-white/90 p-2 text-slate-900 shadow-xl backdrop-blur">
          <button type="button" className="portfolio-action shrink-0" disabled={active === 0} onClick={() => goTo(active - 1)} aria-label="Previous project">←</button>
          <label htmlFor="project-select" className="sr-only">Select project</label>
          <select id="project-select" className="portfolio-field min-w-0 flex-1" value={active} onChange={(event) => goTo(Number(event.target.value))}>
            <option value={0}>Projects · Overview</option>
            {PROJECTS.map((project, index) => (
              <option key={project.shortTitle} value={index + 1}>{String(index + 1).padStart(2, "0")} · {project.shortTitle}</option>
            ))}
          </select>
          <button type="button" className="portfolio-action shrink-0" disabled={active === SLIDE_COUNT - 1} onClick={() => goTo(active + 1)} aria-label="Next project">→</button>
        </div>
      </nav>

      <div
        ref={scrollRef}
        className="no-scrollbar flex h-full w-full cursor-grab snap-x snap-mandatory overflow-x-auto overflow-y-hidden select-none touch-pan-x"
      >
        {/* INTRO */}
        <section
          aria-label="Introduction"
          className="relative flex h-full w-screen shrink-0 snap-center items-center px-4 sm:px-10 lg:px-16"
        >
          <div className="portfolio-frame mx-auto grid max-h-[calc(100%_-_5rem)] w-full max-w-6xl items-center gap-4 overflow-y-auto sm:gap-6 lg:grid-cols-[1.1fr_0.9fr]" data-project-scroll>
            <motion.div
              initial={reducedMotion ? false : { opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: false, amount: 0.4 }}
              transition={{ duration: 0.6, ease: "easeOut" }}
              className="portfolio-content portfolio-panel space-y-4 p-5 sm:space-y-6 sm:p-8"
            >
              <span className="portfolio-kicker">
                <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-sky-300 shadow-[0_0_14px_rgba(140,201,240,0.7)]" />
                {PROJECTS.length} projects {"·"} 2023–today
              </span>
              <h1 className="font-display text-5xl font-semibold leading-[1.05] sm:text-6xl lg:text-7xl">
                Projects.
              </h1>
              <p className="max-w-xl text-base text-slate-700 sm:text-lg">
                Selected personal and academic projects in web development and applied AI. Scroll, swipe, or
                use the arrow keys to flip through. Each card has the full stack, scope, and
                links.
              </p>
              <div className="flex flex-wrap gap-3">
                <MagneticButton size="lg" onClick={() => goTo(1)}>
                  Start the tour
                </MagneticButton>
                <Link href="/contact" className="portfolio-action">Talk to me</Link>
              </div>
              <div className="flex flex-wrap gap-2 pt-1">
                {PROJECTS.slice(0, 5).map((p, i) => (
                  <button
                    key={p.shortTitle}
                    type="button"
                    onClick={() => goTo(i + 1)}
                    className="portfolio-chip gap-2"
                  >
                    <span className="h-1.5 w-1.5 rounded-full bg-sky-200" />
                    {p.shortTitle}
                  </button>
                ))}
              </div>
            </motion.div>

            <motion.div
              initial={reducedMotion ? false : { opacity: 0, scale: 0.94 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: false, amount: 0.4 }}
              transition={{ duration: 0.7, delay: 0.1 }}
              className="relative mx-auto hidden aspect-square w-full max-w-md lg:block"
              aria-hidden="true"
            >
              <div className="absolute inset-0 rounded-full bg-gradient-to-tr from-sky-400/30 via-fuchsia-400/30 to-amber-300/30 blur-3xl" />
              <div className="relative h-full w-full">
                <div className="orb-spin-slow absolute inset-0">
                  <div className="orb-ring absolute inset-2 rounded-full border border-sky-300/40" />
                </div>
                <div className="orb-spin-rev absolute inset-0">
                  <div className="orb-ring absolute inset-10 rounded-full border border-fuchsia-300/35" />
                </div>
                <div className="orb-spin-slow absolute inset-0">
                  <div className="orb-ring absolute inset-20 rounded-full border border-amber-200/30" />
                </div>
                <div className="absolute inset-[35%] rounded-full bg-gradient-to-br from-sky-300/30 via-white/5 to-fuchsia-300/30 shadow-[0_30px_120px_rgba(56,189,248,0.25)] backdrop-blur" />
              </div>
            </motion.div>
          </div>
        </section>

        {/* ONE SLIDE PER PROJECT */}
        {PROJECTS.map((p, i) => {
          const num = String(i + 1).padStart(2, "0");
          return (
            <section
              key={p.shortTitle}
              aria-label={p.shortTitle}
              className="relative flex h-full w-screen shrink-0 snap-center items-center px-3 sm:px-6 md:px-10 lg:px-16"
            >
              <motion.article
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: false, amount: 0.3 }}
                transition={{ duration: 0.5, ease: "easeOut" }}
                className="portfolio-frame relative mx-auto mb-12 flex h-[min(78%,640px)] w-full max-w-6xl flex-col gap-3 overflow-hidden sm:gap-5 lg:flex-row"
              >
                <div
                  className={`pointer-events-none absolute inset-0 rounded-[28px] bg-gradient-to-br ${p.gradient}`}
                  aria-hidden="true"
                />
                <div
                  className="pointer-events-none absolute right-2 top-2 select-none font-display text-[clamp(80px,16vw,220px)] font-semibold leading-none tracking-tighter text-slate-950/10"
                  aria-hidden="true"
                >
                  {num}
                </div>

                <div className="portfolio-content portfolio-panel relative z-10 flex min-h-0 min-w-0 max-h-[58%] flex-col gap-2.5 overflow-y-auto p-3 sm:gap-4 sm:p-5 lg:max-h-none lg:flex-1 lg:max-w-[55%]" data-project-scroll>
                  <div className="flex flex-wrap items-center gap-1.5 text-[10px] uppercase tracking-[0.25em]">
                    <span className="portfolio-chip">
                      {p.period}
                    </span>
                    <span className="portfolio-chip">
                      {p.role}
                    </span>
                  </div>

                  <h2 className="font-display text-xl font-semibold leading-tight text-slate-900 sm:text-3xl md:text-4xl">
                    {p.title}
                  </h2>

                  <div className="flex flex-wrap gap-1.5">
                    {p.stack.map((s) => (
                      <span
                        key={s}
                        className="portfolio-chip"
                      >
                        {s}
                      </span>
                    ))}
                  </div>

                  <div className="flex flex-wrap gap-2 pt-1 lg:mt-auto lg:pt-2">
                    {p.caseStudyHref && (
                      <Link href={p.caseStudyHref} className="portfolio-action">Case study</Link>
                    )}
                    {p.liveUrl && (
                      <a href={p.liveUrl} target="_blank" rel="noopener noreferrer" className="portfolio-action">
                        {p.liveUrl.startsWith("https://github.com/") ? "GitHub" : "Live site"}
                      </a>
                    )}
                  </div>
                </div>

                <div className="portfolio-content portfolio-panel relative z-10 flex min-h-0 min-w-0 flex-1 flex-col p-3 sm:p-5">
                  <div className="text-[10px] font-semibold uppercase tracking-[0.25em] text-slate-600">
                    Scope
                  </div>
                  <ul
                    data-project-scroll
                    className="no-scrollbar mt-2 flex-1 space-y-1.5 overflow-y-auto pr-2 text-sm text-slate-800 sm:space-y-2"
                  >
                    {p.description.map((line, idx) => (
                      <li key={idx} className="flex items-start gap-2">
                        <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-gradient-to-r from-sky-300 to-fuchsia-300 sm:mt-2" />
                        <span>{line}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </motion.article>
            </section>
          );
        })}
      </div>
    </main>
  );
}
