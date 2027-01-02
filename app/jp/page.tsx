import type { Metadata } from "next";
import { pairedPageAlternates } from "@/lib/seo/page-pairs";
import { getPosts } from "@/lib/posts";
import HeroBanner from "@/components/HeroBanner";
import { existingMobileVideoSrc } from "@/lib/hero-video/server";
import Hero from "@/components/jp-home/Hero";
import Products from "@/components/jp-home/Products";
import Process from "@/components/jp-home/Process";
import Brands from "@/components/jp-home/Brands";
import BrandPromise from "@/components/jp-home/BrandPromise";
import QualityGuarantee from "@/components/jp-home/QualityGuarantee";
import Certifications from "@/components/jp-home/Certifications";
import Cleaning from "@/components/jp-home/Cleaning";
import News from "@/components/jp-home/News";
import BookingVisitJp from "@/components/jp-home/BookingVisit";
import content from "@/content/pages/home-jp.json";

export const metadata: Metadata = {
  alternates: pairedPageAlternates("/jp"),
  title: "Saiens | すべての家と家族に祝福を",
  description:
    "Saiens（山恩グループ）は、トップクラスのマテリアルサイエンス統合企業を目指しています。科学と美学を融合させた卓越したマテリアルをご紹介します。",
};

export default async function JpHomePage(): Promise<React.JSX.Element> {
  const posts = getPosts("jp");

  return (
    <main className="flex flex-1 flex-col">
      <HeroBanner
        videoSrc={content.heroBanner.videoSrc}
        mobileVideoSrc={existingMobileVideoSrc(content.heroBanner.videoSrc)}
        posterSrc={content.heroBanner.posterSrc}
      />
      <Hero />
      <Products />
      <Process />
      <Brands />
      <BrandPromise />
      <QualityGuarantee />
      <Certifications />
      <Cleaning />
      <News posts={posts} />
      <BookingVisitJp />
    </main>
  );
}
