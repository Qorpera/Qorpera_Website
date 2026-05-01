import { ImageResponse } from "next/og";
import { QORPERA_MARK_TILES } from "@/components/qorpera-brand";

export const size = { width: 180, height: 180 };
export const contentType = "image/png";

export default function AppleIcon() {
  return new ImageResponse(
    (
      <div style={{ width: 180, height: 180, display: "flex" }}>
        <svg viewBox="0 0 180 180" width="180" height="180" xmlns="http://www.w3.org/2000/svg">
          <rect width="180" height="180" rx="38" fill="#171512" />
          <g fill="#f4f1ec" transform="translate(14 11) scale(1.15)">
            {QORPERA_MARK_TILES.map(([x, y], index) => (
              <rect key={index} x={x} y={y} width="18" height="18" rx="3" />
            ))}
          </g>
        </svg>
      </div>
    ),
    { ...size },
  );
}
