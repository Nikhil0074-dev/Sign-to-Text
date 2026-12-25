import { useState } from "react";
import type { Entry } from "../storage/database";
import { download, toCsv, toTxt } from "../storage/exportService";

export default function History({ entries, onChange }: { entries: Entry[]; onChange: (e: Entry[]) => void }) {
  const [query, setQuery] = useState("");
  const shown = entries.filter((e) => e.text.toLowerCase().includes(query.toLowerCase()));
  return (
    <details className="md:col-span-2">
      <summary className="text-lg font-bold">History ({entries.length})</summary>
      <div className="my-3 flex flex-wrap gap-2">
        <input aria-label="Search history" placeholder="Search" className="rounded-md border-2 bg-white p-2" value={query} onChange={(e) => setQuery(e.target.value)} />
        <button onClick={() => download("history.txt", toTxt(shown))}>Export TXT</button>
        <button onClick={() => download("history.csv", toCsv(shown))}>Export CSV</button>
        <button onClick={() => confirm("Delete all history?") && onChange([])}>Clear all</button>
      </div>
      <ul className="space-y-2">
        {shown.map((e) => (
          <li key={e.id} className="flex items-center justify-between gap-2 rounded-md bg-white p-2">
            <span>{e.text}<br /><small>{new Date(e.createdAt).toLocaleString()}{e.confidence !== undefined && ` · score ${Math.round(e.confidence * 100)}%`}</small></span>
            <button onClick={() => onChange(entries.filter((x) => x.id !== e.id))}>Delete</button>
          </li>
        ))}
      </ul>
    </details>
  );
}
