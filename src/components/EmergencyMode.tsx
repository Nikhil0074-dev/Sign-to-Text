import { useState } from "react";
const DEFAULTS = ["Help", "Stop", "Water", "I need assistance", "Please call someone", "I need medical assistance"];

export default function EmergencyMode({ speak }: { speak: (t: string) => void }) {
  const [open, setOpen] = useState(false);
  const [shown, setShown] = useState("");
  const [custom, setCustom] = useState<string[]>(() => JSON.parse(localStorage.getItem("phrases") ?? "[]"));
  const [draft, setDraft] = useState("");
  if (!open) return <button className="!bg-red-700 font-bold text-white" onClick={() => setOpen(true)}>Emergency</button>;
  const save = (c: string[]) => { setCustom(c); localStorage.setItem("phrases", JSON.stringify(c)); };
  return (
    <div role="dialog" aria-modal="true" aria-label="Emergency messages" className="fixed inset-0 z-10 overflow-auto bg-black p-4 text-white">
      <button className="text-black" onClick={() => setOpen(false)}>Close</button>
      <p className="my-2">This does not call or alert anyone. Contact emergency services directly.</p>
      <p aria-live="assertive" className="my-4 min-h-16 text-5xl font-bold">{shown}</p>
      <div className="grid gap-3 sm:grid-cols-2">
        {[...DEFAULTS, ...custom].map((m, i) => (
          <button key={i} className="!bg-yellow-300 py-6 text-2xl font-bold text-black" onClick={() => { setShown(m); speak(m); }}>{m}</button>
        ))}
      </div>
      <input aria-label="New phrase" className="mt-4 rounded-md bg-white p-2 text-black" value={draft} onChange={(e) => setDraft(e.target.value)} />{" "}
      <button className="text-black" onClick={() => { if (draft.trim()) save([...custom, draft.trim()]); setDraft(""); }}>Add phrase</button>{" "}
      <button className="text-black" onClick={() => save([])}>Remove added phrases</button>
    </div>
  );
}
