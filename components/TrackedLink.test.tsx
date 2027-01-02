// @vitest-environment jsdom
import { afterEach, describe, expect, it, vi } from "vitest";
import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import TrackedLink from "./TrackedLink";

const track = vi.hoisted(() => vi.fn());
vi.mock("@vercel/analytics", () => ({ track }));
vi.mock("next/link", () => ({ default: ({ children, href, ...props }: React.PropsWithChildren<React.AnchorHTMLAttributes<HTMLAnchorElement>>) => <a href={href} data-next-link="true" {...props}>{children}</a> }));
afterEach(() => { cleanup(); track.mockReset(); });

describe("TrackedLink", () => {
  it.each([false, true])("renders the %s branch and tracks one click", (internal) => {
    const onClick = vi.fn((event: React.MouseEvent<HTMLAnchorElement>) => event.preventDefault());
    render(<TrackedLink internal={internal} href={internal ? "/visit-us" : "https://example.com"} event="cta" props={{ name: "visit" }} onClick={onClick} target="_blank">前往</TrackedLink>);
    const link = screen.getByRole("link", { name: "前往" });
    expect(link.getAttribute("href")).toBe(internal ? "/visit-us" : "https://example.com");
    expect(link.getAttribute("target")).toBe("_blank");
    expect(link.hasAttribute("data-next-link")).toBe(internal);
    fireEvent.click(link);
    expect(track).toHaveBeenCalledExactlyOnceWith("cta", { name: "visit" });
    expect(onClick).toHaveBeenCalledOnce();
  });

  it("still runs caller click when analytics throws", () => {
    track.mockImplementation(() => { throw new Error("analytics unavailable"); });
    const onClick = vi.fn((event: React.MouseEvent<HTMLAnchorElement>) => event.preventDefault());
    render(<TrackedLink event="cta" href="https://example.com" onClick={onClick}>前往</TrackedLink>);
    expect(() => fireEvent.click(screen.getByRole("link"))).not.toThrow();
    expect(onClick).toHaveBeenCalledOnce();
  });
});
