import type { Entry, Feedback } from "../storage/database";
import { lastDays, topSigns } from "../analytics/translationAnalytics";
import { download } from "../storage/exportService";

function Bars({ title, rows }: { title: string; rows: [string, number][] }) {
  const max = Math.max(1, ...rows.map((r) => r[1]));
  return (
    <div>
      <h3 className="font-bold">{title}</h3>
      {rows.map(([name, v]) => (
        <div key={name} className="flex items-center gap-2"><span className="w-28">{name}</span>
          <span className="h-3 bg-teal-700" style={{ width: `${(v / max) * 50}%` }} />{v}</div>
      ))}
    </div>
  );
}
export default function Analytics({ entries, feedback }: { entries: Entry[]; feedback: Feedback[] }) {
  return (
    <details className="md:col-span-2">
      <summary className="text-lg font-bold">Analytics</summary>
      <div className="my-3 space-y-3">
        <Bars title="Saved translations, last 7 days" rows={lastDays(entries)} />
        <Bars title="Most used signs" rows={topSigns(entries)} />
        <p>{feedback.length} corrections logged.</p>
        {import.meta.env.VITE_API_URL && feedback.length > 0 && (
          <button className="mr-2" onClick={() => confirm("Send predicted and corrected sign names to the server?") &&
            fetch(`${import.meta.env.VITE_API_URL}/api/v1/feedback`, { method: "POST", headers: { "Content-Type": "application/json" },
              body: JSON.stringify(feedback.slice(-100).map(({ predicted, corrected }) => ({ predicted, corrected }))) })
              .then((r) => alert(r.ok ? "Sent." : "The server rejected the data."), () => alert("Server unreachable."))}>Share corrections</button>
        )}
        <button onClick={() => download("corrections.csv", ["time,predicted,corrected", ...feedback.map((f) => `${f.at},"${f.predicted}","${f.corrected}"`)].join("\n"))}>Export corrections</button>
      </div>
    </details>
  );
}
