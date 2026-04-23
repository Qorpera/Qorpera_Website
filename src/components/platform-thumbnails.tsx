/* Cartoon SVG thumbnails for the Platform page cards.
   Ink linework on cream surface with a single red accent per illustration. */

const INK = "var(--ink)";
const RED = "#d25845";
const WARM = "var(--surface-warm)";

function Frame({ children }: { children: React.ReactNode }) {
  return (
    <svg
      viewBox="0 0 400 225"
      className="h-full w-full"
      preserveAspectRatio="xMidYMid slice"
      role="img"
    >
      <rect width="400" height="225" fill={WARM} />
      {children}
    </svg>
  );
}

/* 01 — Setup: a plug clicking into a socket. */
export function ThumbSetup() {
  return (
    <Frame>
      {/* socket (right) */}
      <rect x="230" y="85" width="110" height="55" rx="8" fill="none" stroke={INK} strokeWidth="2.5" />
      <circle cx="260" cy="105" r="4" fill={INK} />
      <circle cx="260" cy="120" r="4" fill={INK} />
      <circle cx="275" cy="112" r="4" fill={INK} />
      {/* plug (left) */}
      <rect x="110" y="95" width="80" height="35" rx="6" fill={RED} />
      <rect x="185" y="100" width="30" height="8" fill={INK} />
      <rect x="185" y="117" width="30" height="8" fill={INK} />
      {/* cable */}
      <path d="M60 112 C 80 112, 90 112, 110 112" fill="none" stroke={INK} strokeWidth="2.5" strokeLinecap="round" />
      {/* spark */}
      <path d="M212 80 l6 -10 M220 82 l10 -4 M218 90 l10 2" stroke={RED} strokeWidth="2" strokeLinecap="round" />
    </Frame>
  );
}

/* 02 — Org Wiki: open book with a red bookmark. */
export function ThumbWiki() {
  return (
    <Frame>
      {/* pages */}
      <path d="M90 70 L200 62 L200 170 L90 178 Z" fill="white" stroke={INK} strokeWidth="2.5" strokeLinejoin="round" />
      <path d="M310 70 L200 62 L200 170 L310 178 Z" fill="white" stroke={INK} strokeWidth="2.5" strokeLinejoin="round" />
      <line x1="200" y1="62" x2="200" y2="170" stroke={INK} strokeWidth="2.5" />
      {/* text lines */}
      <line x1="110" y1="90" x2="185" y2="86" stroke={INK} strokeWidth="1.5" />
      <line x1="110" y1="105" x2="185" y2="101" stroke={INK} strokeWidth="1.5" />
      <line x1="110" y1="120" x2="170" y2="117" stroke={INK} strokeWidth="1.5" />
      <line x1="215" y1="86" x2="290" y2="90" stroke={INK} strokeWidth="1.5" />
      <line x1="215" y1="101" x2="290" y2="105" stroke={INK} strokeWidth="1.5" />
      <line x1="215" y1="117" x2="275" y2="120" stroke={INK} strokeWidth="1.5" />
      {/* bookmark */}
      <path d="M250 62 L250 110 L262 100 L274 110 L274 64 Z" fill={RED} stroke={INK} strokeWidth="2" strokeLinejoin="round" />
    </Frame>
  );
}

/* 03 — My Work: a stack of cards with a checkmark on the top one. */
export function ThumbMyWork() {
  return (
    <Frame>
      {/* stack */}
      <rect x="118" y="96" width="200" height="34" rx="6" fill="white" stroke={INK} strokeWidth="2" />
      <rect x="108" y="76" width="200" height="34" rx="6" fill="white" stroke={INK} strokeWidth="2" />
      <rect x="98" y="56" width="200" height="34" rx="6" fill="white" stroke={INK} strokeWidth="2.5" />
      {/* lines on top card */}
      <line x1="118" y1="70" x2="240" y2="70" stroke={INK} strokeWidth="1.8" />
      <line x1="118" y1="80" x2="200" y2="80" stroke={INK} strokeWidth="1.2" />
      {/* check circle */}
      <circle cx="280" cy="73" r="11" fill={RED} />
      <path d="M274 73 l4 4 l8 -8" fill="none" stroke="white" strokeWidth="2.3" strokeLinecap="round" strokeLinejoin="round" />
      {/* ground */}
      <line x1="60" y1="165" x2="340" y2="165" stroke={INK} strokeWidth="1.2" />
    </Frame>
  );
}

