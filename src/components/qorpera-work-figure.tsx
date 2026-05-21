type QorperaWorkFigureProps = {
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

export function QorperaWorkFigure({
  className,
  color = "#111111",
  eyeColor = "#ffffff",
  height = 132,
  sideSpread = 0.75,
  tileSize = 24.5,
  title = "Qorpera Desktop",
  width = 132,
}: QorperaWorkFigureProps) {
  const size = Math.max(width, height);
  const center = size / 2;
  const tile = tileSize;
  const handOffset = tile * (1.18 + sideSpread * 0.18);

  return (
    <svg
      aria-label={title}
      className={classNames("qorpera-work-figure", className)}
      height={height}
      role="img"
      viewBox={`0 0 ${size} ${size}`}
      width={width}
    >
      <g className="qorpera-work-tile qorpera-work-head" transform={`translate(${center - tile / 2} ${center - tile * 1.32})`}>
        <g className="qorpera-work-tile-inner">
          <rect className="qorpera-work-tile-shape" width={tile} height={tile} rx={tile * 0.24} fill={color} />
          <g className="qorpera-work-eyes" transform={`translate(${tile / 2} ${tile / 2})`}>
            <rect className="qorpera-work-eye" x={-6.15} y={-3.5} width={3.9} height={3.9} rx={0.85} fill={eyeColor} />
            <rect className="qorpera-work-eye" x={2.25} y={-3.5} width={3.9} height={3.9} rx={0.85} fill={eyeColor} />
          </g>
        </g>
      </g>
      <g className="qorpera-work-tile qorpera-work-body" transform={`translate(${center - tile / 2} ${center - tile * 0.08})`}>
        <g className="qorpera-work-tile-inner">
          <rect className="qorpera-work-tile-shape" width={tile} height={tile * 1.18} rx={tile * 0.24} fill={color} />
        </g>
      </g>
      <g className="qorpera-work-tile qorpera-work-hand-left" transform={`translate(${center - handOffset - tile / 2} ${center - tile * 0.08}) rotate(-8 ${tile / 2} ${tile / 2})`}>
        <g className="qorpera-work-tile-inner">
          <rect className="qorpera-work-tile-shape" width={tile} height={tile} rx={tile * 0.24} fill={color} />
        </g>
      </g>
      <g className="qorpera-work-tile qorpera-work-hand-right" transform={`translate(${center + handOffset - tile / 2} ${center - tile * 0.08}) rotate(8 ${tile / 2} ${tile / 2})`}>
        <g className="qorpera-work-tile-inner">
          <rect className="qorpera-work-tile-shape" width={tile} height={tile} rx={tile * 0.24} fill={color} />
        </g>
      </g>
      <g className="qorpera-work-tile qorpera-work-foot-left" transform={`translate(${center - tile * 1.05} ${center + tile * 1.22})`}>
        <g className="qorpera-work-tile-inner">
          <rect className="qorpera-work-tile-shape" width={tile * 0.82} height={tile * 0.82} rx={tile * 0.2} fill={color} />
        </g>
      </g>
      <g className="qorpera-work-tile qorpera-work-foot-right" transform={`translate(${center + tile * 0.23} ${center + tile * 1.22})`}>
        <g className="qorpera-work-tile-inner">
          <rect className="qorpera-work-tile-shape" width={tile * 0.82} height={tile * 0.82} rx={tile * 0.2} fill={color} />
        </g>
      </g>
    </svg>
  );
}
