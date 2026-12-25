import type { Features } from "../preprocessing/featureExtractor";
export type Sample = Features & { label: string };
const MAX_DISTANCE = 1.8; // unknown-gesture rejection; tune on your own data

/** k-nearest-neighbour over samples recorded on this device. Confidence is a vote share, not a probability. */
export function classify(x: Features, samples: Sample[], k = 7) {
  const near = samples
    .filter((s) => s.mask === x.mask)
    .map((s) => ({ label: s.label, d: Math.hypot(...s.values.map((v, i) => v - x.values[i])) }))
    .sort((a, b) => a.d - b.d)
    .slice(0, k);
  if (!near.length || near[0].d > MAX_DISTANCE) return null;
  const votes: Record<string, number> = {};
  near.forEach((n) => (votes[n.label] = (votes[n.label] ?? 0) + 1));
  const [label, count] = Object.entries(votes).sort((a, b) => b[1] - a[1])[0];
  return { label, confidence: count / k, options: Object.keys(votes).sort((a, b) => votes[b] - votes[a]).slice(0, 3) };
}
