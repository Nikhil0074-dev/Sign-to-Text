import { useEffect, useState, type MutableRefObject } from "react";
import { GESTURES } from "../dictionary/gestureData";
import { loadProgress, saveProgress, type Progress } from "../storage/database";
import { record, weakest } from "../learning/progress";
export type PracticeHandler = MutableRefObject<((sign: string) => boolean) | null>;

export default function LearningMode({ handler }: { handler: PracticeHandler }) {
  const [active, setActive] = useState(false);
  const [target, setTarget] = useState("A");
  const [feedback, setFeedback] = useState("");
  const [progress, setProgress] = useState<Progress>({});
  useEffect(() => { loadProgress().then(setProgress); }, []);

  handler.current = (got) => {
    if (!active) return false;
    const next = record(progress, target, got);
    setProgress(next);
    saveProgress(next);
    setFeedback(got === target ? `Correct: ${got}.` : `That looked like ${got}. Try ${target} again.`);
    return true;
  };
  const sign = GESTURES.find((g) => g.name === target)!;
  const stat = progress[target];
  return (
    <details className="md:col-span-2" onToggle={(e) => !e.currentTarget.open && setActive(false)}>
      <summary className="text-lg font-bold">Learning mode</summary>
      <div className="my-3 space-y-2">
        <select aria-label="Sign to practise" value={target} onChange={(e) => { setTarget(e.target.value); setFeedback(""); }}>
          {GESTURES.map((g) => <option key={g.name}>{g.name}</option>)}
        </select>{" "}
        <button aria-pressed={active} onClick={() => setActive(!active)}>{active ? "Stop practice" : "Start practice"}</button>
        <p>{sign.description}</p>
        <p role="status" className="text-xl font-bold">{feedback}</p>
        <p>{stat ? `${stat.correct} of ${stat.attempts} recognised attempts correct.` : "No attempts yet."}</p>
        <p>Practise next: {weakest(progress).map((w) => w.name).join(", ") || "no weak signs recorded."}</p>
        <button onClick={() => { setProgress({}); saveProgress({}); }}>Reset progress</button>
      </div>
    </details>
  );
}
