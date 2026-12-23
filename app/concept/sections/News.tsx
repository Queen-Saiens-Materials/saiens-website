import Image from "next/image";
import Link from "next/link";

import type { BlogPost } from "@/lib/posts";
import { formatConceptPostDate } from "@/lib/concept/postDate";

import { newsContent } from "../content";

const MAIN_IMAGE_SIZES =
  "(max-width: 1023px) 100vw, (max-width: 1200px) 52vw, 620px";
const SMALL_IMAGE_SIZES =
  "(max-width: 1023px) 100vw, (max-width: 1200px) 18vw, 200px";

function NewsImage({ post, main }: { post: BlogPost; main: boolean }) {
  return (
    <span className="cx-news-media cx-reveal-mask" aria-hidden="true">
      {post.thumbnail ? (
        <Image
          src={post.thumbnail}
          alt=""
          fill
          sizes={main ? MAIN_IMAGE_SIZES : SMALL_IMAGE_SIZES}
        />
      ) : (
        <span className="cx-news-image-fallback" />
      )}
    </span>
  );
}

function NewsCard({ post, main = false }: { post: BlogPost; main?: boolean }) {
  return (
    <Link
      className={`cx-news-card${main ? " cx-news-card-main" : ""}`}
      href={`/news/${post.slug}`}
    >
      <NewsImage post={post} main={main} />
      <div className="cx-news-card-copy">
        <time dateTime={post.date}>{formatConceptPostDate(post.date)}</time>
        <h3 className="cx-news-card-title">{post.title}</h3>
      </div>
    </Link>
  );
}

export default function NewsSection({ posts }: { posts: BlogPost[] }) {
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
        <Link className="cx-text-link" href="/news">
          看全部文章 ›
        </Link>
      </div>
    </section>
  );
}
