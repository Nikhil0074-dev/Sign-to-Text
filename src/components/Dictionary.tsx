import { useState } from "react";
import { GESTURES } from "../dictionary/gestureData";

export default function Dictionary() {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("All");
  const q = query.trim().toLowerCase();
  const shown = GESTURES.filter((g) => (category === "All" || g.category === category) && g.name.toLowerCase().includes(q));
  return (
    <details className="md:col-span-2">
      <summary className="text-lg font-bold">Dictionary</summary>
      <div className="my-3 flex flex-wrap gap-2">
        <input aria-label="Search signs" placeholder="Search signs" className="rounded-md border-2 bg-white p-2" value={query} onChange={(e) => setQuery(e.target.value)} />
        <select aria-label="Category" value={category} onChange={(e) => setCategory(e.target.value)}>
          {["All", ...new Set(GESTURES.map((g) => g.category))].map((c) => <option key={c}>{c}</option>)}
        </select>
      </div>
      <ul className="grid gap-2 sm:grid-cols-2">
        {shown.map((g) => (
          <li key={g.name} className="rounded-md bg-white p-3"><b>{g.name}</b> · {g.moving ? "moving" : "still"}<br />{g.description}</li>
        ))}
      </ul>
    </details>
  );
}
