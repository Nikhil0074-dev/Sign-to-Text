import { useCallback, useReducer } from "react";
type Update = string | ((t: string) => string) | { undo: true };
function reducer(s: string[], u: Update): string[] {
  const now = s[s.length - 1];
  if (typeof u === "object") return s.length > 1 ? s.slice(0, -1) : s;
  const next = typeof u === "function" ? u(now) : u;
  return next === now ? s : [...s.slice(-49), next];
}
export function useUndo() {
  const [stack, dispatch] = useReducer(reducer, [""]);
  const undo = useCallback(() => dispatch({ undo: true }), []);
  return [stack[stack.length - 1], dispatch as (u: Exclude<Update, { undo: true }>) => void, undo] as const;
}
