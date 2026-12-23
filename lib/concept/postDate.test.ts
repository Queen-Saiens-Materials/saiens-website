import { describe, expect, it } from "vitest";

import { getConceptPostDate } from "./postDate";

describe("getConceptPostDate", () => {
  it.each([
    ["2025-12-22", "2025 年 12 月 22 日"],
    ["2024-02-29", "2024 年 2 月 29 日"],
    ["2019-01-03", "2019 年 1 月 3 日"],
  ])("formats %s as a Chinese date", (date, expected) => {
    expect(getConceptPostDate(date)).toEqual({
      dateTime: date,
      label: expected,
    });
  });

  it.each(["2025-02-29", "2025/12/22", "not-a-date"])(
    "keeps invalid post date %s as label without dateTime",
    (date) => {
      expect(getConceptPostDate(date)).toEqual({ label: date });
    }
  );
});
