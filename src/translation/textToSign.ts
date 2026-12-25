import { GESTURES, type Gesture } from "../dictionary/gestureData";
const find = (name: string) => GESTURES.find((g) => g.name.toLowerCase() === name);
/** Looks up each word, else fingerspells it. This is word order as typed, not ASL grammar. */
export function textToSigns(text: string): Gesture[] {
  const words = text.toLowerCase().replace(/[^a-z0-9 ]/g, " ").split(/\s+/).filter(Boolean);
  const out: Gesture[] = [];
  for (let i = 0; i < words.length; i++) {
    const pair = find(`${words[i]} ${words[i + 1]}`);
    if (pair) { out.push(pair); i++; continue; }
    const whole = words[i].length > 1 ? find(words[i]) : undefined;
    if (whole) out.push(whole);
    else for (const c of words[i]) { const g = find(c); if (g) out.push(g); }
  }
  return out;
}
