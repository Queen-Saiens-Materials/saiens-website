import type { Metadata } from "next";
import Link from "next/link";
import { BOOKING_BUTTON_CLASS, BOOKING_TEXT_LINK_CLASS } from "@/components/bookingStyles";

export const metadata: Metadata = {
  title: "找不到頁面 | Saiens",
  alternates: { canonical: null },
};

export default function NotFound() {
  return (
    <main className="mx-auto flex w-full max-w-3xl flex-1 flex-col justify-center px-6 py-20 md:py-28">
      <p className="font-(family-name:--font-jost) text-sm tracking-widest text-(--dark-accent-strong)">404</p>
      <h1 className="mt-4 font-(family-name:--font-jost) text-3xl tracking-tight md:text-4xl">找不到這個頁面</h1>
      <p className="mt-6 leading-relaxed text-(--black)">這個網址可能已變更，請從以下連結繼續瀏覽。</p>
      <nav aria-label="繼續瀏覽" className="mt-10 flex flex-wrap items-center gap-x-6 gap-y-3">
        <Link href="/" className={BOOKING_BUTTON_CLASS}>返回首頁</Link>
        <Link href="/news" className={BOOKING_TEXT_LINK_CLASS}>最新消息</Link>
        <Link href="/visit-us" className={BOOKING_TEXT_LINK_CLASS}>展間資訊</Link>
      </nav>
    </main>
  );
}
