"use client";

import { useEffect, useRef, useState } from "react";

/**
 * Custom cursor (mouse only): a dot that tracks exactly and a ring that
 * trails it. Over links the ring grows; over [data-cursor="Label"] it
 * becomes a filled disc showing that label.
 */
export default function Cursor() {
  const dot = useRef<HTMLDivElement>(null);
  const ring = useRef<HTMLDivElement>(null);
  const [label, setLabel] = useState<string | null>(null);
  const [hovering, setHovering] = useState(false);

  useEffect(() => {
    const fine = window.matchMedia("(pointer: fine)").matches;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!fine || reduced) return;
    document.documentElement.classList.add("has-cursor");

    const pos = { x: -100, y: -100 };
    const lag = { x: -100, y: -100 };
    let id = 0;

    const onMove = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      pos.x = e.clientX;
      pos.y = e.clientY;
      const el = e.target as HTMLElement;
      const labelled = el.closest<HTMLElement>("[data-cursor]");
      setLabel(labelled?.dataset.cursor ?? null);
      setHovering(!!el.closest("a, button"));
    };
    const onLeave = () => {
      pos.x = pos.y = -100;
    };

    const loop = () => {
      lag.x += (pos.x - lag.x) * 0.16;
      lag.y += (pos.y - lag.y) * 0.16;
      if (dot.current) dot.current.style.transform = `translate3d(${pos.x}px, ${pos.y}px, 0)`;
      if (ring.current) ring.current.style.transform = `translate3d(${lag.x}px, ${lag.y}px, 0)`;
      id = requestAnimationFrame(loop);
    };
    id = requestAnimationFrame(loop);

    window.addEventListener("pointermove", onMove, { passive: true });
    document.documentElement.addEventListener("pointerleave", onLeave);
    return () => {
      cancelAnimationFrame(id);
      window.removeEventListener("pointermove", onMove);
      document.documentElement.removeEventListener("pointerleave", onLeave);
      document.documentElement.classList.remove("has-cursor");
    };
  }, []);

  const size = label ? 96 : hovering ? 56 : 32;

  return (
    <div aria-hidden className="custom-cursor pointer-events-none fixed inset-0 z-[90]">
      <div ref={ring} className="absolute left-0 top-0">
        <div
          className={`grid -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full text-[13px] font-medium transition-[width,height,background-color,border-color] duration-300 ease-out ${
            label ? "bg-accent text-night" : "border border-fg/50 mix-blend-difference"
          }`}
          style={{ width: size, height: size }}
        >
          {label && <span className="px-2 text-center leading-tight">{label}</span>}
        </div>
      </div>
      <div ref={dot} className="absolute left-0 top-0">
        <div
          className={`size-1.5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-fg transition-opacity ${label ? "opacity-0" : ""}`}
        />
      </div>
    </div>
  );
}
