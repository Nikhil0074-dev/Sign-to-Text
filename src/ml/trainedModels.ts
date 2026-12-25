import * as tf from "@tensorflow/tfjs";
import { withMotion, type Frame } from "../preprocessing/motionFeatures";
type Loaded = { model: tf.LayersModel; labels: string[] };

export async function loadModel(kind: "static" | "dynamic"): Promise<Loaded> {
  const model = await tf.loadLayersModel(`/models/${kind}/model.json`);
  const res = await fetch(`/models/${kind}/labels.json`);
  const labels: string[] = await res.json();
  if ((model.outputs[0].shape.at(-1) as number) !== labels.length) throw new Error(`${kind}: labels do not match model`);
  return { model, labels };
}
function run(m: Loaded, input: number[][] | number[][][], minimum: number) {
  const p = tf.tidy(() => (m.model.predict(tf.tensor(input)) as tf.Tensor).dataSync());
  const best = p.indexOf(Math.max(...p));
  return { label: p[best] >= minimum && m.labels[best] !== "NONE" ? m.labels[best] : "", confidence: p[best], options: [...p].map((v, i) => [v, i]).sort((a, b) => b[0] - a[0]).map(([, i]) => m.labels[i]).filter((l) => l !== "NONE").slice(0, 3) };
}
/** Routes by wrist movement: moving hands go to the sequence model, still hands to the static one. */
export function predict(frames: Frame[], s: Loaded, d: Loaded) {
  const seq = withMotion(frames);
  const shapeChanged = frames.some((f) => {
    const a = frames.find((g) => g.v.some(Boolean));
    const same = a && [2, 5].every((i) => (a.w[i] > 0) === (f.w[i] > 0));
    return !!same && Math.hypot(...f.v.map((v, i) => v - a!.v[i])) / Math.sqrt(f.v.length) > 0.15;
  });
  const moving = shapeChanged || seq.some((f) => [156, 157, 159, 160].some((i) => Math.abs(f[i]) > 0.6));
  const last = frames[frames.length - 1];
  if (moving) return { moving, ...run(d, [seq], 0.85) };
  return { moving, ...(last.v.some(Boolean) ? run(s, [last.v], 0.75) : { label: "", confidence: 0, options: [] as string[] }) };
}
