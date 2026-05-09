/* Cartoon SVG thumbnails per department for the Use Cases page.
   Same ink-on-warm-cream style with a single red accent. */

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

/* Sales — rising bar chart with an upward arrow */
export function ThumbSales() {
  return (
    <Frame>
      {[
        { x: 95, h: 40 },
        { x: 145, h: 65 },
        { x: 195, h: 55 },
        { x: 245, h: 90 },
        { x: 295, h: 120 },
      ].map((b, i) => (
        <rect
          key={i}
          x={b.x}
          y={170 - b.h}
          width="28"
          height={b.h}
          fill={i === 4 ? RED : "white"}
          stroke={INK}
          strokeWidth="2.5"
        />
      ))}
      <line x1="75" y1="175" x2="345" y2="175" stroke={INK} strokeWidth="2.5" strokeLinecap="round" />
      <path d="M90 120 L 200 80 L 310 45" fill="none" stroke={INK} strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M310 45 L 300 50 M310 45 L 305 55" stroke={INK} strokeWidth="2.5" strokeLinecap="round" />
    </Frame>
  );
}

/* Marketing — megaphone with a red pulse */
export function ThumbMarketing() {
  return (
    <Frame>
      <path d="M100 90 L 230 60 L 230 165 L 100 135 Z" fill="white" stroke={INK} strokeWidth="2.5" strokeLinejoin="round" />
      <rect x="230" y="85" width="30" height="55" fill={INK} />
      <path d="M265 95 q 20 15 0 35" fill="none" stroke={RED} strokeWidth="2.5" strokeLinecap="round" />
      <path d="M280 80 q 35 30 0 60" fill="none" stroke={RED} strokeWidth="2.5" strokeLinecap="round" />
      <path d="M295 65 q 50 45 0 90" fill="none" stroke={RED} strokeWidth="2.5" strokeLinecap="round" opacity="0.5" />
      <rect x="85" y="105" width="18" height="15" fill={INK} />
    </Frame>
  );
}

/* Finance — coin with percent sign */
export function ThumbFinance() {
  return (
    <Frame>
      <ellipse cx="200" cy="112" rx="70" ry="62" fill="white" stroke={INK} strokeWidth="2.5" />
      <ellipse cx="200" cy="112" rx="55" ry="48" fill="none" stroke={INK} strokeWidth="1.5" strokeDasharray="3 4" />
      <circle cx="180" cy="95" r="9" fill="none" stroke={RED} strokeWidth="3" />
      <circle cx="218" cy="128" r="9" fill="none" stroke={RED} strokeWidth="3" />
      <line x1="175" y1="135" x2="225" y2="88" stroke={RED} strokeWidth="3" strokeLinecap="round" />
    </Frame>
  );
}

/* Operations — loop of arrows */
export function ThumbOps() {
  return (
    <Frame>
      <path d="M135 112 a 65 55 0 1 1 130 0" fill="none" stroke={INK} strokeWidth="2.5" strokeLinecap="round" />
      <path d="M135 112 a 65 55 0 1 0 130 0" fill="none" stroke={INK} strokeWidth="2.5" strokeLinecap="round" />
      <path d="M265 112 l -10 -8 l 0 16 Z" fill={RED} />
      <path d="M135 112 l 10 -8 l 0 16 Z" fill={INK} />
      <circle cx="200" cy="112" r="10" fill={RED} />
    </Frame>
  );
}

/* HR — two figures */
export function ThumbHR() {
  const person = (x: number, accent = false) => (
    <g>
      <circle cx={x} cy="85" r="18" fill={accent ? RED : "white"} stroke={INK} strokeWidth="2.5" />
      <path
        d={`M ${x - 30} 180 q 0 -55 30 -55 q 30 0 30 55 Z`}
        fill={accent ? RED : "white"}
        stroke={INK}
        strokeWidth="2.5"
        strokeLinejoin="round"
      />
    </g>
  );
  return (
    <Frame>
      {person(155)}
      {person(250, true)}
    </Frame>
  );
}

/* IT — monitor with code lines */
export function ThumbIT() {
  return (
    <Frame>
      <rect x="90" y="55" width="220" height="125" rx="8" fill="white" stroke={INK} strokeWidth="2.5" />
      <line x1="90" y1="78" x2="310" y2="78" stroke={INK} strokeWidth="1.8" />
      <circle cx="104" cy="67" r="3" fill={RED} />
      <circle cx="116" cy="67" r="3" fill={INK} opacity="0.35" />
      <circle cx="128" cy="67" r="3" fill={INK} opacity="0.35" />
      <line x1="108" y1="100" x2="180" y2="100" stroke={INK} strokeWidth="2" />
      <line x1="108" y1="120" x2="230" y2="120" stroke={INK} strokeWidth="2" />
      <line x1="128" y1="140" x2="210" y2="140" stroke={RED} strokeWidth="2" />
      <line x1="108" y1="160" x2="170" y2="160" stroke={INK} strokeWidth="2" />
      <rect x="180" y="185" width="40" height="5" rx="2" fill={INK} />
    </Frame>
  );
}

/* Support — headset */
export function ThumbSupport() {
  return (
    <Frame>
      <path d="M125 115 a 75 75 0 0 1 150 0" fill="none" stroke={INK} strokeWidth="3" strokeLinecap="round" />
      <rect x="112" y="110" width="28" height="45" rx="8" fill="white" stroke={INK} strokeWidth="2.5" />
      <rect x="260" y="110" width="28" height="45" rx="8" fill="white" stroke={INK} strokeWidth="2.5" />
      <path d="M140 155 q 0 20 20 20 l 20 0" fill="none" stroke={INK} strokeWidth="2.5" strokeLinecap="round" />
      <circle cx="190" cy="175" r="8" fill={RED} />
    </Frame>
  );
}

/* Legal — scales */
export function ThumbLegal() {
  return (
    <Frame>
      <line x1="200" y1="55" x2="200" y2="175" stroke={INK} strokeWidth="3" strokeLinecap="round" />
      <line x1="130" y1="70" x2="270" y2="70" stroke={INK} strokeWidth="3" strokeLinecap="round" />
      <line x1="130" y1="70" x2="115" y2="115" stroke={INK} strokeWidth="1.8" />
      <line x1="130" y1="70" x2="145" y2="115" stroke={INK} strokeWidth="1.8" />
      <line x1="270" y1="70" x2="255" y2="115" stroke={INK} strokeWidth="1.8" />
      <line x1="270" y1="70" x2="285" y2="115" stroke={INK} strokeWidth="1.8" />
      <path d="M105 115 q 25 28 50 0 Z" fill="white" stroke={INK} strokeWidth="2.5" strokeLinejoin="round" />
      <path d="M245 115 q 25 28 50 0 Z" fill={RED} stroke={INK} strokeWidth="2.5" strokeLinejoin="round" />
      <rect x="165" y="175" width="70" height="10" rx="2" fill={INK} />
      <circle cx="200" cy="55" r="6" fill={INK} />
    </Frame>
  );
}

export const DEPT_THUMBS: Record<string, React.ComponentType> = {
  salg: ThumbSales,
  marketing: ThumbMarketing,
  økonomi: ThumbFinance,
  drift: ThumbOps,
  hr: ThumbHR,
  it: ThumbIT,
  support: ThumbSupport,
  jura: ThumbLegal,
};
