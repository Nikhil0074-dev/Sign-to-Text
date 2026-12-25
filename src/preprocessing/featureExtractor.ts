export type Point = { x: number; y: number; z: number };
const sub = (a: Point, b: Point) => [a.x - b.x, a.y - b.y, a.z - b.z];
const len = (v: number[]) => Math.hypot(...v);

function angle(a: Point, b: Point, c: Point) {
  const u = sub(a, b), v = sub(c, b);
  const cos = (u[0] * v[0] + u[1] * v[1] + u[2] * v[2]) / (len(u) * len(v) + 1e-6);
  return Math.acos(Math.max(-1, Math.min(1, cos)));
}
/** 63 wrist-relative, scale-normalised coordinates + 15 joint angles (scaled to 0..1). */
export function handFeatures(p: Point[]): number[] {
  const scale = len(sub(p[9], p[0])) + 1e-6;
  const coords = p.flatMap((q) => sub(q, p[0]).map((v) => v / scale));
  const angles: number[] = [];
  for (let f = 0; f < 5; f++) {
    const chain = [0, 1, 2, 3, 4].map((i) => (i === 0 ? p[0] : p[f * 4 + i]));
    for (let i = 1; i <= 3; i++) angles.push(angle(chain[i - 1], chain[i], chain[i + 1]) / Math.PI);
  }
  return [...coords, ...angles];
}
export type Features = { values: number[]; mask: string };
/** Fixed 156 values: left slot then right slot; mask records which hands were present. */
export function extractFeatures(hands: { label: string; points: Point[] }[]): Features {
  const slots = ["Left", "Right"].map((l) => hands.find((h) => h.label === l));
  return {
    values: slots.flatMap((h) => (h ? handFeatures(h.points) : new Array(78).fill(0))),
    mask: slots.map((h) => (h ? 1 : 0)).join(""),
  };
}
