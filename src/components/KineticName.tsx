"use client";

import { useEffect, useRef } from "react";

type Props = { lines: string[]; className?: string };

/**
 * The hero name. Each letter is heavy at rest and thins and narrows
 * as the cursor passes over it, like a reading lens.
 */
export default function KineticName({ lines, className = "" }: Props) {
  const root = useRef<HTMLHeadingElement>(null);
  const letters = useRef<HTMLSpanElement[]>([]);

  useEffect(() => {
    const el = root.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    if (!window.matchMedia("(pointer: fine)").matches) return;

    const pointer = { x: -9999, y: -9999 };
    const state = letters.current.map(() => ({ w: 800, d: 100 }));
    let id = 0;

    const onMove = (e: PointerEvent) => {
      pointer.x = e.clientX;
      pointer.y = e.clientY;
    };
    const onLeave = () => {
      pointer.x = -9999;
      pointer.y = -9999;
    };

    const tick = () => {
      const radius = Math.max(window.innerWidth * 0.22, 220);
      letters.current.forEach((span, i) => {
        const r = span.getBoundingClientRect();
        const cx = r.left + r.width / 2;
        const cy = r.top + r.height / 2;
        const dist = Math.hypot(pointer.x - cx, pointer.y - cy);
        const t = Math.max(0, 1 - dist / radius);
        const ease = t * t * (3 - 2 * t);
        const targetW = 800 - ease * 600; // 800 → 200
        const targetD = 100 - ease * 25; // 100 → 75
        const s = state[i];
        s.w += (targetW - s.w) * 0.12;
        s.d += (targetD - s.d) * 0.12;
        span.style.fontVariationSettings = `"opsz" 96, "wght" ${s.w.toFixed(1)}, "wdth" ${s.d.toFixed(1)}`;
        // Letters under the lens also pick up the accent colour
        const mix = ((800 - s.w) / 600) * 100;
        span.style.color = `color-mix(in oklab, var(--color-accent) ${mix.toFixed(1)}%, currentColor)`;
      });
      id = requestAnimationFrame(tick);
    };

    window.addEventListener("pointermove", onMove, { passive: true });
    document.documentElement.addEventListener("pointerleave", onLeave);
    id = requestAnimationFrame(tick);
    return () => {
      cancelAnimationFrame(id);
      window.removeEventListener("pointermove", onMove);
      document.documentElement.removeEventListener("pointerleave", onLeave);
    };
  }, []);

  let n = 0;
  return (
    <h1 ref={root} className={`display select-none ${className}`} aria-label={lines.join(" ")}>
      {lines.map((line, li) => (
        <span
          key={line}
          aria-hidden
          className={`block overflow-hidden pb-[0.06em] ${li % 2 ? "text-right" : ""}`}
        >
          {line.split("").map((ch) => {
            const i = n++;
            return (
              <span
                key={i}
                ref={(node) => {
                  if (node) letters.current[i] = node;
                }}
                className="rise"
                style={{ animationDelay: `${120 + i * 55}ms` }}
              >
                {ch}
              </span>
            );
          })}
        </span>
      ))}
    </h1>
  );
}
