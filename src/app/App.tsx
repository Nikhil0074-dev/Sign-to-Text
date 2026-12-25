import { useEffect, useRef, useState } from "react";
import { initializeCamera, stopCamera } from "../camera/cameraManager";
import { createHandDetector } from "../vision/handDetector";
import { extractFeatures } from "../preprocessing/featureExtractor";
import { classify, type Sample } from "../ml/classifier";
import { createStabilizer } from "../ml/predictionStabilizer";
import { addSign, deleteWord, tidy } from "../translation/sentenceBuilder";
import { useUndo } from "../hooks/useUndo";
import History from "../components/History";
import Dictionary from "../components/Dictionary";
import LearningMode, { type PracticeHandler } from "../components/LearningMode";
import EmergencyMode from "../components/EmergencyMode";
import SystemStatus, { type StatsHandler } from "../components/SystemStatus";
import Settings, { usePrefs } from "../components/Settings";
import { speakText } from "../speech/speechSynthesis";
import ModelPanel, { type FrameHandler } from "../components/ModelPanel";
import { drawHand } from "../vision/drawingUtils";
import TextToSign from "../components/TextToSign";
import Analytics from "../components/Analytics";
import { loadFeedback, saveFeedback, type Feedback, loadSamples, saveSamples, loadHistory, saveHistory, type Entry } from "../storage/database";

const SETS = { Alphabet: [..."ABCDEFGHIKLMNOPQRSTUVWXY"], Numbers: [..."0123456789"] };
type Mode = keyof typeof SETS;

