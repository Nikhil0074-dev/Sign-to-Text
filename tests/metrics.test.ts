import { expect, it } from "vitest";
import { summarise } from "../src/monitoring/metrics";
it("summarises latency", () => {
  expect(summarise([10, 20, 30])).toEqual({ mean: 20, p95: 30 });
  expect(summarise([])).toEqual({ mean: 0, p95: 0 });
});
