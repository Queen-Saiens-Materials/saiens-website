import type { Metadata } from "next";
import { Noto_Serif_TC } from "next/font/google";
import Link from "next/link";

import { prepareConceptPosts } from "@/lib/concept/contentModel";
import { getPosts } from "@/lib/posts";

import ConceptMotion from "./ConceptMotion";
import BrandsSection from "./sections/Brands";
import ClosingSection from "./sections/Closing";
import ConceptHeader from "./sections/Header";
import HeroSection from "./sections/Hero";
import MissionSection from "./sections/Mission";
import NewsSection from "./sections/News";
import ProofSection from "./sections/Proof";
import SpacesSection from "./sections/Spaces";
import StorySection from "./sections/Story";
import "./concept.css";
import "./concept-header.css";
import "./concept-hero.css";
import "./concept-story.css";
import "./concept-sections.css";
import "./concept-brands.css";
import "./concept-news.css";
import "./concept-motion.css";
import "./concept-responsive.css";

const cxSerif = Noto_Serif_TC({
  variable: "--font-cx-serif",
  subsets: ["latin"],
  weight: "500",
  display: "swap",
  preload: false,
});

export const metadata: Metadata = {
  title: "Saiens 山恩｜概念首頁",
  description: "從山，到石，到家。",
  robots: { index: false, follow: false },
};

export default function ConceptPage() {
  const preparedPosts = prepareConceptPosts(getPosts("tw"));
  preparedPosts.warnings.forEach((warning) => console.warn(warning));
  const posts = preparedPosts.posts.slice(0, 3);
  return (
    <div className={`cx ${cxSerif.variable}`}>
      <ConceptHeader />
      <main>
        <HeroSection />
        <MissionSection />
        <StorySection />
        <SpacesSection />
        <BrandsSection />
        <ProofSection />
        <NewsSection posts={posts} />
        <ClosingSection />
      </main>
      <footer className="cx-footer">
        <span>© {new Date().getFullYear()} Saiens 山恩</span>
        <Link href="/" prefetch={false}>返回官網</Link>
      </footer>
      <ConceptMotion />
    </div>
  );
}
