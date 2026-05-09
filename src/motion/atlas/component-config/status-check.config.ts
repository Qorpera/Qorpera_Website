import type { AtlasLogoMotion } from "./logo-mark.config";

export type AtlasStatusCheckState = {
  end: number;
  id: "reading" | "mapping" | "writing";
  label: string;
  logoMotion: AtlasLogoMotion;
  start: number;
};

export const atlasStatusCheckConfig = {
  layout: {
    textOffsetX: -16,
    textOffsetY: 16,
    textWidth: 522,
  },
  states: [
    {
      end: 279,
      id: "reading",
      label: "Reading",
      logoMotion: "planning",
      start: 256,
    },
    {
      end: 310,
      id: "mapping",
      label: "Mapping",
      logoMotion: "planning",
      start: 279,
    },
    {
      end: 350,
      id: "writing",
      label: "Writing",
      logoMotion: "planning",
      start: 310,
    },
  ] satisfies AtlasStatusCheckState[],
  text: {
    fontFamily: 'ui-sans-serif, system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif',
    fontSize: 68,
    fontWeight: 700,
    letterSpacing: 1.2,
    lineHeight: 1.16,
  },
} as const;
