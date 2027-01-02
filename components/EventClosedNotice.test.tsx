// @vitest-environment jsdom
import { afterEach, describe, expect, it, vi } from "vitest";
import { cleanup, render, screen } from "@testing-library/react";
import EventClosedNotice from "./EventClosedNotice";
import { LINE_URL } from "../config/site";

vi.mock("next/link", () => ({ default: ({ children, href, ...props }: React.PropsWithChildren<React.AnchorHTMLAttributes<HTMLAnchorElement>>) => <a href={href} {...props}>{children}</a> }));
afterEach(cleanup);

describe("EventClosedNotice", () => {
  it.each([
    { variant: "single" as const, align: "left" as const, level: 2 as const, text: "本場活動已結束" },
    { variant: "series" as const, align: "center" as const, level: 3 as const, text: "本期場次已結束" },
  ])("shows $variant copy and $align alignment", ({ variant, align, level, text }) => {
    render(<EventClosedNotice id="event-closed" align={align} headingLevel={level} variant={variant} className="extra" />);
    const heading = screen.getByRole("heading", { level });
    expect(heading.textContent).toContain(text);
    expect(heading.id).toBe("event-closed");
    const section = heading.closest("section")!;
    expect(section.getAttribute("aria-labelledby")).toBe("event-closed");
    expect(section.className).toContain(align === "center" ? "text-center" : "text-left");
    expect(section.className).toContain("extra");
    expect(screen.getByRole("link", { name: "預約參觀展間" }).getAttribute("href")).toBe("/visit-us");
    const line = screen.getByRole("link", { name: /LINE 聯絡我們/ });
    expect(line.getAttribute("href")).toBe(LINE_URL);
    expect(line.getAttribute("target")).toBe("_blank");
    expect(line.getAttribute("rel")).toBe("noopener noreferrer");
  });
});
