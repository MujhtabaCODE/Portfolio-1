"use client";

import { useLayoutEffect, useRef, useState } from "react";
import { motion, useScroll, useSpring, useTransform, useMotionValueEvent } from "motion/react";
import { projects, type Project } from "@/lib/data";
import Placeholder from "./Placeholder";
import ProjectVisual from "./ProjectVisual";
import InView from "./InView";

function ProjectCard({ p, index }: { p: Project; index: number }) {
  return (
    <article
      aria-labelledby={`${p.slug}-title`}
      className={`grid shrink-0 gap-6 rounded-[28px] p-6 md:h-full md:w-[78vw] md:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] md:gap-10 md:p-10 bg-surface text-fg ring-1 ring-inset ring-fg/10`}
    >
      <div className="flex min-w-0 flex-col">
        <p className="text-[15px] opacity-70">
          {p.kind} · <span className={p.status === "In progress" ? "text-accent" : ""}>{p.status}</span>
          <span className="sr-only">, project {index + 1} of {projects.length}</span>
        </p>
        <h3
          id={`${p.slug}-title`}
          className="display mt-2 text-[clamp(3.25rem,min(7.5vw,13vh),8.5rem)]"
        >
          {p.name}
        </h3>
        <p className="mt-5 max-w-[42ch] text-lg leading-snug md:text-[clamp(1rem,2.4vh,1.25rem)]">{p.pitch}</p>

        <ul className="mt-5 space-y-2 text-[15px] leading-snug opacity-85 [@media(min-width:768px)_and_(max-height:720px)]:hidden">
          {p.points.map((pt) => (
            <li key={pt} className="flex gap-3">
              <span aria-hidden className="mt-[0.55em] size-1.5 shrink-0 rounded-full bg-current" />
              {pt}
            </li>
          ))}
        </ul>

        <div className="mt-auto pt-6">
          <ul className="flex flex-wrap gap-x-4 gap-y-1 text-sm opacity-70" aria-label="Built with">
            {p.stack.map((s) => (
              <li key={s}>{s}</li>
            ))}
          </ul>
          <div className="mt-5 flex flex-wrap gap-3">
            {p.live && (
              <a
                href={p.live}
                target="_blank"
                rel="noreferrer"
                className="rounded-full bg-accent px-5 py-2.5 text-[15px] font-medium text-night transition-colors hover:bg-fg"
              >
                Open live site
              </a>
            )}
            {p.repo ? (
              <a
                href={p.repo}
                target="_blank"
                rel="noreferrer"
                className={
                  p.live
                    ? "rounded-full border border-fg/40 px-5 py-2.5 text-[15px] font-medium transition-colors hover:bg-fg hover:text-night"
                    : "rounded-full bg-accent px-5 py-2.5 text-[15px] font-medium text-night transition-colors hover:bg-fg"
                }
              >
                View code on GitHub
              </a>
            ) : (
              !p.live && (
                <span className="rounded-full border border-fg/20 px-5 py-2.5 text-[15px] text-fg/70">
                  Academic &amp; personal work
                </span>
              )
            )}
          </div>
        </div>
      </div>

      {(() => {
        const art = p.image ? (
          <Placeholder
            src={p.image}
            alt={`${p.name} screenshot`}
            hint={`/public/projects/${p.slug}.jpg`}
            className="aspect-[16/10] rounded-[18px] bg-fg/[0.03] text-fg transition-transform duration-700 ease-out group-hover:scale-[1.03] md:aspect-auto md:h-full"
            sizes="(min-width: 768px) 45vw, 100vw"
          />
        ) : (
          <InView className="aspect-[16/10] transition-transform duration-700 ease-out group-hover:scale-[1.02] md:aspect-auto md:h-full">
            <ProjectVisual visual={p.visual} />
          </InView>
        );
        const href = p.live ?? p.repo;
        return href ? (
          <a
            href={href}
            target="_blank"
            rel="noreferrer"
            data-cursor={p.live ? "Open site" : "View code"}
            aria-label={`${p.live ? "Open" : "View code for"} ${p.name}`}
            className="group block overflow-hidden rounded-[18px] md:h-full"
          >
            {art}
          </a>
        ) : (
          <div className="group overflow-hidden rounded-[18px] md:h-full">{art}</div>
        );
      })()}
    </article>
  );
}

export default function Work() {
  const section = useRef<HTMLElement>(null);
  const track = useRef<HTMLDivElement>(null);
  const [distance, setDistance] = useState(0);
  const [desktop, setDesktop] = useState(false);
  const [active, setActive] = useState(0);

  useLayoutEffect(() => {
    const mq = window.matchMedia("(min-width: 768px)");
    const measure = () => {
      setDesktop(mq.matches);
      if (track.current) {
        setDistance(Math.max(0, track.current.scrollWidth - window.innerWidth));
      }
    };
    measure();
    window.addEventListener("resize", measure);
    mq.addEventListener("change", measure);
    return () => {
      window.removeEventListener("resize", measure);
      mq.removeEventListener("change", measure);
    };
  }, []);

  const { scrollYProgress } = useScroll({
    target: section,
    offset: ["start start", "end end"],
  });
  const smooth = useSpring(scrollYProgress, { stiffness: 140, damping: 30, mass: 0.4 });
  const x = useTransform(smooth, [0, 1], [0, -distance]);

  useMotionValueEvent(scrollYProgress, "change", (v) => {
    setActive(Math.min(projects.length - 1, Math.floor(Math.max(0, v - 0.08) * projects.length)));
  });

  return (
    <section
      id="work"
      ref={section}
      aria-labelledby="work-title"
      className="relative bg-night text-fg"
      style={{ height: desktop ? `calc(100svh + ${distance}px)` : "auto" }}
    >
      <div className="flex flex-col gap-8 py-16 md:sticky md:top-0 md:h-[100svh] md:overflow-hidden md:py-0">
        <div className="flex items-end justify-between px-5 md:px-10 md:pt-8">
          <h2 id="work-title" className="text-[15px] font-medium">
            Selected work
          </h2>
          <p className="hidden text-[15px] tabular-nums text-accent md:block" aria-live="polite">
            {projects[active].name}, {active + 1} of {projects.length}
          </p>
        </div>

        <motion.div
          ref={track}
          style={desktop ? { x } : undefined}
          className="flex flex-col gap-6 px-5 md:min-h-0 md:flex-1 md:flex-row md:gap-[3vw] md:px-10"
        >
          <div className="flex shrink-0 flex-col justify-between md:w-[30vw] md:pb-4">
            <p className="display text-[clamp(2.75rem,5.4vw,6rem)] text-fg">
              From data models to pixels.
            </p>
            <p className="mt-6 max-w-[34ch] text-lg leading-snug text-fg/55">
              Machine learning in Python, product UI in plain
              JavaScript, and layouts that work on every screen.
            </p>
          </div>

          {projects.map((p, i) => (
            <ProjectCard key={p.slug} p={p} index={i} />
          ))}
          <div aria-hidden className="hidden shrink-0 md:block md:w-[1vw]" />
        </motion.div>

        <div className="hidden px-10 pb-8 md:block">
          <div className="h-px w-full bg-fg/15">
            <motion.div style={{ scaleX: smooth }} className="h-px origin-left bg-accent" />
          </div>
        </div>
      </div>
    </section>
  );
}