/* 04 — Ideas: speech bubble with a spark. */
export function ThumbIdeas() {
  return (
    <Frame>
      <path d="M90 70 Q90 55 105 55 L280 55 Q295 55 295 70 L295 130 Q295 145 280 145 L170 145 L140 170 L145 145 L105 145 Q90 145 90 130 Z"
        fill="white" stroke={INK} strokeWidth="2.5" strokeLinejoin="round" />
      {/* dots */}
      <circle cx="155" cy="100" r="5" fill={INK} />
      <circle cx="185" cy="100" r="5" fill={INK} />
      <circle cx="215" cy="100" r="5" fill={INK} />
      {/* spark */}
      <path d="M250 75 l0 -14 M243 68 l-10 -5 M257 68 l10 -5 M250 82 l-8 7 M250 82 l8 7"
        stroke={RED} strokeWidth="2.5" strokeLinecap="round" />
    </Frame>
  );
}

/* 05 — Projects: a path with milestones, last flag red. */
export function ThumbProjects() {
  return (
    <Frame>
      <path d="M60 160 Q120 80 200 130 T 340 70"
        fill="none" stroke={INK} strokeWidth="2.5" strokeDasharray="4 6" strokeLinecap="round" />
      {/* milestones */}
      <circle cx="90" cy="140" r="6" fill={INK} />
      <circle cx="155" cy="108" r="6" fill={INK} />
      <circle cx="240" cy="115" r="6" fill={INK} />
      {/* flag */}
      <line x1="335" y1="70" x2="335" y2="115" stroke={INK} strokeWidth="2.5" strokeLinecap="round" />
      <path d="M335 72 L365 80 L335 92 Z" fill={RED} stroke={INK} strokeWidth="2" strokeLinejoin="round" />
    </Frame>
  );
}

/* 06 — System Jobs: a cog with a circular arrow and a red dot tick. */
export function ThumbJobs() {
  const teeth = Array.from({ length: 8 }).map((_, i) => {
    const a = (i * Math.PI * 2) / 8;
    const x1 = 200 + Math.cos(a) * 52;
    const y1 = 112 + Math.sin(a) * 52;
    const x2 = 200 + Math.cos(a) * 66;
    const y2 = 112 + Math.sin(a) * 66;
    return (
      <line
        key={i}
        x1={x1}
        y1={y1}
        x2={x2}
        y2={y2}
        stroke={INK}
        strokeWidth="8"
        strokeLinecap="round"
      />
    );
  });
  return (
    <Frame>
      {teeth}
      <circle cx="200" cy="112" r="46" fill="white" stroke={INK} strokeWidth="2.5" />
      <circle cx="200" cy="112" r="16" fill={INK} />
      {/* rotating arrow */}
      <path
        d="M260 65 a 60 60 0 0 1 20 32"
        fill="none"
        stroke={RED}
        strokeWidth="2.5"
        strokeLinecap="round"
      />
      <path d="M278 90 l6 10 l-12 2" fill={RED} stroke={RED} strokeWidth="1" strokeLinejoin="round" />
    </Frame>
  );
}

/* 07 — Connections: a small node graph. */
export function ThumbConnections() {
  return (
    <Frame>
      {/* edges */}
      <line x1="120" y1="70" x2="200" y2="112" stroke={INK} strokeWidth="2" />
      <line x1="120" y1="160" x2="200" y2="112" stroke={INK} strokeWidth="2" />
      <line x1="280" y1="70" x2="200" y2="112" stroke={INK} strokeWidth="2" />
      <line x1="280" y1="160" x2="200" y2="112" stroke={INK} strokeWidth="2" />
      <line x1="120" y1="70" x2="280" y2="70" stroke={INK} strokeWidth="1.5" strokeDasharray="3 5" />
      <line x1="120" y1="160" x2="280" y2="160" stroke={INK} strokeWidth="1.5" strokeDasharray="3 5" />
      {/* nodes */}
      <circle cx="120" cy="70" r="12" fill="white" stroke={INK} strokeWidth="2.5" />
      <circle cx="280" cy="70" r="12" fill="white" stroke={INK} strokeWidth="2.5" />
      <circle cx="120" cy="160" r="12" fill="white" stroke={INK} strokeWidth="2.5" />
      <circle cx="280" cy="160" r="12" fill="white" stroke={INK} strokeWidth="2.5" />
      {/* hub */}
      <circle cx="200" cy="112" r="16" fill={RED} stroke={INK} strokeWidth="2.5" />
    </Frame>
  );
}

export const THUMBS = [
  ThumbSetup,
  ThumbWiki,
  ThumbMyWork,
  ThumbIdeas,
  ThumbProjects,
  ThumbJobs,
  ThumbConnections,
];
