import type { Entry } from "./database";
// Quote every cell and neutralise spreadsheet formulas.
const cell = (v: string) => `"${(/^[=+\-@]/.test(v) ? "'" + v : v).replace(/"/g, '""')}"`;
export const toCsv = (e: Entry[]) =>
  [["time", "text", "signs", "mean_score"], ...e.map((x) => [x.createdAt, x.text, x.signs.join(" "), x.confidence?.toFixed(2) ?? ""])].map((r) => r.map(cell).join(",")).join("\r\n");
export const toTxt = (e: Entry[]) => e.map((x) => `${x.createdAt}  ${x.text}`).join("\n");
export function download(name: string, content: string) {
  const a = document.createElement("a");
  a.href = URL.createObjectURL(new Blob([content], { type: "text/plain;charset=utf-8" }));
  a.download = name;
  a.click();
  URL.revokeObjectURL(a.href);
}
