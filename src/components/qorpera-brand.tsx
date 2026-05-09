export const QORPERA_MARK_TILES = [
  [56, 26],
  [29, 58],
  [85, 46],
  [56, 70],
  [31, 94],
  [84, 94]
] as const;

export const QORPERA_POSES = {
  static: QORPERA_MARK_TILES,
  thinking: [
    [56, 23],
    [30, 62],
    [80, 42],
    [56, 70],
    [31, 94],
    [84, 94]
  ],
  move: [
    [58, 24],
    [25, 57],
    [91, 50],
    [58, 69],
    [24, 99],
    [92, 90]
  ],
  dancing: [
    [56, 20],
    [27, 45],
    [91, 38],
    [56, 68],
    [36, 104],
    [92, 88]
  ],
  done: [
    [56, 20],
    [28, 40],
    [91, 38],
    [56, 66],
    [34, 98],
    [86, 98]
  ]
} as const;

export type QorperaBrandAnimation = keyof typeof QORPERA_POSES;

const TILE_CLASSES = ["head", "hand-left", "hand-right", "body", "foot-left", "foot-right"] as const;

const QORPERA_BRAND_CSS = `
  .qorpera-tile {
    transform-box: fill-box;
    transform-origin: center;
  }

  .qorpera-brand--move .qorpera-motion {
    animation: qorpera-move 1300ms ease-in-out infinite;
  }

  .qorpera-brand--thinking .head {
    animation: qorpera-think-head 1500ms ease-in-out infinite;
  }

  .qorpera-brand--thinking .hand-right {
    animation: qorpera-think-hand 1500ms ease-in-out infinite;
  }

  .qorpera-brand--dancing .qorpera-tile {
    animation: qorpera-dance 950ms ease-in-out infinite;
  }

  .qorpera-brand--dancing .qorpera-tile:nth-child(1) { animation-delay: 0ms; }
  .qorpera-brand--dancing .qorpera-tile:nth-child(2) { animation-delay: 75ms; }
  .qorpera-brand--dancing .qorpera-tile:nth-child(3) { animation-delay: 150ms; }
  .qorpera-brand--dancing .qorpera-tile:nth-child(4) { animation-delay: 225ms; }
  .qorpera-brand--dancing .qorpera-tile:nth-child(5) { animation-delay: 300ms; }
  .qorpera-brand--dancing .qorpera-tile:nth-child(6) { animation-delay: 375ms; }

  .qorpera-brand--done .qorpera-motion {
    animation: qorpera-done-hop 950ms ease-out infinite;
  }

  .qorpera-brand--done .hand-left,
  .qorpera-brand--done .hand-right {
    animation: qorpera-done-hands 950ms ease-out infinite;
  }

  @keyframes qorpera-move {
    0%, 100% { transform: translateX(0); }
    50% { transform: translateX(8px); }
  }

  @keyframes qorpera-think-head {
    0%, 100% { transform: rotate(-4deg) translateY(0); }
    50% { transform: rotate(5deg) translateY(-2px); }
  }

  @keyframes qorpera-think-hand {
    0%, 100% { transform: translate(0, 0); }
    50% { transform: translate(-6px, -5px); }
  }

  @keyframes qorpera-dance {
    0%, 100% { transform: translate(0, 0); }
    50% { transform: translate(0, -8px) rotate(8deg); }
  }

  @keyframes qorpera-done-hop {
    0%, 100% { transform: translateY(0); }
    35% { transform: translateY(-10px); }
    70% { transform: translateY(0); }
  }

  @keyframes qorpera-done-hands {
    0%, 100% { transform: translateY(0); }
    35%, 60% { transform: translateY(-12px); }
  }

  @media (prefers-reduced-motion: reduce) {
    .qorpera-motion,
    .qorpera-tile {
      animation: none !important;
    }
  }
`;

type BrandSvgProps = {
  animation?: QorperaBrandAnimation;
  className?: string;
  color?: string;
  height?: number | string;
  title?: string;
  width?: number | string;
};

