import { describe, expect, it } from "vitest";
import { addSign, deleteWord, tidy } from "../src/translation/sentenceBuilder";
import { toCsv } from "../src/storage/exportService";
describe("text", () => {
  it("builds and formats", () => {
    expect(tidy(addSign(addSign("", "Hello"), "Thank you"))).toBe("Hello thank you.");
    expect(tidy("where home")).toBe("Where home?");
    expect(deleteWord("Hello help ")).toBe("Hello ");
  });
  it("neutralises CSV formulas", () => {
    expect(toCsv([{ id: "1", text: "=1+1", signs: [], createdAt: "t" }])).toContain(`"'=1+1"`);
  });
});
