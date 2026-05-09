import { ImageResponse } from "next/og";

export const size = { width: 180, height: 180 };
export const contentType = "image/png";

const appleIconTiles = [
  [51, 17],
  [20, 52],
  [84, 37],
  [51, 66],
  [23, 96],
  [83, 96],
] as const;

export default function AppleIcon() {
  return new ImageResponse(
    (
      <div style={{ width: 180, height: 180, display: "flex" }}>
        <svg viewBox="0 0 180 180" width="180" height="180" xmlns="http://www.w3.org/2000/svg">
          <rect width="180" height="180" rx="38" fill="#171512" />
          <g fill="#f4f1ec" transform="translate(14 11) scale(1.15)">
            {appleIconTiles.map(([x, y], index) => (
              <rect key={index} x={x} y={y} width="28" height="28" rx="4.5" />
            ))}
          </g>
        </svg>
      </div>
    ),
    { ...size },
  );
}
