import { describe, expect, test } from "bun:test";
import { briefToMarkdown, emptyBrief, scoreBrief, templates } from "../src/brief.js";

describe("brief helpers", () => {
  test("empty brief starts at zero", () => {
    expect(scoreBrief(emptyBrief())).toBe(0);
  });

  test("complete brief reaches 100", () => {
    expect(scoreBrief(templates.writing)).toBe(100);
  });

  test("markdown omits empty sections", () => {
    const output = briefToMarkdown({ ...emptyBrief(), title: "テスト", goal: "成功させる" });
    expect(output).toContain("# テスト");
    expect(output).toContain("## 目的");
    expect(output).not.toContain("## 制約");
  });
});
