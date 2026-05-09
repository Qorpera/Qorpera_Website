export const ATLAS_COMPOSITION_ID = "AtlasShowcase";

export const ATLAS_WIDTH = 1920;
export const ATLAS_HEIGHT = 1080;
export const ATLAS_FPS = 30;
export const ATLAS_AUTHORED_DURATION_SECONDS = 50;
export const ATLAS_DURATION_FRAMES = 1429;
export const ATLAS_DURATION_SECONDS = ATLAS_DURATION_FRAMES / ATLAS_FPS;
export const ATLAS_AUTHORED_DURATION_FRAMES = ATLAS_AUTHORED_DURATION_SECONDS * ATLAS_FPS;
export const ATLAS_MOTION_SPEED = 1;
export const ATLAS_TIMELINE_CUTS = [{ start: 70, end: 80 }] as const;

export function atlasMotionFrame(playbackFrame: number) {
  let frame = playbackFrame * ATLAS_MOTION_SPEED;

  for (const cut of ATLAS_TIMELINE_CUTS) {
    if (frame >= cut.start) {
      frame += cut.end - cut.start;
    }
  }

  return Math.min(frame, ATLAS_AUTHORED_DURATION_FRAMES - 1);
}

function playbackFrame(authoredFrame: number) {
  let frame = authoredFrame;

  for (const cut of ATLAS_TIMELINE_CUTS) {
    if (authoredFrame >= cut.end) {
      frame -= cut.end - cut.start;
    } else if (authoredFrame >= cut.start) {
      frame = cut.start;
    }
  }

  return Math.round(frame / ATLAS_MOTION_SPEED);
}

export const ATLAS_BEATS = [
  { id: "mode", label: "Open Atlas workspace", start: 0, end: playbackFrame(126) },
  { id: "prompt", label: "Ask from context", start: playbackFrame(126), end: playbackFrame(256) },
  { id: "process", label: "Run status checks", start: playbackFrame(256), end: playbackFrame(420) },
  { id: "workspace", label: "Reveal generated workspace", start: playbackFrame(420), end: playbackFrame(515) },
  { id: "chat", label: "Show generated customer sheet", start: playbackFrame(515), end: playbackFrame(690) },
  { id: "map", label: "Open sales strategy brief", start: playbackFrame(690), end: playbackFrame(850) },
  { id: "sources", label: "Modify the brief from chat", start: playbackFrame(850), end: playbackFrame(930) },
  { id: "package", label: "Review proposed changelog", start: playbackFrame(930), end: playbackFrame(1040) },
  { id: "review", label: "Apply the accepted change", start: playbackFrame(1040), end: ATLAS_DURATION_FRAMES },
] as const;

export type AtlasBeatId = (typeof ATLAS_BEATS)[number]["id"];
