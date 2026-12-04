import type { CSSProperties } from "react";

/**
 * The Christmas dressing for the 12 Days calendar, drawn in Trichollective's own ink,
 * paper and white: a string of fairy lights, a wreath for each door and a snowy tree line.
 * All of it is decoration, so it is hidden from screen readers.
 */

const BULBS = [0.08, 0.26, 0.44, 0.62, 0.8, 0.96];
/** Christmas red and pine green, used sparingly against the ink and paper. */
export const XMAS_RED = "#b3122b";
export const XMAS_GREEN = "#0f5132";
/** Two decimal places, so the server and the browser always print the same number. */
const r2 = (n: number) => Math.round(n * 100) / 100;
const BULB_TONE = ["", "advent-bulb-red", "advent-bulb-green"];

/** One swag of fairy lights across the top of a door, reaching over the gap to the next one. */
export function Garland({ offset = 0 }: { offset?: number }) {
  return (
    <span className="advent-garland" aria-hidden>
      <svg viewBox="0 0 100 26" preserveAspectRatio="none" className="absolute inset-0 h-full w-full overflow-visible">
        <path d="M0,3 Q50,26 100,3" fill="none" stroke="rgba(244,243,240,0.45)" strokeWidth="1" vectorEffect="non-scaling-stroke" />
      </svg>
      {BULBS.map((t, i) => (
        <span
          key={t}
          className={`advent-bulb ${BULB_TONE[(i + offset) % 3]}`}
          style={{ left: `${t * 100}%`, top: `${r2(3 + 46 * t * (1 - t))}px`, animationDelay: `${((i + offset) * 0.37) % 2.2}s` } as CSSProperties}
        />
      ))}
    </span>
  );
}

/**
 * A string of fairy lights across the full width of whatever it sits in, in a number of swags.
 * `scale` shrinks the bulbs for small covers on the shelf.
 */
export function LightString({ swags = 3, depth = 30, className, small }: { swags?: number; depth?: number; className?: string; small?: boolean }) {
  const h = depth + 14;
  return (
    <div className={className} aria-hidden style={{ height: h, pointerEvents: "none" }}>
      {Array.from({ length: swags }, (_, s) => (
        <span key={s} style={{ position: "relative", flex: 1, height: h }}>
          <svg viewBox={`0 0 100 ${h}`} preserveAspectRatio="none" style={{ position: "absolute", inset: 0, width: "100%", height: "100%", overflow: "visible" }}>
            <path d={`M0,4 Q50,${2 * depth} 100,4`} fill="none" stroke="rgba(255,255,255,0.55)" strokeWidth="1" vectorEffect="non-scaling-stroke" />
          </svg>
          {[0.06, 0.2, 0.35, 0.5, 0.65, 0.8, 0.94].map((t, i) => (
            <span
              key={t}
              className={`advent-bulb ${BULB_TONE[(i + s) % 3]}`}
              style={{
                left: `${t * 100}%`,
                top: `${r2(4 + (4 * depth - 8) * t * (1 - t))}px`,
                animationDelay: `${((i + s * 3) * 0.37) % 2.2}s`,
                ...(small ? { width: 3, height: 4, marginLeft: -1.5, boxShadow: "0 0 4px 1px rgba(255,246,224,0.8)" } : {}),
              }}
            />
          ))}
        </span>
      ))}
    </div>
  );
}

/** A pine-green wreath with red berries and a red bow, hung on a door that is ready to open. */
export function Wreath({ className }: { className?: string }) {
  const leaves = Array.from({ length: 16 }, (_, i) => i * (360 / 16));
  return (
    <svg viewBox="0 0 48 56" className={className} aria-hidden>
      <g transform="translate(24 24)" fill={XMAS_GREEN}>
        {leaves.map((a) => (
          <g key={a} transform={`rotate(${a})`}>
            <ellipse cx="0" cy="-15" rx="3.1" ry="6.4" transform="rotate(32 0 -15)" />
            <ellipse cx="0" cy="-15" rx="2.2" ry="5" transform="rotate(-38 0 -15)" fill="#1f7a4d" />
          </g>
        ))}
        {[20, 95, 160, 235, 310].map((a) => (
          <circle key={a} cx={r2(Math.cos((a * Math.PI) / 180) * 15)} cy={r2(Math.sin((a * Math.PI) / 180) * 15)} r="2" fill={XMAS_RED} />
        ))}
      </g>
      {/* The bow. */}
      <g fill={XMAS_RED}>
        <path d="M24 40 L15 35 L15 45 Z" />
        <path d="M24 40 L33 35 L33 45 Z" />
        <path d="M22.5 41 L19 54 L23 51 L24 44 Z" />
        <path d="M25.5 41 L29 54 L25 51 L24 44 Z" />
        <circle cx="24" cy="40" r="2.2" fill="#7d0c1e" />
      </g>
    </svg>
  );
}

