import type { Metadata } from "next";
import Image from "next/image";
import EventClosedNotice from "@/components/EventClosedNotice";

const TITLE = "Fluid Living Register Page";

export const metadata: Metadata = {
  title: `${TITLE} — Saiens`,
  description: "流動的生活 Fluid Living — 遠雄建設 x Saiens 山恩 x Gili 集力門",
  robots: { index: false, follow: true },
};

// Layout matches the live page (www.saiens.group/fluid-living-registration):
// a single full-bleed section with the blue -> grey -> warm gradient
// background image, and all content (hero text + event notice)
// left-aligned in one column over it.
export default function FluidLivingRegistrationPage() {
  return (
    <main className="relative flex w-full flex-1 flex-col overflow-hidden bg-(--black) text-(--white)">
      <div className="absolute inset-0">
        <Image
          src="/images/62824d7d-20f1-43b7-8558-b39a423977a6/2026+___.png"
          alt=""
          fill
          sizes="100vw"
          className="object-cover"
          priority
        />
      </div>

      <div className="relative z-10 flex w-full flex-col items-start gap-3 px-8 py-16 md:px-16 md:py-24">
        <h1 className="font-(family-name:--font-jost) text-4xl tracking-tight md:text-6xl">
          FLUID LIVING
        </h1>
        <p className="text-lg tracking-wide">流動的生活</p>
        <p className="text-sm font-bold italic">
          Farglory Land 遠雄建設 x Saiens 山恩 x Gili 集力門
        </p>

        <EventClosedNotice
          id="fluid-living-registration-closed"
          align="left"
          className="mt-8 max-w-md bg-(--black)/85 px-6 py-8"
        />
      </div>
    </main>
  );
}
