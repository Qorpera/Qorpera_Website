export type AtlasLogoMotion = "static" | "wave" | "thinking" | "moving" | "planning" | "celebrate";

export type AtlasLogoMarkVariantConfig = {
  markSize: number;
  planningEyeScaleBoost?: number;
  sideSpread?: number;
  tileSize?: number;
};

export const atlasLogoMarkConfig = {
  opening: {
    markSize: 118,
    sideSpread: 2,
    tileSize: 27,
  },
  status: {
    markSize: 118,
    offsetX: 75,
    offsetY: -10,
    planningEyeScaleBoost: 0,
    tileSize: 27,
  },
  workspaceChrome: {
    markSize: 34,
    tileSize: 18,
  },
  celebration: {
    markSize: 160,
  },
} as const;
