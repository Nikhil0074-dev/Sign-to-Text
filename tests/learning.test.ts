import { expect, it } from "vitest";
import { record, weakest } from "../src/learning/progress";
it("tracks weak signs", () => {
  const p = record(record({}, "A", "S"), "B", "B");
  expect(weakest(p).map((w) => w.name)).toEqual(["A"]);
});