/* ------------------------------------------------------------------ */
/* Trims: one small Christmas touch for the top of each page.          */
/* ------------------------------------------------------------------ */

/** A sprig of holly: three leaves and three berries. */
export function Holly({ className }: { className?: string }) {
  const leaf = "M0,0 C6,-10 14,-8 18,-16 C24,-10 32,-12 36,-4 C42,-6 46,-2 52,0 C46,2 42,6 36,4 C32,12 24,10 18,16 C14,8 6,10 0,0 Z";
  return (
    <svg viewBox="-60 -40 120 70" className={className} aria-hidden>
      <g fill={XMAS_GREEN}>
        <path d={leaf} transform="rotate(-150) translate(6 0)" />
        <path d={leaf} transform="rotate(-30) translate(6 0)" />
        <path d={leaf} transform="rotate(-90) translate(8 0) scale(0.85)" fill="#1f7a4d" />
      </g>
      <g fill={XMAS_RED}>
        <circle cx="-5" cy="4" r="6" />
        <circle cx="6" cy="5" r="6" />
        <circle cx="0" cy="-4" r="6" />
      </g>
      <g fill="#ffffff" opacity="0.7">
        <circle cx="-7" cy="2" r="1.4" />
        <circle cx="4" cy="3" r="1.4" />
        <circle cx="-2" cy="-6" r="1.4" />
      </g>
    </svg>
  );
}

const BAUBLES = [
  { x: 20, drop: 44, r: 13, fill: XMAS_RED },
  { x: 62, drop: 84, r: 17, fill: XMAS_GREEN },
  { x: 108, drop: 30, r: 11, fill: "#fbfaf7" },
  { x: 150, drop: 66, r: 15, fill: XMAS_RED },
  { x: 196, drop: 40, r: 12, fill: XMAS_GREEN },
];

/** Baubles hanging on threads from the top edge of a page. */
export function Baubles({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 216 124" className={className} aria-hidden>
      {BAUBLES.map((b, i) => (
        <g key={b.x} className="festive-sway" style={{ transformOrigin: `${b.x}px 0px`, animationDelay: `${i * 0.5}s` }}>
          <line x1={b.x} y1="0" x2={b.x} y2={b.drop} stroke="#0b0b0b" strokeWidth="1" />
          <rect x={b.x - 3.5} y={b.drop - 1} width="7" height="6" rx="1.5" fill="#0b0b0b" />
          <circle cx={b.x} cy={b.drop + 5 + b.r} r={b.r} fill={b.fill} stroke="#0b0b0b" strokeWidth="1" />
          <path d={`M${r2(b.x - b.r * 0.55)},${r2(b.drop + 5 + b.r * 0.55)} A${r2(b.r * 0.75)},${r2(b.r * 0.75)} 0 0 1 ${r2(b.x - b.r * 0.1)},${r2(b.drop + 5 + b.r * 0.2)}`} fill="none" stroke="#ffffff" strokeOpacity="0.75" strokeWidth="1.6" strokeLinecap="round" />
        </g>
      ))}
    </svg>
  );
}

/** A candy-cane stripe along the top edge of a page. */
export function CandyStripe({ className }: { className?: string }) {
  return (
    <div
      className={className}
      aria-hidden
      style={{ height: 10, backgroundImage: `repeating-linear-gradient(135deg, ${XMAS_RED} 0 12px, #ffffff 12px 24px)` }}
    />
  );
}

