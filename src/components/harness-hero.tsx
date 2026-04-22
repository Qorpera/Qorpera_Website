/* ──────────────────────────────────────────────────────────────
   HarnessHero — editorial hero for the post on harnesses for
   business application.

   A "world of harnesses" — various shapes and tones scattered
   across a warm paper card, with Qorpera sitting in the middle
   as the single element that carries both scale and colour. The
   whole figure is a rounded-rectangle card, clipped with CSS,
   echoing the Anthropic Australia hero pattern (warm paper card
   + the subject as a single dark silhouette).

   Palette
     #0f1117  (ink)           — primary mass + disc
     #2563eb  (accent blue)   — halo, arc (centre only)
     #d4a886  (warm peach)    — upper-right sphere + detail
     #9b8f7a  (muted stone)   — lower-left blob
     paper: #ebe2ca / #f6efdc / #e6d9b3
   ────────────────────────────────────────────────────────────── */

type Dot = {
  x: number;
  y: number;
  r?: number;
  o?: number;
  c?: string;
};

/** Sparse ambient scatter — the ecosystem around the harnesses. */
const SCATTER: Dot[] = [
  { x: 80, y: 55 },
  { x: 400, y: 45, r: 3.2, o: 0.7 },
  { x: 540, y: 80 },
  { x: 715, y: 45 },
  { x: 1050, y: 45 },
  { x: 1130, y: 90, r: 3.2, o: 0.7 },

  { x: 155, y: 145 },
  { x: 540, y: 155, r: 3.2, o: 0.7 },
  { x: 670, y: 175 },
  { x: 960, y: 145 },

  { x: 90, y: 330 },
  { x: 1110, y: 320, r: 3.2, o: 0.7 },
  { x: 1150, y: 400 },

  { x: 90, y: 450 },
  { x: 1140, y: 510 },

  { x: 480, y: 640 },
  { x: 545, y: 670, r: 3.2, o: 0.7 },
  { x: 655, y: 650 },
  { x: 760, y: 680 },

  { x: 80, y: 685 },
  { x: 1085, y: 660 },

  // A single sympathetic peach dot
  { x: 1050, y: 250, r: 3, o: 0.88, c: "#d4a886" },
];

