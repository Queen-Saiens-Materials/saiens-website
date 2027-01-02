import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import { describe, expect, it } from "vitest";
import { remarkFirstArticleImage } from "./first-image";

describe("first article image", () => {
  it("ignores images inside footnote definitions", () => {
    const html = renderToStaticMarkup(createElement(ReactMarkdown, {
      remarkPlugins: [remarkGfm, remarkFirstArticleImage],
      components: {
        img: ({ src, node }) => createElement("img", { src, "data-first": node?.properties?.["data-article-first-image"] ? "yes" : "no" }),
      },
      children: "[^note]: ![Footnote](/footnote.png)\n\n![Visible](/visible.png)\n\nReference[^note]",
    }));
    expect(html).toContain('src="/visible.png" data-first="yes"');
  });
  it("marks the list image before the later paragraph image despite long preceding text", () => {
    const markdown = `${"Long article text. ".repeat(12000)}\n\n- ![A](/a.webp "List title")\n\n![B](/b.webp "Paragraph title")`;
    const html = renderToStaticMarkup(
      createElement(ReactMarkdown, {
        remarkPlugins: [remarkFirstArticleImage],
        components: {
          img: ({ src, title, node }) =>
            createElement("img", { src, title, "data-first": node?.properties?.["data-article-first-image"] ? "yes" : "no" }),
        },
        children: markdown,
      }),
    );

    expect(html).toContain('src="/a.webp" title="List title" data-first="yes"');
    expect(html).toContain('src="/b.webp" title="Paragraph title" data-first="no"');
  });

  it("marks a reference image before a later inline image", () => {
    const html = renderToStaticMarkup(
      createElement(ReactMarkdown, {
        remarkPlugins: [remarkFirstArticleImage],
        components: {
          img: ({ src, node }) =>
            createElement("img", { src, "data-first": node?.properties?.["data-article-first-image"] ? "yes" : "no" }),
        },
        children: "![A][first]\n\n![B](/b.webp)\n\n[first]: /a.webp",
      }),
    );
    expect(html).toContain('src="/a.webp" data-first="yes"');
    expect(html).toContain('src="/b.webp" data-first="no"');
  });
});
