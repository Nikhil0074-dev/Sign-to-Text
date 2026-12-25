import { useEffect, useState } from "react";
export type Prefs = { size: number; contrast: boolean; auto: boolean; rate: number; voice: string };
const DEFAULTS: Prefs = { size: 100, contrast: false, auto: false, rate: 1, voice: "" };

export function usePrefs() {
  const [prefs, set] = useState<Prefs>(() => ({ ...DEFAULTS, ...JSON.parse(localStorage.getItem("prefs") ?? "{}") }));
  useEffect(() => {
    localStorage.setItem("prefs", JSON.stringify(prefs));
    document.documentElement.style.fontSize = `${prefs.size}%`;
    document.documentElement.classList.toggle("contrast", prefs.contrast);
  }, [prefs]);
  return [prefs, (p: Partial<Prefs>) => set((old) => ({ ...old, ...p }))] as const;
}

export default function Settings({ prefs, change }: { prefs: Prefs; change: (p: Partial<Prefs>) => void }) {
  const [voices, setVoices] = useState<SpeechSynthesisVoice[]>([]);
  useEffect(() => {
    if (!("speechSynthesis" in window)) return;
    const load = () => setVoices(speechSynthesis.getVoices().filter((v) => v.lang.startsWith("en")));
    load();
    speechSynthesis.addEventListener("voiceschanged", load);
    return () => speechSynthesis.removeEventListener("voiceschanged", load);
  }, []);
  return (
    <details className="md:col-span-2">
      <summary className="text-lg font-bold">Accessibility and speech</summary>
      <div className="my-3 grid gap-3">
        <label>Text size {prefs.size}% <input type="range" min={90} max={160} step={10} value={prefs.size} onChange={(e) => change({ size: +e.target.value })} /></label>
        <label><input type="checkbox" checked={prefs.contrast} onChange={(e) => change({ contrast: e.target.checked })} /> High contrast</label>
        <label><input type="checkbox" checked={prefs.auto} onChange={(e) => change({ auto: e.target.checked })} /> Speak word signs automatically</label>
        <label>Speech rate {prefs.rate} <input type="range" min={0.5} max={1.5} step={0.1} value={prefs.rate} onChange={(e) => change({ rate: +e.target.value })} /></label>
        <label>Voice <select value={prefs.voice} onChange={(e) => change({ voice: e.target.value })}>
          <option value="">Browser default</option>{voices.map((v) => <option key={v.voiceURI} value={v.voiceURI}>{v.name}</option>)}
        </select></label>
      </div>
    </details>
  );
}
