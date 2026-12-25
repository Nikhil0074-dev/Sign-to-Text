import { useEffect, useRef, useState, type MutableRefObject } from "react";
import { summarise } from "../monitoring/metrics";
import { saveForOffline } from "../pwa/offline";
export type StatsHandler = MutableRefObject<((ms: number) => void) | null>;

export default function SystemStatus({ handler }: { handler: StatsHandler }) {
  const samples = useRef<{ ms: number; at: number }[]>([]);
  const [view, setView] = useState({ mean: 0, p95: 0, fps: 0 });
  const [models, setModels] = useState("Checking…");
  const [note, setNote] = useState("");
  handler.current = (ms) => {
    const list = (samples.current = [...samples.current.slice(-99), { ms, at: performance.now() }]);
    if (list.length % 15 === 0 || list.length === 100) {
      const span = list[list.length - 1].at - list[0].at;
      setView({ ...summarise(list.map((s) => s.ms)), fps: span ? ((list.length - 1) * 1000) / span : 0 });
    }
  };
  useEffect(() => {
    Promise.all(["static", "dynamic"].map((k) => fetch(`/models/${k}/model.json`)
      .then((r) => `${k}: ${r.headers.get("content-type")?.includes("json") ? "found" : "not trained"}`)))
      .then((x) => setModels(x.join(", "))).catch(() => setModels("unavailable"));
  }, []);
  return (
    <details className="md:col-span-2">
      <summary className="text-lg font-bold">System status</summary>
      <p>Models: {models}</p>
      <p>Frame processing: {view.mean.toFixed(0)} ms mean, {view.p95.toFixed(0)} ms 95th percentile, {view.fps.toFixed(0)} FPS</p>
      <button onClick={() => saveForOffline().then((failed) => setNote(failed ? `${failed} files could not be saved.` : "Saved. Test by disconnecting and reloading."))
        .catch(() => setNote("Could not save for offline use."))}>Save for offline use</button>
      <p role="status">{note}</p>
    </details>
  );
}
