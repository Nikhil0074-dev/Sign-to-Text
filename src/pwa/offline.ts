export function registerServiceWorker() {
  if (import.meta.env.PROD && "serviceWorker" in navigator) navigator.serviceWorker.register("/sw.js");
}
/** Caches everything loaded so far plus any trained model files. Returns the number of failures. */
export async function saveForOffline() {
  const cache = await caches.open("sign-translator-v1");
  const urls = new Set(["/", "/manifest.json", "/icon.svg", ...performance.getEntriesByType("resource").map((e) => e.name)]);
  for (const kind of ["static", "dynamic"]) {
    const res = await fetch(`/models/${kind}/model.json`);
    if (!res.headers.get("content-type")?.includes("json")) continue;
    const model = await res.json();
    urls.add(`/models/${kind}/model.json`).add(`/models/${kind}/labels.json`);
    for (const group of model.weightsManifest) for (const p of group.paths) urls.add(`/models/${kind}/${p}`);
  }
  const results = await Promise.allSettled([...urls].map((u) => cache.add(u)));
  return results.filter((r) => r.status === "rejected").length;
}