export function HarnessHero({
  asBackground = false,
}: {
  /** When true: fills parent (no max-w, no shadow, no rounding), and the
      SVG uses object-cover-style aspect handling so it always covers. */
  asBackground?: boolean;
} = {}) {
  return (
    <div
      className={
        asBackground
          ? "h-full w-full"
          : "mx-auto w-full max-w-[920px] overflow-hidden rounded-[24px]"
      }
      style={
        asBackground
          ? undefined
          : {
              boxShadow:
                "0 1px 2px rgba(15,17,23,0.05), 0 14px 32px -8px rgba(15,17,23,0.12)",
            }
      }
    >
      <svg
        viewBox="0 0 1200 720"
        preserveAspectRatio={asBackground ? "xMidYMid slice" : "xMidYMid meet"}
        className={asBackground ? "block h-full w-full" : "block h-auto w-full"}
        role="img"
        aria-label="A warm paper card showing a world of harness shapes — a dashed outlined frame, a muted stone blob, a dark ink blob, a peach sphere, and scattered marks — with Qorpera at the centre as a dark disc bearing the Qorpera logo."
      >
        <defs>
          {/* Warm paper — upper-left light source */}
          <radialGradient id="qh-hero-paper-a" cx="18%" cy="12%" r="60%">
            <stop offset="0%" stopColor="#f6efdc" stopOpacity="0.95" />
            <stop offset="100%" stopColor="#f6efdc" stopOpacity="0" />
          </radialGradient>

          {/* Warm paper — lower-right deeper tone */}
          <radialGradient id="qh-hero-paper-b" cx="85%" cy="92%" r="65%">
            <stop offset="0%" stopColor="#e6d9b3" stopOpacity="0.65" />
            <stop offset="100%" stopColor="#e6d9b3" stopOpacity="0" />
          </radialGradient>

          {/* Subtle vignette — darker edges, lighter centre */}
          <radialGradient id="qh-hero-vignette" cx="50%" cy="50%" r="72%">
            <stop offset="55%" stopColor="#0f1117" stopOpacity="0" />
            <stop offset="100%" stopColor="#0f1117" stopOpacity="0.13" />
          </radialGradient>

          {/* Dense dot pattern — editorial paper feel */}
          <pattern
            id="qh-hero-dots"
            x="0"
            y="0"
            width="13"
            height="13"
            patternUnits="userSpaceOnUse"
          >
            <circle cx="1" cy="1" r="0.9" fill="#2a2620" opacity="0.13" />
          </pattern>

          {/* Grain noise filter — organic paper texture */}
          <filter id="qh-hero-grain" x="0" y="0" width="100%" height="100%">
            <feTurbulence type="fractalNoise" baseFrequency="0.9" numOctaves="2" seed="5" />
            <feColorMatrix values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 0.09 0" />
          </filter>

          {/* Soft drop shadow for the central disc */}
          <filter id="qh-hero-disc-shadow" x="-30%" y="-30%" width="160%" height="160%">
            <feGaussianBlur in="SourceAlpha" stdDeviation="7" />
            <feOffset dx="0" dy="5" result="offsetBlur" />
            <feComponentTransfer>
              <feFuncA type="linear" slope="0.26" />
            </feComponentTransfer>
            <feMerge>
              <feMergeNode />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>

        {/* ── BACKGROUND STACK ────────────────────────────────── */}

        <rect width="1200" height="720" fill="#ebe2ca" />
        <rect width="1200" height="720" fill="url(#qh-hero-paper-a)" />
        <rect width="1200" height="720" fill="url(#qh-hero-paper-b)" />
        <rect width="1200" height="720" fill="url(#qh-hero-dots)" />
        <rect
          width="1200"
          height="720"
          filter="url(#qh-hero-grain)"
          style={{ mixBlendMode: "multiply" }}
        />

        {/* ── WORLD OF HARNESSES ─────────────────────────────── */}

        {/* Large outlined dashed frame — upper-left harness (a "framework-only" approach) */}
        <circle
          cx="260"
          cy="210"
          r="180"
          fill="none"
          stroke="#0f1117"
          strokeWidth="1.3"
          strokeDasharray="3 7"
          strokeLinecap="round"
          opacity="0.35"
        />

        {/* Thin dashed connector — outlined frame to the stone blob */}
        <path
          d="M 150 360 Q 175 440, 210 510"
          fill="none"
          stroke="#0f1117"
          strokeWidth="0.9"
          strokeDasharray="1 4"
          strokeLinecap="round"
          opacity="0.45"
        />

        {/* Muted stone organic blob — lower-left harness */}
        <path
          d="M 135 495
             C 155 455, 230 432, 292 458
             C 340 478, 348 548, 318 592
             C 288 640, 215 645, 158 612
             C 105 583, 115 530, 135 495 Z"
          fill="#9b8f7a"
          opacity="0.95"
        />

        {/* Large ink organic blob — bottom-right harness */}
        <path
          d="M 870 400
             C 970 378, 1090 430, 1135 520
             C 1180 608, 1155 700, 1080 720
             C 988 740, 900 700, 860 635
             C 820 565, 810 455, 870 400 Z"
          fill="#0f1117"
          opacity="0.97"
        />

        {/* Small circle cluster (a "fragmented" harness) — mid-right area */}
        <g opacity="0.7">
          <circle cx="970" cy="290" r="9" fill="#0f1117" />
          <circle cx="995" cy="318" r="6" fill="#0f1117" />
          <circle cx="955" cy="320" r="5" fill="#0f1117" />
          <circle cx="988" cy="280" r="4" fill="#0f1117" />
          <circle cx="945" cy="292" r="3.5" fill="#0f1117" />
        </g>

        {/* Peach sphere — upper-right harness (a warmer approach) */}
        <circle cx="1035" cy="170" r="28" fill="#d4a886" />

        {/* Ambient scatter */}
        <g>
          {SCATTER.map((d, i) => (
            <circle
              key={i}
              cx={d.x}
              cy={d.y}
              r={d.r ?? 2.5}
              fill={d.c ?? "#0f1117"}
              opacity={d.o ?? 0.55}
            />
          ))}
        </g>

        {/* ── QORPERA — THE CENTRE ────────────────────────────── */}

        {/* Ghost rings */}
        <circle
          cx="600"
          cy="360"
          r="185"
          fill="none"
          stroke="#0f1117"
          strokeWidth="0.85"
          strokeDasharray="2 6"
          strokeLinecap="round"
          opacity="0.3"
        />
        <circle
          cx="600"
          cy="360"
          r="265"
          fill="none"
          stroke="#0f1117"
          strokeWidth="0.7"
          strokeDasharray="2 7"
          strokeLinecap="round"
          opacity="0.18"
        />

        {/* Tick marks on inner ghost ring */}
        <g opacity="0.45">
          <line x1="600" y1="185" x2="600" y2="197" stroke="#0f1117" strokeWidth="1.2" strokeLinecap="round" />
          <line x1="785" y1="360" x2="773" y2="360" stroke="#0f1117" strokeWidth="1.2" strokeLinecap="round" />
          <line x1="600" y1="535" x2="600" y2="523" stroke="#0f1117" strokeWidth="1.2" strokeLinecap="round" />
          <line x1="415" y1="360" x2="427" y2="360" stroke="#0f1117" strokeWidth="1.2" strokeLinecap="round" />
        </g>

        {/* Central disc — matches the card bg so the logo sits on the paper without a lifted halo */}
        <circle
          cx="600"
          cy="360"
          r="115"
          fill="#ebe2ca"
        />

        {/* Qorpera logo, black, centered on disc */}
        <image
          href="/logo-mark-black.png"
          x={600 - 75}
          y={360 - 56}
          width={150}
          height={112}
          preserveAspectRatio="xMidYMid meet"
          style={{ filter: "brightness(0)" }}
        />

        {/* ── VIGNETTE — final pass over everything ───────────── */}
        <rect width="1200" height="720" fill="url(#qh-hero-vignette)" />
      </svg>
    </div>
  );
}
