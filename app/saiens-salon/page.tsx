import type { Metadata } from "next";
import Image from "next/image";
import EventClosedNotice from "@/components/EventClosedNotice";
import { SAIENS_SALON } from "@/config/site";

const TITLE = "這是一場邀請制的VIP私人晚宴，山恩團隊將親自下廚招待各位。";

export const metadata: Metadata = {
  title: `${TITLE} — Saiens`,
  description: TITLE,
  robots: { index: false, follow: true },
};

export default function SaiensSalonPage() {
  return (
    <main className="flex flex-1 flex-col bg-(--black) text-(--white)">
      <section className="relative isolate flex w-full flex-col justify-end gap-8 overflow-hidden px-6 py-10 md:px-12 md:py-14">
        <div className="absolute inset-0 -z-10">
          <Image
            src="/images/0dfd31ff-1d98-4b34-b22c-e80ec694fd09/IMG_6405.jpg"
            alt="Saiens Salon"
            fill
            sizes="100vw"
            className="object-cover"
            priority
          />
          <div className="absolute inset-0 bg-(--black)/50" />
        </div>

        <h1
          className="font-(family-name:--font-jost) text-4xl tracking-tight md:text-6xl"
          style={{ whiteSpace: "pre-wrap" }}
        >
          SAIENS
          <br />
          SALON
        </h1>

        <div className="grid w-full grid-cols-1 gap-8 md:grid-cols-3">
          <div className="flex flex-col gap-1">
            <p className="font-semibold">Schedule</p>
            <p>18:30-19:00 入場交流</p>
            <p>19:00-22:00 流動盛宴</p>
          </div>
          <div className="flex flex-col gap-1">
            <p className="font-semibold">Location</p>
            <p>{SAIENS_SALON.location}</p>
            <p>{SAIENS_SALON.address}</p>
          </div>
          <div className="flex flex-col gap-1">
            <p className="font-semibold">Members</p>
            <p>12人</p>
          </div>
        </div>
      </section>

      <section className="mx-auto flex w-full max-w-3xl flex-col gap-6 px-6 py-16 text-center">
        <div className="flex flex-col items-center gap-2">
          <h2 className="font-(family-name:--font-jost) text-3xl tracking-tight md:text-4xl">
            Welcome to Saiens Salon
          </h2>
          <span
            className="h-px w-56 bg-(--white)/60 md:w-72"
            aria-hidden="true"
          />
        </div>
        <div className="flex flex-col gap-4 text-(--white)/85">
          <p>這是一場邀請制的VIP私人晚宴</p>
          <p>山恩團隊將親自下廚招待各位</p>
          <p className="font-semibold text-(--white)">晚宴無需收費</p>
          <p className="font-semibold text-(--white)">
            請帶一瓶「酒」與參與者分享即可
          </p>
          <p>＊產地、價格、紅／白／氣泡不限，現場備有酒杯、冰桶＊</p>
        </div>
        <blockquote className="mt-6 flex flex-col gap-2 border-t border-(--dark-accent)/30 pt-6 text-(--accent) italic">
          <p>
            &quot;Wine is constant proof that God loves us and loves to see us
            happy.&quot;
          </p>
          <p className="not-italic text-sm">-Benjamin Franklin</p>
        </blockquote>
      </section>

      <section className="relative isolate w-full overflow-hidden">
        <div className="absolute inset-0 -z-10">
          <Image
            src="/images/beb0b35b-4ceb-4712-a1a7-adb4a2828346/_-2.jpg"
            alt="Saiens Salon"
            fill
            sizes="100vw"
            className="object-cover opacity-30"
          />
          <div className="absolute inset-0 bg-(--black)/60" />
        </div>

        <div className="mx-auto flex w-full max-w-xl flex-col gap-8 px-6 py-16">
          <EventClosedNotice
            id="saiens-salon-closed"
            align="left"
            variant="series"
          />
        </div>
      </section>

      <section className="mx-auto flex w-full max-w-2xl flex-col gap-2 px-6 py-16 text-center text-(--white)/85">
        <p>若有任何問題，請不吝致電</p>
        <p>聯絡人：{SAIENS_SALON.contactName}</p>
        <p>聯絡電話：{SAIENS_SALON.contactPhone}</p>
      </section>
    </main>
  );
}
