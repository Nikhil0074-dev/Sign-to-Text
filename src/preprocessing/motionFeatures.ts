import type { Point } from "./featureExtractor";
import { extractFeatures } from "./featureExtractor";
export type Hand = { label: string; points: Point[] };
/** v: 156 shape values. w: [x, y, size] of the left then right wrist. */
export type Frame = { v: number[]; w: number[] };

export function toFrame(hands: Hand[]): Frame {
  const w = ["Left", "Right"].flatMap((l) => {
    const p = hands.find((h) => h.label === l)?.points;
    return p ? [p[0].x * 4 / 3, p[0].y, Math.hypot((p[9].x - p[0].x) * 4 / 3, p[9].y - p[0].y)] : [0, 0, 0];
  });
  return { v: extractFeatures(hands).values, w };
}
/** Adds 6 movement values per frame, relative to where each hand first appeared. Must match train.py. */
export function withMotion(frames: Frame[]): number[][] {
  const first = [0, 3].map((o) => frames.find((f) => f.w[o + 2] > 0)?.w.slice(o, o + 3));
  return frames.map((f) => [...f.v, ...[0, 3].flatMap((o, h) => {
    const s = first[h];
    return s && f.w[o + 2] > 0 ? [(f.w[o] - s[0]) / s[2], (f.w[o + 1] - s[1]) / s[2], f.w[o + 2] / s[2] - 1] : [0, 0, 0];
  })]);
}
