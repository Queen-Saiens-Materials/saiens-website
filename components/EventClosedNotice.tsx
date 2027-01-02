import Link from "next/link";
import { BOOKING_TEXT_LINK_CLASS } from "@/components/bookingStyles";
import { LINE_URL } from "@/config/site";

type EventClosedNoticeProps = {
  id: string;
  align: "left" | "center";
  headingLevel?: 2 | 3;
  variant?: "single" | "series";
  className?: string;
};

export default function EventClosedNotice({
  id,
  align,
  headingLevel = 2,
  variant = "single",
  className = "",
}: EventClosedNoticeProps) {
  const Heading = headingLevel === 2 ? "h2" : "h3";
  const linkClass = `${BOOKING_TEXT_LINK_CLASS} text-(--white)`;

  return (
    <section
      aria-labelledby={id}
      className={`flex w-full flex-col gap-5 text-(--white) ${
        align === "center"
          ? "items-center text-center"
          : "items-start text-left"
      } ${className}`}
    >
      <Heading
        id={id}
        className="text-balance font-(family-name:--font-jost) text-2xl tracking-tight md:text-3xl"
      >
        {variant === "series"
          ? "本期場次已結束。"
          : "本場活動已結束，感謝您的參與。"}
      </Heading>
      <p>想了解山恩的材料，歡迎預約參觀展間或透過官方 LINE 與我們聯絡。</p>
      <div
        className={`flex flex-wrap items-center gap-x-6 gap-y-2 ${
          align === "center" ? "justify-center" : "justify-start"
        }`}
      >
        <Link href="/visit-us" className={linkClass}>
          預約參觀展間
        </Link>
        <a
          href={LINE_URL}
          target="_blank"
          rel="noopener noreferrer"
          className={linkClass}
        >
          LINE 聯絡我們<span className="sr-only">（另開新視窗）</span>
        </a>
      </div>
    </section>
  );
}
