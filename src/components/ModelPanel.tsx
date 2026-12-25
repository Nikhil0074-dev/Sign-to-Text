import { useRef, useState, type MutableRefObject } from "react";
import { toFrame, type Frame, type Hand } from "../preprocessing/motionFeatures";
import { createStabilizer } from "../ml/predictionStabilizer";

const STATIC = ["NONE", ..."ABCDEFGHIKLMNOPQRSTUVWXY", ..."0123456789"];
const DYNAMIC = ["NONE", "J", "Z", "Hello", "Goodbye", "Yes", "No", "Please", "Thank you", "Sorry", "Help", "Stop", "What", "Where", "Who", "Food", "Water", "Home", "Work"];
type Sample = { kind: "static" | "dynamic"; label: string; signer: string; frames: Frame[]; consentAt?: string };
export type FrameHandler = MutableRefObject<((hands: Hand[]) => boolean) | null>;

export default function ModelPanel({ handler, onSign }: { handler: FrameHandler; onSign: (label: string, confidence: number, options: string[]) => void }) {
  const data = useRef<Sample[]>([]);
  const rec = useRef<Sample | null>(null);
  type ML = typeof import("../ml/trainedModels");
  const ml = useRef<ML | null>(null); // TensorFlow.js is downloaded only when first needed
  const models = useRef<Awaited<ReturnType<ML["loadModel"]>>[] | null>(null);
  const buffer = useRef<Frame[]>([]);
  const time = useRef(0);
  const stable = useRef({ s: createStabilizer(8, 7), d: createStabilizer(3, 2) });
  const [kind, setKind] = useState<Sample["kind"]>("static");
  const [label, setLabel] = useState("A");
  const [signer, setSigner] = useState("");
  const [consent, setConsent] = useState(false);
  const [use, setUse] = useState(false);
  const [note, setNote] = useState("");

  handler.current = (hands) => {
    const now = performance.now();
    if (now - time.current < 66) return use || !!rec.current; // about 15 samples a second
    time.current = now;
    const frame = toFrame(hands);
    const r = rec.current;
    if (r) {
      r.frames.push(frame);
      if (r.frames.length === 30) {
        rec.current = null;
        const seen = r.frames.filter((f) => f.v.some(Boolean)).length;
        if (r.label !== "NONE" && seen < 20) setNote("Discarded: hand was out of view. Record again.");
        else { data.current.push(r); setNote(`Saved ${r.label}. ${data.current.length} recordings not yet exported or cleared.`); }
      }
      return true;
    }
    if (!use || !ml.current || !models.current) return false;
    buffer.current = [...buffer.current, frame].slice(-30);
    if (buffer.current.length === 30) {
      const out = ml.current.predict(buffer.current, models.current[0], models.current[1]);
      const sign = out.moving ? stable.current.d(out.label) : stable.current.s(out.label);
      if (sign) onSign(sign, out.confidence, out.options);
    }
    return true;
  };

  async function toggle(on: boolean) {
    if (!on) return setUse(false);
    try {
      const lib = (ml.current ??= await import("../ml/trainedModels"));
      models.current ??= await Promise.all([lib.loadModel("static"), lib.loadModel("dynamic")]);
      buffer.current = [];
      setUse(true);
      setNote("Using trained models.");
    } catch { setNote("Models not found or invalid. Train both first (see README)."); }
  }
  function download() {
    const a = document.createElement("a");
    a.href = URL.createObjectURL(new Blob([JSON.stringify(data.current)], { type: "application/json" }));
    a.download = `dataset-${signer}-${Date.now()}.json`;
    a.click();
    URL.revokeObjectURL(a.href);
  }
  const labels = kind === "static" ? STATIC : DYNAMIC;
  return (
    <section className="space-y-3 md:col-span-2">
      <h2 className="text-lg font-bold">Dataset and trained models</h2>
      <label className="block"><input type="checkbox" checked={use} onChange={(e) => toggle(e.target.checked)} /> Use trained models</label>
      <div className="flex flex-wrap gap-2">
        <input aria-label="Signer ID" placeholder="Signer ID, e.g. s01" className="rounded-md border-2 bg-white p-2" value={signer} onChange={(e) => { setSigner(e.target.value.trim()); setConsent(false); }} />
        <label><input type="checkbox" checked={consent} onChange={(e) => setConsent(e.target.checked)} /> This signer agreed to have hand-position data recorded and used for training</label>
        <select aria-label="Sign type" value={kind} onChange={(e) => { const k = e.target.value as Sample["kind"]; setKind(k); setLabel(k === "static" ? "A" : "J"); }}>
          <option value="static">Still signs</option><option value="dynamic">Moving signs</option>
        </select>
        <select aria-label="Label" value={label} onChange={(e) => setLabel(e.target.value)}>{labels.map((l) => <option key={l}>{l}</option>)}</select>
        <button disabled={!signer || !consent} onClick={() => { rec.current = { kind, label, signer, frames: [], consentAt: new Date().toISOString() }; setNote("Recording for 2 seconds…"); }}>Record</button>
        <button onClick={download}>Export dataset</button>
        <button onClick={() => { data.current = []; setNote("Recordings cleared."); }}>Clear recordings</button>
      </div>
      <p role="status">{note}</p>
    </section>
  );
}
