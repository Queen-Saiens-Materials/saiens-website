import { describe, expect, it } from "vitest";
import { isValidCalendarDate } from "./calendar-date";

describe("isValidCalendarDate", () => {
  it("accepts real ISO calendar days, including leap days", () => {
    expect(isValidCalendarDate("2024-02-29")).toBe(true);
    expect(isValidCalendarDate("2025-02-28")).toBe(true);
  });

  it("rejects invalid or non-ISO dates", () => {
    for (const value of ["2025-02-29", "2025-02-30", "2025-13-01", "2025-2-01", "not a date"]) {
      expect(isValidCalendarDate(value)).toBe(false);
    }
  });
});
