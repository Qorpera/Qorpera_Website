import { AtlasMark } from "@/motion/atlas/AtlasShowcase";

type QorperaAtlasFigureProps = {
  className?: string;
  color?: string;
  eyeColor?: string;
  height?: number;
  sideSpread?: number;
  tileSize?: number;
  title?: string;
  width?: number;
};

function classNames(...values: Array<string | false | null | undefined>) {
  return values.filter(Boolean).join(" ");
}

export function QorperaAtlasFigure({
  className,
  color = "#111111",
  eyeColor = "#ffffff",
  height = 132,
  sideSpread = 2,
  tileSize = 27,
  title = "Qorpera figure",
  width = 132,
}: QorperaAtlasFigureProps) {
  return (
    <AtlasMark
      ariaHidden={false}
      ariaLabel={title}
      className={classNames("qorpera-atlas-figure", className)}
      color={color}
      eyeColor={eyeColor}
      frame={0}
      motion="static"
      sideSpreadOverride={sideSpread}
      size={Math.max(width, height)}
      tileSize={tileSize}
    />
  );
}
