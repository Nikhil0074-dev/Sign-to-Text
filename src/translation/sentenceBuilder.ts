export function addSign(text: string, sign: string) {
  if (sign.length === 1) return text + sign; // fingerspelling
  const before = text.trimEnd();
  return before ? `${before} ${sign.toLowerCase()} ` : `${sign} `;
}
export const deleteWord = (text: string) => text.trimEnd().replace(/\S+$/, "");
/** Formatting only: never adds or reorders words. */
export function tidy(text: string) {
  const s = text.replace(/\s+/g, " ").trim();
  if (!s) return "";
  const end = /[.?!]$/.test(s) ? "" : /^(what|where|who)\b/i.test(s) ? "?" : ".";
  return s[0].toUpperCase() + s.slice(1) + end;
}
