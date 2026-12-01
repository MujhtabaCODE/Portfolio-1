"use client";

import { useEffect, useState } from "react";

/**
 * Full-screen intro: a counter runs to 100, then the curtain lifts and
 * releases the hero's entrance animation (paused via html.is-loading).
 */
export default function Preloader() {
  const [count, setCount] = useState(0);
  const [leaving, setLeaving] = useState(false);
  const [gone, setGone] = useState(false);

  useEffect(() => {
    const root = document.documentElement;
    const release = () => {
      if (!location.hash) window.scrollTo(0, 0);
      root.classList.remove("is-loading");
    };

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      release(); // .preloader is hidden by CSS under reduced motion
      return;
    }

    const duration = 1500;
    const t0 = performance.now();
    let id = 0;
    const timers: ReturnType<typeof setTimeout>[] = [];
    const tick = (now: number) => {
      const p = Math.min(1, (now - t0) / duration);
      const eased = 1 - Math.pow(1 - p, 3);
      setCount(Math.round(eased * 100));
      if (p < 1) {
        id = requestAnimationFrame(tick);
      } else {
        timers.push(
          setTimeout(() => {
            setLeaving(true);
            release();
            timers.push(setTimeout(() => setGone(true), 1100));
          }, 180),
        );
      }
    };
    id = requestAnimationFrame(tick);
    return () => {
      cancelAnimationFrame(id);
      timers.forEach(clearTimeout);
    };
  }, []);

  if (gone) return null;

  return (
    <div
      aria-hidden
      className="preloader fixed inset-0 z-[100] flex flex-col justify-between bg-surface p-5 text-fg md:p-10"
      data-leaving={leaving || undefined}
    >
      <div className="flex justify-between text-[15px] text-fg/60">
        <span>Syed Mujhtaba</span>
        <span>Portfolio 2026</span>
      </div>
      <div className="flex items-end justify-between gap-6">
        <div className="mb-[2vw] h-px flex-1 bg-fg/15">
          <div className="h-px origin-left bg-accent" style={{ transform: `scaleX(${count / 100})` }} />
        </div>
        <span className="display tabular-nums text-[22vw] leading-[0.75] md:text-[16vw]">
          {count}
        </span>
      </div>
    </div>
  );
}
