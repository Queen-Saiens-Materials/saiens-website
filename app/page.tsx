import type { Metadata } from "next";
import { pairedPageAlternates } from "@/lib/seo/page-pairs";
import { HOME_DESCRIPTION, SITE_NAME, socialMetadata } from "@/lib/seo/social";
import JsonLd from "@/components/JsonLd";
import { SOCIAL_LINKS } from "@/config/site";
import { organizationJsonLd, webSiteJsonLd, SITE_LOGO } from "@/lib/seo/jsonld";
import HeroBanner from "@/components/HeroBanner";
import { existingMobileVideoSrc } from "@/lib/hero-video/server";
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
  alternates: pairedPageAlternates("/"),
  title,
  description: HOME_DESCRIPTION,
  ...socialMetadata({ title, description: HOME_DESCRIPTION }),
};

export default function Home() {
  return (
    <main className="flex flex-1 flex-col">
      <JsonLd
        data={[
          organizationJsonLd({ name: SITE_NAME, logo: SITE_LOGO, socialLinks: SOCIAL_LINKS }),
          webSiteJsonLd(SITE_NAME),
        ]}
      />
      <HeroBanner
        videoSrc={content.heroBanner.videoSrc}
        mobileVideoSrc={existingMobileVideoSrc(content.heroBanner.videoSrc)}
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
