import { Composition, registerRoot } from "remotion";
import { AtlasShowcase } from "./atlas/AtlasShowcase";
import {
  ATLAS_COMPOSITION_ID,
  ATLAS_DURATION_FRAMES,
  ATLAS_FPS,
  ATLAS_HEIGHT,
  ATLAS_WIDTH,
} from "./atlas/config";

function RemotionRoot() {
  return (
    <Composition
      id={ATLAS_COMPOSITION_ID}
      component={AtlasShowcase}
      durationInFrames={ATLAS_DURATION_FRAMES}
      fps={ATLAS_FPS}
      width={ATLAS_WIDTH}
      height={ATLAS_HEIGHT}
      defaultProps={{ debug: false }}
    />
  );
}

registerRoot(RemotionRoot);

