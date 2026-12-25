import type { Sample } from "../ml/classifier";
function store(mode: IDBTransactionMode): Promise<IDBObjectStore> {
  return new Promise((ok, fail) => {
    const req = indexedDB.open("sign-translator", 1);
    req.onupgradeneeded = () => req.result.createObjectStore("kv");
    req.onsuccess = () => ok(req.result.transaction("kv", mode).objectStore("kv"));
    req.onerror = () => fail(req.error);
  });
}
export async function loadSamples(): Promise<Sample[]> {
  const s = await store("readonly");
  return new Promise((ok, fail) => {
    const r = s.get("samples");
    r.onsuccess = () => ok(r.result ?? []);
    r.onerror = () => fail(r.error);
  });
}
export async function saveSamples(samples: Sample[]) {
  (await store("readwrite")).put(samples, "samples");
}

export type Entry = { id: string; text: string; signs: string[]; confidence?: number; createdAt: string };
export async function loadHistory(): Promise<Entry[]> {
  const s = await store("readonly");
  return new Promise((ok, fail) => {
    const r = s.get("history");
    r.onsuccess = () => ok(r.result ?? []);
    r.onerror = () => fail(r.error);
  });
}
export async function saveHistory(entries: Entry[]) {
  (await store("readwrite")).put(entries, "history");
}

export type Progress = Record<string, { attempts: number; correct: number; last: string }>;
export async function loadProgress(): Promise<Progress> {
  const s = await store("readonly");
  return new Promise((ok, fail) => {
    const r = s.get("progress");
    r.onsuccess = () => ok(r.result ?? {});
    r.onerror = () => fail(r.error);
  });
}
export async function saveProgress(p: Progress) {
  (await store("readwrite")).put(p, "progress");
}

export type Feedback = { predicted: string; corrected: string; at: string };
export async function loadFeedback(): Promise<Feedback[]> {
  const s = await store("readonly");
  return new Promise((ok, fail) => {
    const r = s.get("feedback");
    r.onsuccess = () => ok(r.result ?? []);
    r.onerror = () => fail(r.error);
  });
}
export async function saveFeedback(f: Feedback[]) {
  (await store("readwrite")).put(f, "feedback");
}
