export const ATLAS_COMPOSITION_ID = "AtlasShowcase";

export const ATLAS_WIDTH = 1920;
export const ATLAS_HEIGHT = 1080;
export const ATLAS_FPS = 30;
export const ATLAS_DURATION_SECONDS = 45;
export const ATLAS_DURATION_FRAMES = ATLAS_DURATION_SECONDS * ATLAS_FPS;

export const ATLAS_BEATS = [
  { id: "mode", label: "Qorpera Atlas cue", start: 0, end: 126 },
  { id: "prompt", label: "Ask from context", start: 126, end: 248 },
  { id: "process", label: "Process outreach plan", start: 248, end: 650 },
  { id: "customers", label: "Customer list appears", start: 650, end: 850 },
  { id: "emails", label: "Personalized emails", start: 850, end: 1030 },
  { id: "execution", label: "Execution plan", start: 1030, end: 1160 },
  { id: "forecast", label: "Sign-up forecast", start: 1160, end: 1250 },
  { id: "review", label: "Review dashboard", start: 1250, end: ATLAS_DURATION_FRAMES },
] as const;

export type AtlasBeatId = (typeof ATLAS_BEATS)[number]["id"];
