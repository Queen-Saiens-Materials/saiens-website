import type { Metadata } from "next";
import { pairedPageAlternates } from "@/lib/seo/page-pairs";
import Image from "next/image";
import { LINE_URL, SHOWROOMS_JA as SHOWROOMS } from "@/config/site";
import { socialMetadata } from "@/lib/seo/social";
import TrackedLink from "@/components/TrackedLink";
import { BOOKING_BUTTON_CLASS, BOOKING_TEXT_LINK_CLASS } from "@/components/bookingStyles";

const title = "ショールーム案内｜台北・台中・高雄（予約制）｜Saiens 山恩";
const description = "Saiens 山恩のショールームは台北市南港区、台中市南屯区、高雄市左営区にあり、いずれも予約制です。各ショールームの所在地、営業時間、地図をご確認のうえ、ご来場の予定をお立てください。";

export const metadata: Metadata = {
  alternates: pairedPageAlternates("/visit-us-jp"),
  title,
  description,
  ...socialMetadata({ title, description, locale: "ja_JP" }),
};

const LINK_CLASS =
  "underline underline-offset-4 transition-colors hover:text-(--dark-accent)";

const MARQUEE_ITEMS = Array.from({ length: 16 }, (_, i) => i);

// Display order matches the original site's side-by-side arch layout:
// Taichung (left) / Taipei (center, larger) / Kaohsiung (right).
const DISPLAY_ORDER = [1, 0, 2];

export default function VisitUsJpPage() {
  return (
    <main lang="ja" className="flex flex-1 flex-col pb-8">
      <section aria-labelledby="visit-us-jp-heading" className="px-6 pt-12 text-center">
        <h1 id="visit-us-jp-heading" className="font-(family-name:--font-jost) text-3xl font-semibold tracking-tight sm:text-4xl">
          ショールームのご案内
        </h1>
        <p className="mt-6 text-sm leading-relaxed text-(--black)">
          3つのショールームはすべて予約制です。公式LINEよりご予約ください。
        </p>
        <div className="mx-auto mt-8 flex max-w-md flex-col items-center gap-3">
          <TrackedLink
            href={LINE_URL}
            target="_blank"
            rel="noopener noreferrer"
            event="booking_cta_click"
            props={{ placement: "visit_us_jp_hero", target: "line" }}
            className={`${BOOKING_BUTTON_CLASS} w-full sm:w-fit`}
          >
            LINEで見学を予約する<span className="sr-only">（新しいウィンドウで開きます）</span>
          </TrackedLink>
          <p className="flex flex-wrap items-center justify-center gap-1 text-sm">
            <span>その他のお問い合わせ：</span>
            <span className="inline-flex items-center whitespace-nowrap">
              <TrackedLink
                href={LINE_URL}
                target="_blank"
                rel="noopener noreferrer"
                event="contact_click"
                props={{ placement: "visit_us_jp_hero", target: "line" }}
                className={`${BOOKING_TEXT_LINK_CLASS} px-2`}
              >
                Customer service<span className="sr-only">（新しいウィンドウで開きます）</span>
              </TrackedLink>
              <span aria-hidden="true">/</span>
              <a href="mailto:service@saiens.tw" className={`${BOOKING_TEXT_LINK_CLASS} px-2`}>
                Email us
              </a>
            </span>
          </p>
        </div>
      </section>

      <ShowroomSection />
    </main>
  );
}

function ShowroomSection() {
  return (
    <section aria-label="ショールーム所在地" className="relative mt-10 overflow-hidden bg-(--black) py-20 text-(--white)">
      <MarqueeBand />

      <div className="relative z-10 mx-auto flex max-w-6xl flex-col items-center gap-20 px-6 md:flex-row md:items-start md:justify-center md:gap-6">
        {DISPLAY_ORDER.map((index) => {
          const showroom = SHOWROOMS[index];
          const isTaipei = showroom.city === "TAIPEI";

          return (
            <div
              key={showroom.city}
              className={`flex flex-col items-center text-center ${
                isTaipei ? "md:-mt-12 md:w-80" : "md:mt-10 md:w-64"
              }`}
            >
              <div
                className={`relative aspect-[3/4] w-56 overflow-hidden rounded-t-full bg-(--light-accent) ${
                  isTaipei ? "md:w-72" : "md:w-56"
                }`}
              >
                <Image
                  src={showroom.image.src}
                  alt={showroom.image.alt}
                  fill
                  sizes="(max-width: 768px) 224px, 288px"
                  priority={isTaipei}
                  className="object-cover"
                />
              </div>

              <div className="mx-auto mt-8 flex w-full max-w-xs flex-col gap-4">
                <h2 className="font-(family-name:--font-jost) text-4xl tracking-tight md:text-5xl">
                  {showroom.city}
                </h2>
                <h3 className="font-(family-name:--font-jost) text-lg text-(--dark-accent)">
                  {showroom.label}
                </h3>
                <p className="whitespace-pre-wrap font-(family-name:--font-noto-tc) text-base leading-relaxed">
                  <a
                    href={showroom.mapUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={LINK_CLASS}
                  >
                    {showroom.address}
                  </a>
                  <br />
                  {showroom.details.map((line, i) => (
                    <span key={line}>
                      {line}
                      {i < showroom.details.length - 1 ? <br /> : null}
                    </span>
                  ))}
                </p>
                <TrackedLink
                  href={LINE_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  event="booking_cta_click"
                  props={{ placement: `visit_us_jp_showroom_${showroom.city.toLowerCase()}`, target: "line" }}
                  className={`${BOOKING_TEXT_LINK_CLASS} self-center text-(--white) transition-colors hover:text-(--dark-accent)`}
                >
                  LINEで予約<span className="sr-only">（{showroom.label}、新しいウィンドウで開きます）</span>
                </TrackedLink>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}

function MarqueeBand() {
  return (
    <div className="pointer-events-none absolute inset-x-0 top-14 z-0 overflow-hidden whitespace-nowrap py-4 text-(--white) md:top-20">
      <style>{`
        @keyframes visit-us-marquee {
          from { transform: translateX(0); }
          to { transform: translateX(-50%); }
        }
      `}</style>
      <div
        className="inline-flex will-change-transform"
        style={{ animation: "visit-us-marquee 30s linear infinite" }}
        aria-hidden
      >
        {MARQUEE_ITEMS.map((i) => (
          <span
            key={i}
            className="px-8 font-(family-name:--font-jost) text-2xl uppercase tracking-widest opacity-60"
          >
            #VISIT US
          </span>
        ))}
      </div>
      <span className="sr-only">#VISIT US</span>
    </div>
  );
}
