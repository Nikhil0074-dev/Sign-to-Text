import { useState } from "react";
import { textToSigns } from "../translation/textToSign";

export default function TextToSign() {
  const [text, setText] = useState("");
  return (
    <details className="md:col-span-2">
      <summary className="text-lg font-bold">Reply: text to sign references</summary>
      <input aria-label="Text to look up" placeholder="Type a reply" className="my-3 w-full rounded-md border-2 bg-white p-2" value={text} onChange={(e) => setText(e.target.value)} />
      <ol className="grid gap-2 sm:grid-cols-3">
        {textToSigns(text).map((g, i) => <li key={i} className="rounded-md bg-white p-3"><b>{i + 1}. {g.name}</b><br />{g.description}</li>)}
      </ol>
    </details>
  );
}