/** A pine garland in swags along the top of a page, with red berries. */
export function PineGarland({ className, swags = 3 }: { className?: string; swags?: number }) {
  const W = 400;
  const N = 70;
  const curve = (t: number) => 4 + 96 * t * (1 - t);
  const needles = Array.from({ length: N + 1 }, (_, i) => {
    const t = i / N;
    const slope = (96 * (1 - 2 * t)) / W;
    return { x: r2(t * W), y: r2(curve(t)), a: r2((Math.atan(slope) * 180) / Math.PI), long: i % 3 === 0 };
  });
  return (
    <div className={className} aria-hidden style={{ display: "flex" }}>
      {Array.from({ length: swags }, (_, s) => (
        <svg key={s} viewBox={`0 -10 ${W} 60`} style={{ flex: 1, height: 60, overflow: "visible" }} preserveAspectRatio="none">
          {/* The branch itself. */}
          <path d={`M0,4 Q${W / 2},52 ${W},4`} fill="none" stroke="#3b2a1a" strokeWidth="2" vectorEffect="non-scaling-stroke" />
          {/* Needles swept back along the branch, above and below it. */}
          {needles.map((n, i) => (
            <g key={i} transform={`translate(${n.x} ${n.y}) rotate(${n.a})`} stroke={i % 2 ? XMAS_GREEN : "#1f7a4d"} strokeWidth="1.6" strokeLinecap="round" vectorEffect="non-scaling-stroke">
              <line x1="0" y1="0" x2={n.long ? -9 : -6} y2={n.long ? -11 : -8} />
              <line x1="0" y1="0" x2={n.long ? -9 : -6} y2={n.long ? 11 : 8} />
              <line x1="0" y1="0" x2="-3" y2={n.long ? -12 : -9} />
              <line x1="0" y1="0" x2="-3" y2={n.long ? 12 : 9} />
            </g>
          ))}
          {[0.14, 0.32, 0.5, 0.68, 0.86].map((t) => (
            <g key={t} fill={XMAS_RED}>
              <circle cx={r2(t * W)} cy={r2(curve(t) + 5)} r="4" />
              <circle cx={r2(t * W + 7)} cy={r2(curve(t) + 2)} r="3.2" />
            </g>
          ))}
        </svg>
      ))}
    </div>
  );
}

/** A red gift ribbon across the top of a page, tied in a bow at the centre. */
export function GiftRibbon({ className }: { className?: string }) {
  return (
    <div className={className} aria-hidden>
      <div style={{ height: 14, background: XMAS_RED, boxShadow: `inset 0 3px 0 rgba(255,255,255,0.18), inset 0 -3px 0 rgba(0,0,0,0.18)` }} />
      <svg viewBox="-70 -6 140 70" style={{ display: "block", width: 150, height: 75, margin: "-22px auto 0" }}>
        <g fill={XMAS_RED} stroke="#7d0c1e" strokeWidth="1.2">
          <path d="M0,10 C-22,-14 -62,-8 -58,14 C-56,30 -22,26 0,12 Z" />
          <path d="M0,10 C22,-14 62,-8 58,14 C56,30 22,26 0,12 Z" />
          <path d="M-4,14 L-22,58 L-10,50 L-2,60 L4,16 Z" />
          <path d="M4,14 L22,58 L10,50 L2,60 L-4,16 Z" />
          <rect x="-8" y="3" width="16" height="16" rx="4" />
        </g>
      </svg>
    </div>
  );
}

/** A scatter of small four-point stars in red, green and ink. */
export function Stars({ className }: { className?: string }) {
  const star = (cx: number, cy: number, r: number) =>
    `M${cx},${cy - r} Q${cx},${cy} ${cx + r},${cy} Q${cx},${cy} ${cx},${cy + r} Q${cx},${cy} ${cx - r},${cy} Q${cx},${cy} ${cx},${cy - r} Z`;
  const pts: [number, number, number, string][] = [
    [18, 22, 12, XMAS_RED],
    [62, 54, 8, XMAS_GREEN],
    [104, 18, 16, XMAS_GREEN],
    [142, 62, 9, XMAS_RED],
    [176, 26, 11, "#0b0b0b"],
    [84, 86, 6, XMAS_RED],
  ];
  return (
    <svg viewBox="0 0 200 100" className={className} aria-hidden>
      {pts.map(([x, y, r, fill], i) => (
        <path key={i} d={star(x, y, r)} fill={fill} className="advent-tree-light" style={{ animationDelay: `${i * 0.45}s` }} />
      ))}
    </svg>
  );
}

