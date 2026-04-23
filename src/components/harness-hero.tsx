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

/** Sparse ambient scatter — the ecosystem around the harnesses.
 *  Three tight halos (yellow for the bulb, red for the brain, blue
 *  for the slate map) plus a handful of ambient marks elsewhere. */
const SCATTER: Dot[] = [
  // Non-yellow ambient dots
  { x: 1130, y: 90, r: 3.2, o: 0.78, c: "#89a0b8" }, // slate blue
  { x: 1150, y: 400, r: 3, o: 0.78, c: "#c89aa6" }, // dusty pink
  { x: 90, y: 450, r: 3, o: 0.78, c: "#89a0b8" }, // slate blue
  { x: 545, y: 670, r: 3.2, o: 0.7 },
  { x: 760, y: 680, r: 3, o: 0.78, c: "#9c86b0" }, // muted purple
  { x: 1050, y: 250, r: 3, o: 0.88, c: "#d4a886" }, // peach

  // Sparks inside the bulb glass
  { x: 180, y: 160, r: 3.2, o: 0.98, c: "#d4a642" },
  { x: 315, y: 300, r: 3, o: 0.95, c: "#d4a642" },
  { x: 225, y: 340, r: 2.8, o: 0.94, c: "#d4a642" },

  // Tight halo hugging the bulb glass
  { x: 95, y: 260, r: 4.2, o: 1, c: "#a86f1e" },
  { x: 115, y: 345, r: 3.8, o: 0.98, c: "#d4a642" },
  { x: 422, y: 260, r: 4.2, o: 1, c: "#a86f1e" },
  { x: 410, y: 340, r: 3.8, o: 0.98, c: "#d4a642" },
  { x: 220, y: 32, r: 3.4, o: 0.95, c: "#d4a642" },
  { x: 365, y: 55, r: 3.6, o: 0.98, c: "#d4a642" },

  // Glow pooling under the screw base
  { x: 260, y: 580, r: 3.6, o: 0.98, c: "#a86f1e" },
  { x: 350, y: 555, r: 3.4, o: 0.94, c: "#d4a642" },

  // Inner red halo around the brain
  { x: 455, y: 340, r: 4, o: 0.98, c: "#ef4444" },
  { x: 540, y: 470, r: 3.6, o: 0.95, c: "#ef4444" },
  { x: 710, y: 470, r: 3.6, o: 0.95, c: "#a52a2a" },
  { x: 745, y: 395, r: 4, o: 0.98, c: "#ef4444" },
  { x: 700, y: 250, r: 3.4, o: 0.92, c: "#a52a2a" },
  { x: 605, y: 240, r: 3.6, o: 0.95, c: "#ef4444" },

  // Blues around the slate "map" panel
  { x: 890, y: 405, r: 3.6, o: 0.95, c: "#5a7a9a" },
  { x: 1075, y: 410, r: 3.6, o: 0.95, c: "#5a7a9a" },
  { x: 830, y: 490, r: 3.4, o: 0.92, c: "#89a0b8" },
  { x: 1150, y: 490, r: 3.4, o: 0.92, c: "#89a0b8" },
  { x: 1020, y: 700, r: 3.6, o: 0.95, c: "#5a7a9a" },

  // Orange + grey around the pencil
  { x: 780, y: 60, r: 3.4, o: 0.92, c: "#d4936a" },
  { x: 810, y: 165, r: 3.6, o: 0.95, c: "#b87a45" },
  { x: 930, y: 215, r: 3.6, o: 0.95, c: "#d4936a" },
  { x: 900, y: 290, r: 3.4, o: 0.92, c: "#8a8a8a" },
  { x: 870, y: 340, r: 3.2, o: 0.9, c: "#9a9088" },

  // Outer red halo — roughly twice the inner radius
  { x: 880, y: 285, r: 3.4, o: 0.9, c: "#ef4444" },
  { x: 675, y: 70, r: 3.6, o: 0.92, c: "#d06b6b" },
  { x: 455, y: 125, r: 3.2, o: 0.88, c: "#a52a2a" },
  { x: 320, y: 430, r: 3.6, o: 0.92, c: "#d06b6b" },
  { x: 480, y: 640, r: 3.2, o: 0.88, c: "#a52a2a" },
  { x: 735, y: 640, r: 3.4, o: 0.9, c: "#ef4444" },
  { x: 895, y: 430, r: 3.6, o: 0.92, c: "#d06b6b" },
  { x: 855, y: 215, r: 3.2, o: 0.88, c: "#d06b6b" },

  // Ambient fills across empty edges
  { x: 500, y: 30, r: 3.2, o: 0.88, c: "#c49030" },
  { x: 990, y: 30, r: 3, o: 0.85, c: "#89a0b8" },
  { x: 1175, y: 240, r: 3.2, o: 0.88, c: "#89a0b8" },
  { x: 240, y: 685, r: 3.2, o: 0.88, c: "#d06b6b" },
  { x: 580, y: 685, r: 3, o: 0.85, c: "#ef4444" },
  { x: 40, y: 580, r: 3.2, o: 0.88, c: "#d4a642" },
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
          : "mx-auto w-full max-w-[720px] overflow-hidden rounded-[24px]"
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
        aria-label="A warm paper card showing a world of harness shapes — a lightbulb built from a dashed amber bulb outline, a cluster of muted-yellow glow dots inside, and a stone-coloured threaded screw base directly below; a tilted pencil with a pink eraser nearby pointing down-right; a slate-blue panel holding a small network of nodes; a peach sphere; a red cartoon brain at the centre; and yellow glow dots scattered across the warm paper."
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

        {/* ── LIGHTBULB — upper-left figure ────────────────────── */}

        {/* Glass bulb — dashed teardrop outline, amber */}
        <path
          d="M 260 70
             C 180 70, 130 140, 130 220
             C 130 295, 185 350, 235 370
             L 235 382
             L 285 382
             L 285 370
             C 335 350, 390 295, 390 220
             C 390 140, 340 70, 260 70 Z"
          fill="none"
          stroke="#a8842f"
          strokeWidth="1.8"
          strokeDasharray="3 7"
          strokeLinecap="round"
          opacity="0.78"
        />

        {/* Filament glow — cluster inside the bulb */}
        <g opacity="0.92">
          <circle cx="260" cy="220" r="9" fill="#e8c968" />
          <circle cx="236" cy="238" r="5.5" fill="#d4a642" />
          <circle cx="286" cy="235" r="5.5" fill="#f0d27b" />
          <circle cx="246" cy="195" r="4" fill="#c49030" />
          <circle cx="282" cy="200" r="4" fill="#e8c968" />
        </g>

        {/* Socket collar — dark metal band between glass and cap */}
        <rect x="228" y="382" width="64" height="10" fill="#3d3a33" opacity="0.92" />

        {/* Threaded screw cap — rounded taper */}
        <path
          d="M 218 392
             L 302 392
             C 308 412, 310 438, 306 462
             C 302 486, 291 508, 278 516
             L 242 516
             C 229 508, 218 486, 214 462
             C 210 438, 212 412, 218 392 Z"
          fill="#9b8f7a"
          stroke="#5c5242"
          strokeWidth="1.3"
          opacity="0.95"
        />

        {/* Thread ridges on the cap */}
        <g stroke="#5c5242" strokeWidth="1.6" fill="none" strokeLinecap="round" opacity="0.72">
          <path d="M 217 416 Q 260 421, 303 416" />
          <path d="M 213 446 Q 260 452, 307 446" />
          <path d="M 217 480 Q 260 486, 303 480" />
        </g>

        {/* Contact tip — rounded dark nub at the bottom */}
        <path
          d="M 246 516
             C 248 528, 254 538, 260 538
             C 266 538, 272 528, 274 516 Z"
          fill="#3d3a33"
          opacity="0.92"
        />

        {/* Slate panel — a "structured" harness in the bottom-right.
            A rotated rounded rectangle with an inner frame and a
            sparse network of nodes, in muted slate blue. Replaces
            the prior ink blob with a geometric alternative that
            echoes the cool palette of the surrounding dots. */}
        <g transform="rotate(-7 1005 555)">
          <rect
            x="885"
            y="450"
            width="240"
            height="210"
            rx="18"
            fill="#89a0b8"
            opacity="0.92"
          />
          <rect
            x="902"
            y="467"
            width="206"
            height="176"
            rx="12"
            fill="none"
            stroke="#ebe2ca"
            strokeWidth="1.4"
            opacity="0.42"
          />
          {/* Small node cluster inside the panel */}
          <g fill="#0f1117" opacity="0.38">
            <circle cx="935" cy="500" r="3" />
            <circle cx="995" cy="515" r="3.5" />
            <circle cx="1068" cy="498" r="3" />
            <circle cx="955" cy="565" r="3.5" />
            <circle cx="1030" cy="585" r="3" />
            <circle cx="1080" cy="570" r="3.5" />
            <circle cx="985" cy="620" r="3" />
            <circle cx="1050" cy="615" r="3" />
          </g>
          <g stroke="#0f1117" strokeWidth="1" fill="none" opacity="0.22">
            <line x1="935" y1="500" x2="995" y2="515" />
            <line x1="995" y1="515" x2="1068" y2="498" />
            <line x1="995" y1="515" x2="955" y2="565" />
            <line x1="995" y1="515" x2="1030" y2="585" />
            <line x1="1030" y1="585" x2="1080" y2="570" />
            <line x1="955" y1="565" x2="985" y2="620" />
            <line x1="1030" y1="585" x2="1050" y2="615" />
            <line x1="985" y1="620" x2="1050" y2="615" />
          </g>
        </g>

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

        {/* ── BRAIN — the cortex at the centre ─────────────────── */}
        <g transform="translate(600 360) scale(1.18)">
          {/* Main cerebrum silhouette */}
          <path
            d="M 0 -82
               C 16 -92, 38 -90, 48 -74
               C 70 -82, 90 -62, 82 -44
               C 98 -36, 100 -14, 86 -2
               C 100 12, 96 36, 78 44
               C 86 62, 64 76, 44 64
               C 36 80, 8 80, 0 68
               C -8 80, -36 80, -44 64
               C -64 76, -86 62, -78 44
               C -96 36, -100 12, -86 -2
               C -100 -14, -98 -36, -82 -44
               C -90 -62, -70 -82, -48 -74
               C -38 -90, -16 -92, 0 -82 Z"
            fill="#ef4444"
            stroke="#a52a2a"
            strokeWidth="1.8"
            strokeLinejoin="round"
          />

          {/* Longitudinal fissure */}
          <path
            d="M 0 -82
               C -4 -52, 3 -24, -2 4
               C 3 28, -3 52, 0 68"
            stroke="#a52a2a"
            strokeWidth="1.4"
            fill="none"
            strokeLinecap="round"
            opacity="0.75"
          />

          {/* Left hemisphere gyri */}
          <path
            d="M -66 -38 C -52 -30, -70 -18, -56 -10"
            stroke="#a52a2a"
            strokeWidth="1.2"
            fill="none"
            strokeLinecap="round"
            opacity="0.6"
          />
          <path
            d="M -42 -56 C -26 -44, -48 -30, -32 -22"
            stroke="#a52a2a"
            strokeWidth="1.2"
            fill="none"
            strokeLinecap="round"
            opacity="0.6"
          />
          <path
            d="M -58 16 C -42 24, -64 34, -48 44"
            stroke="#a52a2a"
            strokeWidth="1.2"
            fill="none"
            strokeLinecap="round"
            opacity="0.6"
          />
          <path
            d="M -30 38 C -18 44, -34 54, -22 60"
            stroke="#a52a2a"
            strokeWidth="1.2"
            fill="none"
            strokeLinecap="round"
            opacity="0.55"
          />

          {/* Right hemisphere gyri */}
          <path
            d="M 66 -38 C 52 -30, 70 -18, 56 -10"
            stroke="#a52a2a"
            strokeWidth="1.2"
            fill="none"
            strokeLinecap="round"
            opacity="0.6"
          />
          <path
            d="M 42 -56 C 26 -44, 48 -30, 32 -22"
            stroke="#a52a2a"
            strokeWidth="1.2"
            fill="none"
            strokeLinecap="round"
            opacity="0.6"
          />
          <path
            d="M 58 16 C 42 24, 64 34, 48 44"
            stroke="#a52a2a"
            strokeWidth="1.2"
            fill="none"
            strokeLinecap="round"
            opacity="0.6"
          />
          <path
            d="M 30 38 C 18 44, 34 54, 22 60"
            stroke="#a52a2a"
            strokeWidth="1.2"
            fill="none"
            strokeLinecap="round"
            opacity="0.55"
          />
        </g>

        {/* ── PENCIL — drawing tool tilted with tip pointing down ─ */}
        <g transform="translate(300 85) rotate(45 574 115)">
          {/* Eraser */}
          <rect
            x="470"
            y="108"
            width="20"
            height="14"
            rx="3"
            fill="#c89aa6"
            stroke="#0f1117"
            strokeWidth="1.2"
          />
          {/* Ferrule band */}
          <rect
            x="490"
            y="107"
            width="9"
            height="16"
            fill="#0f1117"
            opacity="0.78"
          />
          {/* Wood body */}
          <rect
            x="499"
            y="108"
            width="148"
            height="14"
            fill="#d4a886"
            stroke="#0f1117"
            strokeWidth="1.2"
          />
          {/* Subtle centerline for hexagonal barrel suggestion */}
          <line
            x1="499"
            y1="114.2"
            x2="647"
            y2="114.2"
            stroke="#0f1117"
            strokeWidth="0.8"
            opacity="0.22"
          />
          {/* Sharpened wood tip */}
          <polygon
            points="647,108 647,122 678,115"
            fill="#ebe2ca"
            stroke="#0f1117"
            strokeWidth="1.2"
            strokeLinejoin="round"
          />
          {/* Graphite point */}
          <polygon
            points="668,113 668,117 678,115"
            fill="#0f1117"
          />
        </g>

        {/* ── VIGNETTE — final pass over everything ───────────── */}
        <rect width="1200" height="720" fill="url(#qh-hero-vignette)" />
      </svg>
    </div>
  );
}
