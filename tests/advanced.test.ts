import { expect, it } from "vitest";
import { textToSigns } from "../src/translation/textToSign";
import { topSigns } from "../src/analytics/translationAnalytics";
it("maps text to signs and fingerspells the rest", () => {
  expect(textToSigns("Thank you, Al!").map((g) => g.name)).toEqual(["Thank you", "A", "L"]);
});
it("counts signs", () => {
  expect(topSigns([{ id: "1", text: "", signs: ["A", "B", "A"], createdAt: "" }])[0]).toEqual(["A", 2]);
});
