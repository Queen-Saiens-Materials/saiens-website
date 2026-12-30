import type { Metadata } from "next";
import { HOME_DESCRIPTION, socialMetadata } from "@/lib/seo/social";
import HeroBanner from "@/components/HeroBanner";
import Hero from "@/components/home/Hero";
import OneStopService from "@/components/home/OneStopService";
import ProductShowcase from "@/components/home/ProductShowcase";
import BrandCards from "@/components/home/BrandCards";
import TrustBand from "@/components/home/TrustBand";
import QualityAssurance from "@/components/home/QualityAssurance";
import CleaningIntro from "@/components/home/CleaningIntro";
import Maintenance from "@/components/home/Maintenance";
import News from "@/components/home/News";
import BookingVisit from "@/components/home/BookingVisit";
import content from "@/content/pages/home-tw.json";

const title = "Saiens 山恩｜石英石檯面・台北、台中、高雄展間";

export const metadata: Metadata = {
  title,
  description: HOME_DESCRIPTION,
  ...socialMetadata({ title, description: HOME_DESCRIPTION }),
};

export default function Home() {
  return (
    <main className="flex flex-1 flex-col">
      <HeroBanner
        videoSrc={content.heroBanner.videoSrc}
        posterSrc={content.heroBanner.posterSrc}
      />
      <Hero />
      <OneStopService />
      <ProductShowcase />
      <BrandCards />
      <TrustBand />
      <QualityAssurance />
      <CleaningIntro />
      <Maintenance />
      <News />
      <BookingVisit />
    </main>
  );
}
