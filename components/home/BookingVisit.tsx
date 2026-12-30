import { LINE_URL } from "@/config/site";
import TrackedLink from "@/components/TrackedLink";
import { BOOKING_BUTTON_CLASS, BOOKING_TEXT_LINK_CLASS } from "@/components/bookingStyles";

export default function BookingVisit() {
  return (
    <section aria-labelledby="home-visit-heading" className="bg-(--light-accent) px-6 py-24 text-(--black) sm:px-10">
      <div className="mx-auto max-w-6xl text-center">
        <h2 id="home-visit-heading" className="font-(family-name:--font-jost) text-3xl font-semibold tracking-tight sm:text-4xl">
          Visit Us
        </h2>
        <p className="mt-6 text-sm leading-relaxed">
          台北、台中、高雄展間皆採預約制。
        </p>
        <div className="mx-auto mt-8 flex max-w-md flex-col items-stretch gap-3 sm:flex-row sm:items-center sm:justify-center">
          <TrackedLink
            internal
            href="/visit-us"
            event="booking_cta_click"
            props={{ placement: "home", target: "visit_us" }}
            className={`${BOOKING_BUTTON_CLASS} w-full sm:w-fit`}
          >
            預約參觀展間
          </TrackedLink>
          <TrackedLink
            href={LINE_URL}
            target="_blank"
            rel="noopener noreferrer"
            event="booking_cta_click"
            props={{ placement: "home", target: "line" }}
            className={`${BOOKING_TEXT_LINK_CLASS} w-full sm:w-fit`}
          >
            LINE 聯絡我們<span className="sr-only">（另開新視窗）</span>
          </TrackedLink>
        </div>
      </div>
    </section>
  );
}