export default function App() {
  const video = useRef<HTMLVideoElement>(null);
  const canvas = useRef<HTMLCanvasElement>(null);
  const samples = useRef<Sample[]>([]);
  const recording = useRef<{ label: string; left: number } | null>(null);
  const mode = useRef<Mode>("Alphabet");
  const frameHandler: FrameHandler = useRef(null);
  const [on, setOn] = useState(false);
  const [status, setStatus] = useState("Camera is off.");
  const [current, setCurrent] = useState<{ label: string; confidence: number } | null>(null);
  const [text, setText, undo] = useUndo();
  const signs = useRef<string[]>([]);
  const scores = useRef<number[]>([]);
  const [last, setLast] = useState<{ sign: string; options: string[] } | null>(null);
  const [feedback, setFeedback] = useState<Feedback[]>([]);
  useEffect(() => { loadFeedback().then(setFeedback); }, []);
  const [history, setHistory] = useState<Entry[]>([]);
  useEffect(() => { loadHistory().then(setHistory); }, []);
  const updateHistory = (e: Entry[]) => { setHistory(e); saveHistory(e); };
  const stats: StatsHandler = useRef(null);
  const [prefs, changePrefs] = usePrefs();
  const speak = (t: string) => speakText(t, prefs.rate, prefs.voice);
  const practice: PracticeHandler = useRef(null);
  // The camera loop keeps its first closure, so it reads the latest handler through a ref.
  const acceptRef = useRef<(sign: string, confidence: number, options: string[]) => void>(() => {});
  acceptRef.current = (sign, confidence, options) => {
    if (practice.current?.(sign)) return;
    signs.current.push(sign);
    scores.current.push(confidence);
    setLast({ sign, options: options.filter((o) => o !== sign) });
    setText((t) => addSign(t, sign));
    if (prefs.auto && sign.length > 1) speak(sign);
  };
  const accept = (sign: string, confidence: number, options: string[]) => acceptRef.current(sign, confidence, options);
  const canCorrect = last && text.trimEnd().toLowerCase().endsWith(last.sign.toLowerCase()) ? last : null;
  const correct = (to: string) => {
    const from = canCorrect!.sign;
    setText((t) => addSign(t.trimEnd().slice(0, -from.length), to));
    signs.current[signs.current.length - 1] = to;
    const next = [...feedback, { predicted: from, corrected: to, at: new Date().toISOString() }];
    setFeedback(next);
    saveFeedback(next);
    setLast(null);
  };
  const [target, setTarget] = useState("A");
  const [, setCount] = useState(0);
  const [set, setSet] = useState<Mode>("Alphabet");

  useEffect(() => { loadSamples().then((s) => { samples.current = s; setCount(s.length); }); }, []);

  useEffect(() => {
    if (!on) return;
    let stream: MediaStream | null = null, frame = 0, cancelled = false, lastTime = -1, next = 0;
    let detector: Awaited<ReturnType<typeof createHandDetector>> | null = null;
    const stabilize = createStabilizer();
    (async () => {
      setStatus("Loading hand detector…");
      detector = await createHandDetector();
      if (cancelled) return detector.close();
      stream = await initializeCamera(video.current!);
      if (cancelled) return stopCamera(stream);
      setStatus("Camera on. Video stays on this device.");
      const loop = () => {
        const v = video.current!;
        const started = performance.now();
        if (v.currentTime !== lastTime && started >= next) {
          lastTime = v.currentTime;
          const result = detector!.detectForVideo(v, performance.now());
          const hands = result.landmarks.map((points, i) => ({ points, label: result.handedness[i][0].categoryName }));
          const ctx = canvas.current!.getContext("2d")!;
          ctx.clearRect(0, 0, 640, 480);
          hands.forEach((h) => drawHand(ctx, h.points));
          const x = hands.length ? extractFeatures(hands) : null;
          const rec = recording.current;
          const handled = !rec && frameHandler.current?.(hands);
          if (rec && x) {
            samples.current.push({ ...x, label: rec.label });
            if (--rec.left === 0) {
              recording.current = null;
              saveSamples(samples.current);
              setCount(samples.current.length);
              setStatus(`Saved 30 samples for ${rec.label}.`);
            }
          } else if (!handled) {
            const guess = x && classify(x, samples.current.filter((s) => SETS[mode.current].includes(s.label)));
            const accepted = guess && guess.confidence >= 0.75 ? guess : null;
            setCurrent(guess);
            const out = stabilize(accepted?.label ?? "");
            if (out && accepted) accept(out, accepted.confidence, accepted.options);
          }
          const ms = performance.now() - started;
          stats.current?.(ms);
          next = started + Math.min(200, ms * 1.5); // slow devices process fewer frames
        }
        frame = requestAnimationFrame(loop);
      };
      loop();
    })().catch((e) => { setStatus(`Could not start: ${e.message}. Check camera permission and connection.`); });
    return () => {
      cancelled = true;
      cancelAnimationFrame(frame);
      stopCamera(stream);
      detector?.close();
      recording.current = null;
      setStatus("Camera is off.");
    };
  }, [on]);

  const n = samples.current.filter((s) => s.label === target).length;
  return (
    <main className="mx-auto grid max-w-5xl gap-6 p-4 md:grid-cols-2">
      <h1 className="text-2xl font-bold md:col-span-2">Sign to Text</h1>
      <div className="md:col-span-2"><EmergencyMode speak={speak} /></div>
      <section className="space-y-3">
        <div className="relative aspect-4/3 -scale-x-100 overflow-hidden rounded-lg bg-slate-800">
          <video ref={video} muted playsInline className="h-full w-full" />
          <canvas ref={canvas} width={640} height={480} className="absolute inset-0 h-full w-full" />
        </div>
        <button onClick={() => setOn(!on)}>{on ? "Stop camera" : "Start camera"}</button>
        <p role="status">{status}</p>
      </section>
      <section className="space-y-4">
        <label className="block">Recognise{" "}
          <select value={set} onChange={(e) => { const m = e.target.value as Mode; mode.current = m; setSet(m); setTarget(SETS[m][0]); }}>
            {Object.keys(SETS).map((m) => <option key={m}>{m}</option>)}
          </select>
        </label>
        <p className="text-5xl font-bold">{current?.label ?? "–"}
          <span className="ml-3 text-base font-normal">{current ? `${Math.round(current.confidence * 100)}% agreement` : "No sign recognised"}</span>
        </p>
        <textarea aria-label="Translated text" className="h-32 w-full rounded-md border-2 bg-white p-3 text-2xl" value={text} onChange={(e) => setText(e.target.value)} />
        {canCorrect && canCorrect.options.length > 0 && (
          <p>Meant instead: {canCorrect.options.map((o) => <button key={o} className="mr-2" onClick={() => correct(o)}>{o}</button>)}</p>
        )}
        <div className="flex flex-wrap gap-2">
          <button onClick={() => speak(tidy(text))}>Speak</button>
          <button onClick={() => setText((t) => t + " ")}>Add space</button>
          <button onClick={() => setText((t) => t.slice(0, -1))}>Delete last</button>
          <button onClick={() => { signs.current = []; scores.current = []; setText(""); }}>Clear</button>
          <button onClick={() => setText(deleteWord)}>Delete word</button>
          <button onClick={undo}>Undo</button>
          <button disabled={!text.trim()} onClick={() => { updateHistory([{ id: crypto.randomUUID(), text: tidy(text), signs: signs.current, confidence: scores.current.length ? scores.current.reduce((a, b) => a + b, 0) / scores.current.length : undefined, createdAt: new Date().toISOString() }, ...history]); signs.current = []; scores.current = []; setText(""); }}>Save to history</button>
        </div>
        <h2 className="text-lg font-bold">Teach a sign</h2>
        <div className="flex flex-wrap gap-2">
          <select aria-label="Sign to teach" value={target} onChange={(e) => setTarget(e.target.value)}>
            {SETS[set].map((l) => <option key={l}>{l}</option>)}
          </select>
          <button disabled={!on} onClick={() => { recording.current = { label: target, left: 30 }; setStatus(`Hold ${target} in view…`); }}>Record 30 samples</button>
          <button onClick={() => { samples.current = samples.current.filter((s) => s.label !== target); saveSamples(samples.current); setCount(samples.current.length); }}>Delete samples</button>
        </div>
        <p>{n} samples saved for {target}.</p>
      </section>
      <ModelPanel handler={frameHandler} onSign={accept} />
      <History entries={history} onChange={updateHistory} />
      <Dictionary />
      <TextToSign />
      <Analytics entries={history} feedback={feedback} />
      <LearningMode handler={practice} />
      <Settings prefs={prefs} change={changePrefs} />
      <SystemStatus handler={stats} />
    </main>
  );
}