type Tree = { x: number; h: number; tone: "back" | "mid" | "front"; lights?: boolean };

const TREES: Tree[] = [
  { x: 150, h: 110, tone: "back" },
  { x: 235, h: 172, tone: "front", lights: true },
  { x: 330, h: 105, tone: "mid" },
  { x: 410, h: 140, tone: "back" },
  { x: 500, h: 88, tone: "mid" },
  { x: 590, h: 64, tone: "back" },
  { x: 860, h: 70, tone: "back" },
  { x: 945, h: 108, tone: "mid" },
  { x: 1030, h: 146, tone: "back" },
  { x: 1115, h: 98, tone: "mid" },
  { x: 1205, h: 178, tone: "front", lights: true },
  { x: 1295, h: 118, tone: "back" },
];

const TONE = { back: "#2b2b2b", mid: "#55544f", front: "#fbfaf7" } as const;

/** Three small firs for a corner of the cover: one white with lights and a star, two behind it. */
export function TreeCluster({ className }: { className?: string }) {
  return (
    <svg viewBox="0 -8 230 220" className={className} aria-hidden>
      <Fir x={52} h={104} tone="mid" />
      <Fir x={186} h={126} tone="mid" />
      <Fir x={118} h={176} tone="front" lights />
    </svg>
  );
}

function Fir({ x, h, tone, lights }: Tree) {
  const base = 196;
  const w = h * 0.52;
  // Three tiers, each a little wider than the one above, and a short trunk.
  const tiers = [0, 0.3, 0.58].map((start, i) => {
    const top = base - h + h * start * 0.9;
    const bottom = base - h + h * (0.46 + i * 0.24);
    const half = (w / 2) * (0.5 + i * 0.25);
    return `M${x},${r2(top)} L${r2(x + half)},${r2(bottom)} L${r2(x - half)},${r2(bottom)} Z`;
  });
  const dots = lights
    ? [
        [0.12, 0.42],
        [-0.14, 0.56],
        [0.2, 0.68],
        [-0.05, 0.74],
        [-0.26, 0.86],
        [0.3, 0.9],
        [0.04, 0.94],
      ]
    : [];
  return (
    <g>
      <rect x={r2(x - h * 0.03)} y={base - 4} width={r2(h * 0.06)} height={14} fill={TONE[tone]} />
      {tiers.map((d) => (
        <path key={d} d={d} fill={TONE[tone]} />
      ))}
      {lights && (
        <path
          d={`M${x},${base - h - 13} l3,8 8,1 -6,6 2,8 -7,-4 -7,4 2,-8 -6,-6 8,-1 z`}
          fill="#ffffff"
          className="advent-star"
        />
      )}
      {dots.map(([dx, dy], i) => (
        <circle key={i} cx={r2(x + dx * w)} cy={r2(base - h + dy * h)} r="3" fill={i % 2 ? XMAS_GREEN : XMAS_RED} className="advent-tree-light" style={{ animationDelay: `${(i * 0.41) % 2}s` }} />
      ))}
    </g>
  );
}

/** A snowy rise with fir trees, along the bottom of the scene. */
export function TreeLine({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 1440 240" preserveAspectRatio="xMidYMax slice" className={className} aria-hidden>
      {TREES.filter((t) => t.tone === "back").map((t) => (
        <Fir key={t.x} {...t} />
      ))}
      <path d="M0,206 C200,180 420,214 720,198 C1000,184 1240,214 1440,190 L1440,240 L0,240 Z" fill="#1c1c1c" />
      {TREES.filter((t) => t.tone !== "back").map((t) => (
        <Fir key={t.x} {...t} />
      ))}
      <path d="M0,214 C240,192 480,226 720,208 C960,192 1200,226 1440,202 L1440,240 L0,240 Z" fill="#fbfaf7" />
    </svg>
  );
}
