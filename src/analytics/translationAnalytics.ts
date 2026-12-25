import type { Entry } from "../storage/database";
export function topSigns(entries: Entry[], n = 5): [string, number][] {
  const count: Record<string, number> = {};
  entries.forEach((e) => e.signs.forEach((s) => (count[s] = (count[s] ?? 0) + 1)));
  return Object.entries(count).sort((a, b) => b[1] - a[1]).slice(0, n);
}
export function lastDays(entries: Entry[], days = 7, now = new Date()): [string, number][] {
  return Array.from({ length: days }, (_, i) => {
    const day = new Date(now.getFullYear(), now.getMonth(), now.getDate() - (days - 1 - i)).toDateString();
    return [day.slice(0, 10), entries.filter((e) => new Date(e.createdAt).toDateString() === day).length];
  });
}
