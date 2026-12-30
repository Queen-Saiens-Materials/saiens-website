import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { getPost, getPosts } from "@/lib/posts";
import ArticleBody from "@/components/ArticleBody";
import { articleDescription } from "@/lib/seo/description";
import { socialMetadata } from "@/lib/seo/social";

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
    return { title: "記事が見つかりません | Saiens" };
  }

  const title = `${post.title} | Saiens`;
  const description = articleDescription(post.title, post.excerpt, post.body ?? "");
  return {
    title,
    description,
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
    <main className="mx-auto flex w-full max-w-3xl flex-1 flex-col gap-8 px-6 py-16 md:py-24">
      <Link
        href="/jp/news"
        className="text-sm text-(--dark-accent) transition-colors hover:text-(--foreground)"
      >
        ← 記事一覧に戻る
      </Link>

      <header className="flex flex-col gap-3 border-b border-(--accent) pb-8">
        <time
          dateTime={post.date}
          className="text-xs uppercase tracking-wide text-(--dark-accent)"
        >
          {formatDate(post.date)}
        </time>
        <h1 className="font-(family-name:--font-jost) text-3xl leading-tight tracking-tight md:text-4xl">
          {post.title}
        </h1>
      </header>

      <ArticleBody markdown={post.body ?? ""} />
    </main>
  );
}
