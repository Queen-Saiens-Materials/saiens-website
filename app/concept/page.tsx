import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Noto_Serif_TC } from "next/font/google";

import BrandExplorer from "./BrandExplorer";
import ConceptMotion from "./ConceptMotion";
import ContourMap from "./ContourMap";
import { conceptCopy, storyChapters, trustContent } from "./content";
import "./concept.css";
import "./concept-header.css";
import "./concept-motion.css";
import "./concept-responsive.css";

const cxSerif = Noto_Serif_TC({
  variable: "--font-cx-serif",
  subsets: ["latin"],
  weight: ["500", "600"],
  display: "swap",
  preload: false,
});

export const metadata: Metadata = {
  title: "Saiens 山恩｜概念首頁",
  description: "從山，到石，到家。探索 Saiens 山恩以科學與美學打造材料的品牌概念首頁。",
  robots: { index: false, follow: false },
};

function ConceptHeader() {
  return (
    <header className="cx-site-header" data-cx-header>
      <Link href="/" className="cx-logo-link" aria-label="Saiens 山恩首頁">
        <Image className="cx-logo cx-logo-dark" src="/images/26e0957c-b1be-47b8-a31a-275504f344dd/logo+black.png" alt="Saiens" width={136} height={24} preload />
        <Image className="cx-logo cx-logo-light" src="/images/4e5eb5e9-ee4f-4310-8968-239e6d312f1d/logo+white+small.png" alt="" width={136} height={24} />
      </Link>
      <nav className="cx-nav" aria-label="概念首頁導覽">
        <a className="cx-nav-optional" href="#brands">品牌</a>
        <a className="cx-nav-optional" href="#proof">品質</a>
        <Link href="/visit-us">展間</Link>
        <Link className="cx-nav-back" href="/">返回官網</Link>
      </nav>
    </header>
  );
}

function HeroSection() {
  return (
    <section className="cx-hero" aria-labelledby="cx-hero-title">
      <div className="cx-hero-art">
        <ContourMap className="cx-hero-contours" />
        <div className="cx-hero-slab" aria-hidden="true"><span /><span /><span /><span /></div>
      </div>
      <div className="cx-container cx-hero-content">
        <p className="cx-eyebrow cx-hero-small">{conceptCopy.heroEyebrow}</p>
        <h1 id="cx-hero-title" className="cx-display">
          {conceptCopy.heroTitle.map((line) => <span className="cx-title-mask" key={line}><span>{line}</span></span>)}
        </h1>
        <p className="cx-hero-english cx-hero-small">{conceptCopy.heroEnglish}</p>
        <p className="cx-hero-body cx-hero-small">{conceptCopy.heroBody}</p>
      </div>
      <div className="cx-scroll-cue cx-hero-small" aria-hidden="true"><span>Scroll</span><i /></div>
    </section>
  );
}

function MissionSection() {
  return (
    <section className="cx-mission" aria-labelledby="cx-mission-title" data-cx-mission>
      <div className="cx-container cx-mission-inner">
        <p className="cx-eyebrow">Our Mission</p>
        <h2 id="cx-mission-title" className="cx-visually-hidden">我們的使命</h2>
        <p className="cx-mission-sentence">
          <span className="cx-visually-hidden">{conceptCopy.mission}</span>
          <span aria-hidden="true">
            {conceptCopy.missionParts.map((part) => <span className="cx-mission-part" key={part}>{part}</span>)}
          </span>
        </p>
      </div>
    </section>
  );
}

function SlabVisual({ index, mobile = false }: { index: number; mobile?: boolean }) {
  const frameClass = mobile ? "cx-mobile-frame" : "cx-story-visual";
  if (index === 0) return <div className={`${frameClass} cx-story-mountain`}><ContourMap compact /></div>;
  const images = [
    null,
    { src: "/images/cd0af0c8-2082-42dc-acbe-966e588fb883/DSC09451.jpg", alt: "米色石材桌面上放著闔上的筆電、翻開的書、金色小桌燈與陶瓶" },
    { src: "/images/1752483347175-WQ8N0YW2UMK6IFI1EFCS/DSC02248+_1_.jpg", alt: "白色紋理石材檯面的廚房" },
  ];
  const image = images[index];
  if (!image) return null;
  return (
    <div className={frameClass}>
      <Image src={image.src} alt={image.alt} fill sizes={mobile ? "(max-width: 1023px) calc(100vw - 2.5rem), 1px" : "(min-width: 1024px) 56vw, 1px"} loading="lazy" />
    </div>
  );
}

