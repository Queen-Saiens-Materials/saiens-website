import type { Metadata } from "next";
import { pairedPageAlternates } from "@/lib/seo/page-pairs";
import Image from "next/image";
import { SOCIAL_LINKS, LINE_URL, SHOWROOMS } from "@/config/site";
import TrackedLink from "@/components/TrackedLink";
import { BOOKING_BUTTON_CLASS, BOOKING_TEXT_LINK_CLASS } from "@/components/bookingStyles";
import JsonLd from "@/components/JsonLd";
import { organizationJsonLd, showroomsJsonLd, SITE_LOGO } from "@/lib/seo/jsonld";
import { SITE_NAME, socialMetadata } from "@/lib/seo/social";

const title = "展間資訊｜台北、台中、高雄（預約制）｜Saiens 山恩";
const description = "Saiens 山恩在台北市南港區、台中市南屯區與高雄市左營區設有展間，三處皆採預約制。可在本頁查看各展間的地址、開放時間與地圖連結，安排參觀。";

export const metadata: Metadata = {
  alternates: pairedPageAlternates("/visit-us"),
  title,
  description,
  ...socialMetadata({ title, description }),
};

const LINK_CLASS =
  "underline underline-offset-4 transition-colors hover:text-(--dark-accent)";

const MARQUEE_ITEMS = Array.from({ length: 16 }, (_, i) => i);

// Display order matches the original site's side-by-side arch layout:
// Taichung (left) / Taipei (center, larger) / Kaohsiung (right).
const DISPLAY_ORDER = [1, 0, 2];

export default function VisitUsPage() {
  return (
    <main className="flex flex-1 flex-col pb-8">
      <JsonLd
        data={showroomsJsonLd(
          SHOWROOMS,
          organizationJsonLd({ name: SITE_NAME, logo: SITE_LOGO, socialLinks: SOCIAL_LINKS }),
        )}
      />
      <section aria-labelledby="visit-us-heading" className="px-6 pt-12 text-center">
        <h1 id="visit-us-heading" className="font-(family-name:--font-jost) text-3xl font-semibold tracking-tight sm:text-4xl">
          展間資訊
        </h1>
        <p className="mt-6 text-sm leading-relaxed text-(--black)">
          <span className="block sm:inline">三個展間皆採預約制，</span>
          <span className="block sm:inline">請先透過官方 LINE 與我們約定時間。</span>
        </p>
        <div className="mx-auto mt-8 flex max-w-md flex-col items-center gap-3">
          <TrackedLink
            href={LINE_URL}
            target="_blank"
            rel="noopener noreferrer"
            event="booking_cta_click"
            props={{ placement: "visit_us_hero", target: "line" }}
            className={BOOKING_BUTTON_CLASS}
          >
            LINE 預約參觀<span className="sr-only">（另開新視窗）</span>
          </TrackedLink>
          <p className="flex flex-wrap items-center justify-center gap-1 text-sm">
            <span>其他問題：</span>
            <span className="inline-flex items-center whitespace-nowrap">
              <TrackedLink
                href={LINE_URL}
                target="_blank"
                rel="noopener noreferrer"
                event="contact_click"
                props={{ placement: "visit_us_hero", target: "line" }}
                className={`${BOOKING_TEXT_LINK_CLASS} px-2`}
              >
                Customer service<span className="sr-only">（另開新視窗）</span>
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
    <section className="relative mt-10 overflow-hidden bg-(--black) py-20 text-(--white)">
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
                <pre className="whitespace-pre-wrap font-(family-name:--font-noto-tc) text-base leading-relaxed">
                  <code>
                    <a
                      href={showroom.mapUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={LINK_CLASS}
                    >
                      {showroom.address}
                    </a>
                    {"\n"}
                    <a href={showroom.telHref} className={LINK_CLASS}>
                      {showroom.telLabel}
                    </a>
                  </code>
                </pre>
                <pre className="whitespace-pre-wrap font-(family-name:--font-noto-tc) text-base leading-relaxed">
                  <code>{showroom.hours.join("\n")}</code>
                </pre>
                <TrackedLink
                  href={LINE_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  event="booking_cta_click"
                  props={{ placement: `visit_us_showroom_${showroom.city.toLowerCase()}`, target: "line" }}
                  className={`${BOOKING_TEXT_LINK_CLASS} self-center text-(--white) transition-colors hover:text-(--dark-accent)`}
                >
                  LINE 預約<span className="sr-only">（{showroom.label.split(" ")[0]}，另開新視窗）</span>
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
