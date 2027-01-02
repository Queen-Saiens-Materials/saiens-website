import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { getPost, getPosts } from "@/lib/posts";
import ArticleBody from "@/components/ArticleBody";
import { articleDescription } from "@/lib/seo/description";
import { socialMetadata, SITE_NAME } from "@/lib/seo/social";
import { localeAlternates } from "@/lib/seo/alternates";
import { pairedArticlePaths } from "@/lib/seo/article-pairs";
import { blogPostingJsonLd, organizationJsonLd, SITE_LOGO } from "@/lib/seo/jsonld";
import { SOCIAL_LINKS } from "@/config/site";
import JsonLd from "@/components/JsonLd";
import TrackedLink from "@/components/TrackedLink";
import { BOOKING_BUTTON_CLASS, BOOKING_TEXT_LINK_CLASS } from "@/components/bookingStyles";

const REGION = "jp";

export const dynamicParams = false;

interface PageParams {
  slug: string;
}

interface PageProps {
  params: Promise<PageParams>;
}

function formatDate(dateString: string): string {
  const date = new Date(dateString);
  if (Number.isNaN(date.getTime())) return dateString;
  return date.toLocaleDateString("ja-JP", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });
}

export function generateStaticParams(): PageParams[] {
  return getPosts(REGION).map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({
  params,
}: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const post = getPost(REGION, slug);

  if (!post) {
    notFound();
  }

  const title = `${post.title} | Saiens`;
  const description = articleDescription(post.title, post.excerpt, post.body ?? "");
  const pairedPaths = pairedArticlePaths("jp", slug);
  return {
    title,
    description,
    ...(pairedPaths ? { alternates: localeAlternates(pairedPaths, "ja") } : {}),
    ...socialMetadata({ title, description, image: post.thumbnail, type: "article", publishedTime: post.date, locale: "ja_JP" }),
  };
}

export default async function JpNewsArticlePage({ params }: PageProps) {
  const { slug } = await params;
  const post = getPost(REGION, slug);

  if (!post) {
    notFound();
  }

  return (
    <main lang="ja" className="mx-auto flex w-full max-w-3xl flex-1 flex-col gap-8 px-6 py-16 md:py-24">
      <JsonLd
        data={blogPostingJsonLd({
          title: post.title,
          date: post.date,
          thumbnail: post.thumbnail,
          path: `/jp/news/${slug}`,
          language: "ja",
          organization: organizationJsonLd({ name: SITE_NAME, logo: SITE_LOGO, socialLinks: SOCIAL_LINKS }),
        })}
      />
      <Link
        href="/jp/news"
        className="text-sm text-(--dark-accent-strong) transition-colors hover:text-(--foreground)"
      >
        ← 記事一覧に戻る
      </Link>

      <header className="flex flex-col gap-3 border-b border-(--accent) pb-8">
        <time
          dateTime={post.date}
          className="text-xs uppercase tracking-wide text-(--dark-accent-strong)"
        >
          {formatDate(post.date)}
        </time>
        <h1 className="font-(family-name:--font-jost) text-3xl leading-tight tracking-tight md:text-4xl">
          {post.title}
        </h1>
      </header>

      <ArticleBody markdown={post.body ?? ""} />

      <section aria-labelledby="article-visit-jp-heading" className="border-t border-(--accent) pt-8">
        <h2 id="article-visit-jp-heading" className="font-(family-name:--font-jost) text-xl font-medium tracking-tight">
          ショールームで実物をご覧ください
        </h2>
        <p className="mt-4 text-sm leading-relaxed text-(--black)">
          台北・台中・高雄の3つのショールームはすべて予約制です。
        </p>
        <div className="mt-8 flex flex-col items-stretch gap-3 sm:flex-row sm:items-center">
          <TrackedLink
            internal
            href="/visit-us-jp"
            event="booking_cta_click"
            props={{ placement: "article_end_jp", target: "visit_us_jp" }}
            className={`${BOOKING_BUTTON_CLASS} w-full sm:w-fit`}
          >
            ショールームのご案内を見る
          </TrackedLink>
          <Link href="/jp/news" className={`${BOOKING_TEXT_LINK_CLASS} w-full sm:w-fit`}>
            ニュース一覧へ戻る
          </Link>
        </div>
      </section>
    </main>
  );
}