function StorySection() {
  return (
    <section className="cx-story" aria-labelledby="cx-story-title" data-cx-story>
      <div className="cx-container cx-section-heading">
        <p className="cx-eyebrow">One Stop Service</p>
        <h2 id="cx-story-title" className="cx-heading">{conceptCopy.storyTitle}</h2>
      </div>
      <div className="cx-container cx-story-desktop">
        <div className="cx-story-copy">
          <div className="cx-story-progress" aria-hidden="true"><span /></div>
          {storyChapters.map((chapter, index) => (
            <article className="cx-story-chapter" data-cx-chapter={index} key={chapter.number}>
              <span className="cx-story-number">{chapter.number}</span>
              <div>
                <h3><span>{chapter.chapter}</span>{chapter.titleZh}</h3>
                <p className="cx-story-en">{chapter.titleEn}</p>
                <p>{chapter.bodyZh}</p>
              </div>
            </article>
          ))}
        </div>
        <div className="cx-story-stage">
          {storyChapters.map((chapter, index) => <div className={`cx-story-layer cx-story-layer-${index}`} data-cx-layer={index} key={chapter.number}><SlabVisual index={index} /></div>)}
        </div>
      </div>
      <div className="cx-container cx-story-mobile">
        {storyChapters.map((chapter, index) => (
          <article className="cx-mobile-chapter cx-reveal" key={chapter.number}>
            <div className="cx-mobile-chapter-head"><span>{chapter.number}</span><h3>{chapter.chapter}<small>{chapter.titleZh} · {chapter.titleEn}</small></h3></div>
            <SlabVisual index={index} mobile />
            <p>{chapter.bodyZh}</p>
          </article>
        ))}
      </div>
    </section>
  );
}

function BrandsSection() {
  return (
    <section className="cx-brands" id="brands" aria-labelledby="cx-brands-title">
      <div className="cx-container cx-section-heading">
        <p className="cx-eyebrow">Our Brand</p>
        <h2 id="cx-brands-title" className="cx-heading">我們的品牌</h2>
      </div>
      <div className="cx-container"><BrandExplorer /></div>
    </section>
  );
}

function ProofSection() {
  const certificationNames = trustContent.certifications.map((item) => {
    const shortName = item.name.replace("美國國家衛生基金會 ", "").replace("歐洲合格認證 ", "").replace("全球檢驗機構 ", "");
    return item.description.startsWith("金牌") ? `${shortName} 金牌` : shortName;
  });
  return (
    <section className="cx-proof cx-dark" id="proof" aria-labelledby="cx-proof-title" data-cx-dark>
      <ContourMap className="cx-proof-contours" />
      <div className="cx-container cx-proof-content">
        <p className="cx-eyebrow">您可以放心交給 Saiens</p>
        <h2 id="cx-proof-title" className="cx-heading">美感恆久，品質如一。</h2>
        <p className="cx-proof-body">{trustContent.body}</p>
        <dl className="cx-proof-stats">
          <div><dt>創立</dt><dd><span>2019</span></dd></div>
          <div><dt>最長材料保固<br />Mikado Quartz 帝雉石</dt><dd><span>25 年</span></dd></div>
          <div><dt>國際認證<small>{certificationNames.join("、")}</small></dt><dd><span>4 項</span></dd></div>
        </dl>
        <Link className="cx-text-link" href="/guarantees-and-warranties">查看品質保證說明 ›</Link>
      </div>
    </section>
  );
}

function ClosingSection() {
  return (
    <section className="cx-closing" aria-labelledby="cx-closing-title" data-cx-closing>
      <div className="cx-container cx-closing-layout">
        <div className="cx-closing-frame" aria-hidden="true">
          <ContourMap className="cx-closing-contours" />
          <svg className="cx-closing-slab" viewBox="0 0 640 320" fill="none"><rect x="1" y="1" width="638" height="318" pathLength="1" /></svg>
        </div>
        <div className="cx-closing-content">
          <h2 id="cx-closing-title" className="cx-display">
            {conceptCopy.closingTitle.map((line) => <span key={line}>{line}</span>)}
          </h2>
          <div className="cx-closing-actions">
            <Link className="cx-button" href="/visit-us">預約參觀展間</Link>
            <Link className="cx-text-link" href="/guarantees-and-warranties">了解保固與保養 ›</Link>
          </div>
        </div>
      </div>
    </section>
  );
}

export default function ConceptPage() {
  return (
    <div className={`cx ${cxSerif.variable}`}>
      <ConceptHeader />
      <main>
        <HeroSection />
        <MissionSection />
        <StorySection />
        <BrandsSection />
        <ProofSection />
        <ClosingSection />
      </main>
      <footer className="cx-footer"><span>© {new Date().getFullYear()} Saiens 山恩</span><Link href="/">返回官網</Link></footer>
      <ConceptMotion />
    </div>
  );
}
