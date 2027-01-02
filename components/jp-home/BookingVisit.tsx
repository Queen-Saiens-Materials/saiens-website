import { LINE_URL } from "@/config/site";
import TrackedLink from "@/components/TrackedLink";
import { BOOKING_BUTTON_CLASS, BOOKING_TEXT_LINK_CLASS } from "@/components/bookingStyles";

export default function BookingVisitJp() {
  return (
    <section lang="ja" aria-labelledby="home-jp-visit-heading" className="bg-(--light-accent) px-6 py-24 text-(--black) sm:px-10">
      <div className="mx-auto max-w-6xl text-center">
        <h2 id="home-jp-visit-heading" className="font-(family-name:--font-jost) text-3xl font-semibold tracking-tight sm:text-4xl">
          ショールームのご案内
        </h2>
        <p className="mt-6 text-sm leading-relaxed">
          台北・台中・高雄のショールームはすべて予約制です。
        </p>
        <div className="mx-auto mt-8 flex max-w-md flex-col items-stretch gap-3 sm:flex-row sm:items-center sm:justify-center">
          <TrackedLink
            internal
            href="/visit-us-jp"
            event="booking_cta_click"
            props={{ placement: "home_jp", target: "visit_us_jp" }}
            className={`${BOOKING_BUTTON_CLASS} w-full sm:w-fit`}
          >
            ショールームのご案内を見る
          </TrackedLink>
          <TrackedLink
            href={LINE_URL}
            target="_blank"
            rel="noopener noreferrer"
            event="contact_click"
            props={{ placement: "home_jp", target: "line" }}
            className={`${BOOKING_TEXT_LINK_CLASS} w-full sm:w-fit`}
          >
            LINEでお問い合わせ<span className="sr-only">（新しいウィンドウで開きます）</span>
          </TrackedLink>
        </div>
      </div>
    </section>
  );
}
