import type { Project } from "@/lib/data";

/**
 * Code-drawn artwork for each project, used until a real screenshot
 * is set in data.ts. Everything is deterministic so server and client match.
 */

function rng(seed: number) {
  return () => {
    seed |= 0;
    seed = (seed + 0x6d2b79f5) | 0;
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function Frame({ children, caption }: { children: React.ReactNode; caption: string }) {
  return (
    <div className="relative h-full w-full overflow-hidden rounded-[18px] bg-fg/[0.03] ring-1 ring-inset ring-fg/10">
      <div className="hatch absolute inset-0 text-fg opacity-40" />
      {children}
      <p className="absolute bottom-4 left-5 text-xs tracking-wide text-fg/50 uppercase">{caption}</p>
    </div>
  );
}

/* Transactions as dots; a handful of frauds sit outside the cluster and pulse. */
function Fraud() {
  const r = rng(7);
  const normal = Array.from({ length: 170 }, () => {
    // roughly gaussian cluster
    const a = r() * Math.PI * 2;
    const d = Math.sqrt(-2 * Math.log(r() + 1e-6)) * 11;
    // rounded so server and browser Math produce identical attributes
    return { x: +(42 + Math.cos(a) * d * 1.4).toFixed(2), y: +(52 + Math.sin(a) * d).toFixed(2) };
  });
  const fraud = [
    { x: 84, y: 18 },
    { x: 88, y: 30 },
    { x: 78, y: 12 },
    { x: 91, y: 22 },
    { x: 12, y: 86 },
    { x: 80, y: 82 },
  ];
  return (
    <Frame caption="1M+ transactions · class imbalance">
      <svg viewBox="0 0 100 100" preserveAspectRatio="none" className="absolute inset-0 h-full w-full">
        <line
          x1="58"
          y1="0"
          x2="100"
          y2="62"
          className="viz-draw"
          stroke="var(--color-accent)"
          strokeWidth="0.35"
          strokeDasharray="1.4 1.4"
          vectorEffect="non-scaling-stroke"
        />
      </svg>
      <svg viewBox="0 0 100 100" className="absolute inset-0 h-full w-full" preserveAspectRatio="xMidYMid slice">
        {normal.map((p, i) => (
          <circle
            key={i}
            cx={p.x}
            cy={p.y}
            r="0.7"
            fill="var(--color-fg)"
            fillOpacity={0.25 + (i % 5) * 0.08}
            className="viz-pop"
            style={{ animationDelay: `${(i % 40) * 18}ms` }}
          />
        ))}
        {fraud.map((p, i) => (
          <g key={i}>
            <circle cx={p.x} cy={p.y} r="2.6" fill="none" stroke="var(--color-accent)" strokeWidth="0.3" className="viz-ping" style={{ animationDelay: `${i * 420}ms` }} />
            <circle cx={p.x} cy={p.y} r="1.1" fill="var(--color-accent)" />
          </g>
        ))}
      </svg>
      <div className="absolute right-5 top-5 rounded-full bg-night/70 px-3 py-1.5 text-xs text-accent ring-1 ring-accent/30 backdrop-blur">
        flagged: 6
      </div>
    </Frame>
  );
}

/* GitHub-style activity grid that fills in left to right. */
function Heatmap() {
  const r = rng(21);
  const cols = 24;
  const cells = Array.from({ length: cols * 7 }, (_, i) => {
    const col = Math.floor(i / 7);
    const v = r();
    const bias = col / cols; // gets more consistent over time
    const level = v + bias * 0.6 > 1.15 ? 4 : v + bias * 0.5 > 0.85 ? 3 : v > 0.55 ? 2 : v > 0.3 ? 1 : 0;
    return { col, row: i % 7, level };
  });
  const alpha = [0.06, 0.25, 0.45, 0.7, 1];
  return (
    <Frame caption="Streak · 41 days">
      <div className="absolute inset-0 flex flex-col justify-center gap-6 p-6 md:p-10">
        <div className="flex items-baseline justify-between text-fg">
          <span className="display text-[clamp(2.5rem,5vw,5rem)]">41</span>
          <span className="text-sm text-fg/50">bench press · 72.5 kg ↑</span>
        </div>
        <div
          className="grid gap-[3px]"
          style={{ gridTemplateColumns: `repeat(${cols}, 1fr)`, gridTemplateRows: "repeat(7, 1fr)", gridAutoFlow: "column" }}
        >
          {cells.map((c, i) => (
            <span
              key={i}
              className="viz-pop aspect-square rounded-[2px]"
              style={{
                background: `color-mix(in oklab, var(--color-accent) ${alpha[c.level] * 100}%, transparent)`,
                outline: c.level === 0 ? "1px solid color-mix(in srgb, var(--color-fg) 8%, transparent)" : undefined,
                animationDelay: `${c.col * 35 + c.row * 12}ms`,
              }}
            />
          ))}
        </div>
      </div>
    </Frame>
  );
}

/* Three device frames, same layout reflowing from desktop to phone. */
function Browsers() {
  const bar = (w: string, o = 0.18) => (
    <span className="block h-2 rounded-full" style={{ width: w, background: `color-mix(in srgb, var(--color-fg) ${o * 100}%, transparent)` }} />
  );
  return (
    <Frame caption="Mobile-first · semantic HTML">
      <div className="absolute inset-0 grid place-items-center p-6">
        <div className="relative h-[72%] w-[88%]">
          {/* desktop */}
          <div className="viz-float absolute left-0 top-0 h-[78%] w-[72%] overflow-hidden rounded-lg bg-surface ring-1 ring-fg/15 shadow-2xl">
            <div className="flex gap-1 border-b border-fg/10 px-2 py-1.5">
              {[0, 1, 2].map((i) => (
                <span key={i} className="size-1.5 rounded-full bg-fg/25" />
              ))}
            </div>
            <div className="grid grid-cols-[2fr_1fr] gap-3 p-3">
              <div className="space-y-2">
                <span className="block h-4 w-3/4 rounded bg-accent/80" />
                {bar("90%")}
                {bar("70%")}
                <span className="mt-3 block h-10 rounded bg-fg/10" />
              </div>
              <span className="block rounded bg-fg/10" />
            </div>
          </div>
          {/* tablet */}
          <div
            className="viz-float absolute bottom-0 left-[44%] h-[62%] w-[34%] overflow-hidden rounded-lg bg-surface ring-1 ring-fg/15 shadow-2xl"
            style={{ animationDelay: "-2s" }}
          >
            <div className="space-y-2 p-3">
              <span className="block h-3 w-2/3 rounded bg-accent/80" />
              {bar("100%")}
              {bar("80%")}
              <span className="block h-8 rounded bg-fg/10" />
              <span className="block h-8 rounded bg-fg/10" />
            </div>
          </div>
          {/* phone */}
          <div
            className="viz-float absolute bottom-[8%] right-0 h-[70%] w-[17%] overflow-hidden rounded-xl bg-surface ring-1 ring-fg/15 shadow-2xl"
            style={{ animationDelay: "-4s" }}
          >
            <div className="space-y-1.5 p-2">
              <span className="block h-2.5 rounded bg-accent/80" />
              {bar("100%", 0.15)}
              {bar("70%", 0.15)}
              <span className="block h-6 rounded bg-fg/10" />
              <span className="block h-6 rounded bg-fg/10" />
            </div>
          </div>
        </div>
      </div>
    </Frame>
  );
}

export default function ProjectVisual({ visual }: { visual: Project["visual"] }) {
  if (visual === "fraud") return <Fraud />;
  if (visual === "heatmap") return <Heatmap />;
  return <Browsers />;
}