type LogoProps = BrandSvgProps & {
  product?: string;
  wordmark?: string;
};

function QorperaBrandStyles() {
  return <style>{QORPERA_BRAND_CSS}</style>;
}

function classNames(...values: Array<string | false | null | undefined>) {
  return values.filter(Boolean).join(" ");
}

function renderTiles(animation: QorperaBrandAnimation) {
  return QORPERA_POSES[animation].map(([x, y], index) => (
    <rect
      className={classNames("qorpera-tile", TILE_CLASSES[index])}
      height={18}
      key={index}
      rx={3}
      width={18}
      x={x}
      y={y}
    />
  ));
}

function BrandMarkGroup({
  animation,
  transform
}: {
  animation: QorperaBrandAnimation;
  transform: string;
}) {
  return (
    <g transform={transform}>
      <g className="qorpera-motion" fill="currentColor">
        {renderTiles(animation)}
      </g>
    </g>
  );
}

export function QorperaBrandMark({
  animation = "static",
  className,
  color,
  height = 48,
  title = "Qorpera",
  width = 48
}: BrandSvgProps) {
  return (
    <svg
      aria-label={title}
      className={classNames("qorpera-brand-svg", `qorpera-brand--${animation}`, className)}
      fill="none"
      height={height}
      role="img"
      style={color ? { color } : undefined}
      viewBox="0 0 150 150"
      width={width}
      xmlns="http://www.w3.org/2000/svg"
    >
      <QorperaBrandStyles />
      <BrandMarkGroup animation={animation} transform="translate(9 6)" />
    </svg>
  );
}

export function QorperaBrandMascot({
  animation = "static",
  className,
  color,
  height = 150,
  title = "Qorpera mascot",
  width = 180
}: BrandSvgProps) {
  return (
    <svg
      aria-label={title}
      className={classNames("qorpera-brand-svg", `qorpera-brand--${animation}`, className)}
      fill="none"
      height={height}
      role="img"
      style={color ? { color } : undefined}
      viewBox="0 0 180 150"
      width={width}
      xmlns="http://www.w3.org/2000/svg"
    >
      <QorperaBrandStyles />
      <BrandMarkGroup animation={animation} transform="translate(34 12) scale(0.88)" />
    </svg>
  );
}

export function QorperaBrandLogo({
  animation = "static",
  className,
  color,
  height = 42,
  product,
  title,
  width,
  wordmark = "Qorpera"
}: LogoProps) {
  const productLabel = product?.trim();
  const viewWidth = productLabel ? 500 : 350;
  const logoTitle = title ?? (productLabel ? `${wordmark} ${productLabel}` : wordmark);

  return (
    <svg
      aria-label={logoTitle}
      className={classNames("qorpera-brand-svg", `qorpera-brand--${animation}`, className)}
      fill="none"
      height={height}
      role="img"
      style={color ? { color } : undefined}
      viewBox={`0 20 ${viewWidth} 105`}
      width={width ?? (productLabel ? 200 : 140)}
      xmlns="http://www.w3.org/2000/svg"
    >
      <QorperaBrandStyles />
      <BrandMarkGroup animation={animation} transform="translate(41 18) scale(0.76)" />
      <text
        fill="currentColor"
        fontFamily="Archivo, Inter, ui-sans-serif, system-ui, sans-serif"
        fontSize={45}
        fontWeight={680}
        x={148}
        y={87}
      >
        {wordmark}
      </text>
      {productLabel ? (
        <>
          <path d="M353 48v44" stroke="currentColor" strokeOpacity={0.28} strokeWidth={2} />
          <text
            fill="currentColor"
            fontFamily="Archivo, Inter, ui-sans-serif, system-ui, sans-serif"
            fontSize={34}
            fontWeight={650}
            x={379}
            y={87}
          >
            {productLabel}
          </text>
        </>
      ) : null}
    </svg>
  );
}
