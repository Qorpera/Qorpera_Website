import { ATLAS_HEIGHT, ATLAS_WIDTH } from "./config";

export type Rect = {
  x: number;
  y: number;
  width: number;
  height: number;
};

export type CameraTransform = {
  x: number;
  y: number;
  scale: number;
};

export const qorperaWindowRect: Rect = {
  x: 286,
  y: 228,
  width: 900,
  height: 538,
};

export const qorperaAppRect: Rect = {
  x: qorperaWindowRect.x,
  y: qorperaWindowRect.y + 32,
  width: qorperaWindowRect.width,
  height: qorperaWindowRect.width * (9 / 16),
};

export const chatBoxRect: Rect = {
  x: qorperaAppRect.x + 216,
  y: qorperaAppRect.y + 260,
  width: 468,
  height: 72,
};

export function cameraForRect(rect: Rect, padding = 0): CameraTransform {
  const paddedWidth = rect.width + padding * 2;
  const paddedHeight = rect.height + padding * 2;
  const scale = Math.max(ATLAS_WIDTH / paddedWidth, ATLAS_HEIGHT / paddedHeight);
  const x = (ATLAS_WIDTH - rect.width * scale) / 2 - (rect.x - padding) * scale;
  const y = (ATLAS_HEIGHT - rect.height * scale) / 2 - (rect.y - padding) * scale;

  return { x, y, scale };
}

export function cameraCss(transform: CameraTransform): string {
  return `translate3d(${transform.x}px, ${transform.y}px, 0) scale(${transform.scale})`;
}

export function mixCamera(from: CameraTransform, to: CameraTransform, progress: number): CameraTransform {
  return {
    x: from.x + (to.x - from.x) * progress,
    y: from.y + (to.y - from.y) * progress,
    scale: from.scale + (to.scale - from.scale) * progress,
  };
}

