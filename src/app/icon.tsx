import { ImageResponse } from "next/og";

export const size = { width: 96, height: 96 };
export const contentType = "image/png";

const tiles = [
  [40, 16],
  [22, 36],
  [57, 28],
  [40, 44],
  [24, 64],
  [57, 64],
] as const;

export default function Icon() {
  return new ImageResponse(
    (
      <div style={{ width: 96, height: 96, display: "flex" }}>
        <svg viewBox="0 0 96 96" width="96" height="96" xmlns="http://www.w3.org/2000/svg">
          <rect width="96" height="96" rx="20" fill="#171512" />
          <g fill="#f4f1ec">
            {tiles.map(([x, y], index) => (
              <rect key={index} x={x} y={y} width="16" height="16" rx="3" />
            ))}
          </g>
        </svg>
      </div>
    ),
    { ...size },
  );
}
