import Link from "next/link";

import type { ConceptPost } from "@/lib/concept/contentModel";
import { getConceptPostDate } from "@/lib/concept/postDate";

import FocusedImage from "../FocusedImage";
import { newsContent, newsImageCrop } from "../content";

const MAIN_IMAGE_SIZES =
  "(max-width: 1023px) 100vw, (max-width: 1200px) 50vw, 600px";
const SMALL_IMAGE_SIZES =
  "(max-width: 1023px) 50vw, (max-width: 1200px) 25vw, 300px";

function NewsImage({ post, main }: { post: ConceptPost; main: boolean }) {
  if (!post.thumbnail) {
    return <span className="cx-news-media cx-news-image-fallback" />;
  }
  return (
    <FocusedImage
      image={{
        src: post.thumbnail,
        alt: "",
        width: 1,
        height: 1,
        crop: newsImageCrop,
      }}
      decorative
      crop={{
        desktop: {
          ...newsImageCrop.desktop,
          aspect: main ? "4 / 3" : "4 / 5",
        },
        mobile: { ...newsImageCrop.desktop, aspect: "4 / 5" },
      }}
      className="cx-news-media cx-reveal-mask"
      sizes={main ? MAIN_IMAGE_SIZES : SMALL_IMAGE_SIZES}
    />
  );
}

function NewsCard({
  post,
  main = false,
}: {
  post: ConceptPost;
  main?: boolean;
}) {
  const displayDate = getConceptPostDate(post.date);
  if (!displayDate.dateTime) {
    console.warn(
      `[concept] 文章「${post.slug}」的 date「${post.date}」格式無法解析，已顯示原文字`
    );
  }
  return (
    <Link prefetch={false}
      className={`cx-news-card${main ? " cx-news-card-main" : ""}`}
      href={`/news/${post.slug}`}
    >
      <NewsImage post={post} main={main} />
      <div className="cx-news-card-copy">
        <time
          {...(displayDate.dateTime
            ? { dateTime: displayDate.dateTime }
            : {})}
        >
          {displayDate.label}
        </time>
        <h3 className="cx-news-card-title">{post.title}</h3>
      </div>
    </Link>
  );
}

export default function NewsSection({ posts }: { posts: ConceptPost[] }) {
  if (posts.length === 0) return null;
  return (
    <section className="cx-news" id="news" aria-labelledby="cx-news-title">
      <div className="cx-container cx-news-heading">
        <p className="cx-eyebrow">News</p>
        <h2 id="cx-news-title">
          <span>{newsContent.headingLine1}</span>
          <span>{newsContent.headingLine2}</span>
        </h2>
        <p className="cx-news-subhead">{newsContent.subhead}</p>
      </div>
      <div className="cx-container cx-news-grid">
        <NewsCard post={posts[0]} main />
        <div className="cx-news-side">
          {posts.slice(1, 3).map((post) => (
            <NewsCard post={post} key={post.slug} />
          ))}
        </div>
      </div>
      <div className="cx-container cx-news-link">
        <Link className="cx-text-link" href="/news" prefetch={false}>
          看全部文章 ›
        </Link>
      </div>
    </section>
  );
}
