// @vitest-environment jsdom
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { cleanup, render, screen } from "@testing-library/react";
import ArticleBody from "./ArticleBody";

const state = vi.hoisted(() => ({ publicDir: "" }));
vi.mock("../lib/article-images/dimensions", async (importOriginal) => {
  const original = await importOriginal<typeof import("../lib/article-images/dimensions")>();
  return { ...original, getArticleImage: (src: string) => original.getArticleImage(src, state.publicDir) };
});
vi.mock("next/image", () => ({ default: ({ src, alt, title, preload, loading }: { src: string; alt: string; title?: string; preload?: boolean; loading?: string }) =>
  <img src={src} alt={alt} title={title} data-optimized="true" data-preload={String(Boolean(preload))} loading={loading as "lazy" | undefined} /> }));

beforeEach(() => {
  state.publicDir = fs.mkdtempSync(path.join(os.tmpdir(), "article-body-"));
  fs.writeFileSync(path.join(state.publicDir, "first.png"), Buffer.from("iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mP8/x8AAusB9Y9eZn0AAAAASUVORK5CYII=", "base64"));
  fs.copyFileSync(path.join(state.publicDir, "first.png"), path.join(state.publicDir, "second.PNG"));
  fs.copyFileSync(path.join(state.publicDir, "first.png"), path.join(state.publicDir, "mismatch.webp"));
  fs.copyFileSync(path.join(state.publicDir, "first.png"), path.join(state.publicDir, "extensionless"));
});
afterEach(() => { cleanup(); fs.rmSync(state.publicDir, { recursive: true, force: true }); vi.restoreAllMocks(); });

describe("ArticleBody images", () => {
  it("preloads the first local raster and lazily loads the rest while preserving alt and title", () => {
    render(<ArticleBody markdown={'![首圖](/first.png "首圖標題")\n\n![次圖](/second.PNG "次圖標題")'} />);
    const first = screen.getByRole("img", { name: "首圖" });
    const second = screen.getByRole("img", { name: "次圖" });
    expect(first.getAttribute("data-optimized")).toBe("true");
    expect(first.getAttribute("data-preload")).toBe("true");
    expect(first.getAttribute("title")).toBe("首圖標題");
    expect(second.getAttribute("data-optimized")).toBe("true");
    expect(second.getAttribute("data-preload")).toBe("false");
    expect(second.getAttribute("loading")).toBe("lazy");
    expect(second.getAttribute("title")).toBe("次圖標題");
  });

  it.each(["https://example.com/a.png", "/missing.png", "/icon.svg", "/extensionless"])("uses a native image for %s", (src) => {
    vi.spyOn(console, "warn").mockImplementation(() => {});
    render(<ArticleBody markdown={`![圖說](${src} "圖片標題")`} />);
    const image = screen.getByRole("img", { name: "圖說" });
    expect(image.hasAttribute("data-optimized")).toBe(false);
    expect(image.getAttribute("title")).toBe("圖片標題");
  });

  it("optimizes a supported raster even when its extension differs from its contents", () => {
    render(<ArticleBody markdown={'![圖說](/mismatch.webp "圖片標題")'} />);
    const image = screen.getByRole("img", { name: "圖說" });
    expect(image.getAttribute("data-optimized")).toBe("true");
    expect(image.getAttribute("data-preload")).toBe("true");
    expect(image.getAttribute("title")).toBe("圖片標題");
  });
});
