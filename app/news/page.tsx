import type { Metadata } from "next";
import { pairedPageAlternates } from "@/lib/seo/page-pairs";
import { getPosts } from "@/lib/posts";
import BlogCard from "@/components/BlogCard";
import { socialMetadata } from "@/lib/seo/social";

const REGION = "tw";
const title = "最新消息 | Saiens";
const description = "Saiens 最新消息、活動與產品報導。";

export const metadata: Metadata = {
  alternates: pairedPageAlternates("/news"),
  title,
  description,
  ...socialMetadata({ title, description }),
};

export default function NewsPage() {
  const posts = getPosts(REGION);

  return (
    <main className="mx-auto flex w-full max-w-6xl flex-1 flex-col gap-12 px-6 py-16 md:py-24">
      <header className="flex flex-col gap-3">
        <h1 className="font-(family-name:--font-jost) text-3xl tracking-tight md:text-4xl">
          最新消息
        </h1>
      </header>

      {posts.length > 0 ? (
        <div className="grid grid-cols-1 gap-x-8 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
          {posts.map((post, index) => (
            <BlogCard key={post.slug} post={post} eager={index < 3} />
          ))}
        </div>
      ) : (
        <p className="text-(--dark-accent-strong)">目前尚無文章。</p>
      )}
    </main>
  );
}
