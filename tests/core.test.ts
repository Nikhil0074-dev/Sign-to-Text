import { describe, expect, it } from "vitest";
import { extractFeatures, handFeatures } from "../src/preprocessing/featureExtractor";
import { createStabilizer } from "../src/ml/predictionStabilizer";

const hand = Array.from({ length: 21 }, (_, i) => ({ x: i * 0.01, y: (i % 4) * 0.02, z: 0 }));
describe("core", () => {
  it("has fixed dimensions", () => {
    expect(handFeatures(hand)).toHaveLength(78);
    expect(extractFeatures([{ label: "Right", points: hand }]).values).toHaveLength(156);
  });
  it("ignores hand position", () => {
    const moved = hand.map((p) => ({ ...p, x: p.x + 0.3 }));
    handFeatures(moved).forEach((v, i) => expect(v).toBeCloseTo(handFeatures(hand)[i]));
  });
  it("emits a held sign once", () => {
    const s = createStabilizer();
    expect(Array.from({ length: 40 }, () => s("A")).filter(Boolean)).toEqual(["A"]);
  });
});
