import "@/app/sqs-article.css";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import Image from "next/image";
import { getArticleImage } from "@/lib/article-images/dimensions";
import { remarkFirstArticleImage } from "@/lib/article-images/first-image";

interface ArticleBodyProps {
  markdown: string;
}

/**
 * Renders migrated blog article bodies (content/blog/**\/*.mdx, converted
 * from the original Squarespace bodyHtml by scripts/convert-posts-to-mdx.mjs).
 * Layout/typography is handled by app/sqs-article.css, scoped under the
 * .sqs-article-body class used here — the row/col/gallery-grid rules in
 * that file are now inert (the source markup no longer has those classes
 * post-conversion) but the paragraph/heading/image/blockquote rules still
 * apply to react-markdown's plain output.
 */
export default function ArticleBody({ markdown }: ArticleBodyProps) {
  if (!markdown) return null;
  return (
    <div className="sqs-article-body">
      <ReactMarkdown
        remarkPlugins={[remarkGfm, remarkFirstArticleImage]}
        components={{
          img: ({ src, alt, title, node }) => {
            const first = node?.properties?.["data-article-first-image"] === true;
            const imageSrc = typeof src === "string" ? src : undefined;
            const image = getArticleImage(imageSrc ?? "");

            if (imageSrc && image.optimizable && image.width && image.height) {
              return (
                <Image
                  src={imageSrc}
                  alt={alt ?? ""}
                  title={title}
                  width={image.width}
                  height={image.height}
                  sizes={`(max-width: 767px) 100vw, ${Math.min(image.width, 720)}px`}
                  preload={first}
                  loading={first ? undefined : "lazy"}
                />
              );
            }

            return (
              // External, unsupported, or unreadable images use a native element.
              // eslint-disable-next-line @next/next/no-img-element
              <img
                src={imageSrc}
                alt={alt ?? ""}
                title={title}
                width={image.width}
                height={image.height}
                loading={first ? undefined : "lazy"}
                decoding="async"
              />
            );
          },
        }}
      >
        {markdown}
      </ReactMarkdown>
    </div>
  );
}
