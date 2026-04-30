import { Easing, interpolate } from "remotion";
import { ATLAS_BEATS, type AtlasBeatId } from "./config";

export function frameProgress(frame: number, start: number, end: number, easing = Easing.inOut(Easing.cubic)) {
  return interpolate(frame, [start, end], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing,
  });
}

export function opacityIn(frame: number, start: number, end: number) {
  return interpolate(frame, [start, end], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
}

export function currentBeat(frame: number): AtlasBeatId {
  return ATLAS_BEATS.find((beat) => frame >= beat.start && frame < beat.end)?.id ?? ATLAS_BEATS[ATLAS_BEATS.length - 1].id;
}

export function visibleFrom(frame: number, start: number) {
  return frame >= start ? 1 : 0;
}
