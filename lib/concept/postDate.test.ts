import { describe, expect, it } from "vitest";

import { formatConceptPostDate } from "./postDate";

describe("formatConceptPostDate", () => {
  it.each([
    ["2025-12-22", "2025 年 12 月 22 日"],
    ["2024-02-29", "2024 年 2 月 29 日"],
    ["2019-01-03", "2019 年 1 月 3 日"],
  ])("formats %s as a Chinese date", (date, expected) => {
    expect(formatConceptPostDate(date)).toBe(expected);
  });

  it.each(["2025-02-29", "2025/12/22", "not-a-date"])(
    "rejects invalid post date %s",
    (date) => {
      expect(() => formatConceptPostDate(date)).toThrow(/date/i);
    }
  );
});
