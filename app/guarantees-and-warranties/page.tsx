import type { Metadata } from "next";
import { pairedPageAlternates } from "@/lib/seo/page-pairs";
import LegalPage from "@/components/LegalPage";
import { heroTagline, heroSubtitle, sections } from "./content";
import RegisterProductForm from "./RegisterProductForm";
import { socialMetadata } from "@/lib/seo/social";

const title = "品質保證-為您帶來數十年如一日的美 | Saiens";
const description = "Saiens 山恩的產品依系列提供不同年限的材料保固，專業施工另有加工保固。本頁說明各項保固的適用範圍、除外情況與保固服務流程，並列出各系列的保固期限，供使用者查閱。";

export const metadata: Metadata = {
  alternates: pairedPageAlternates("/guarantees-and-warranties"),
  title,
  description,
  ...socialMetadata({ title, description }),
};

export default function GuaranteesAndWarrantiesPage() {
  return (
    <LegalPage
      heroTagline={heroTagline}
      heroSubtitle={heroSubtitle}
      sections={sections}
      heroImage={{
        src: "/images/ed15e8a4-399b-4432-9039-08d1fb33feb0/Copy+of+_2-MQL422.jpg",
        alt: "大理石紋理與擺飾背景",
      }}
    >
      <RegisterProductForm />
    </LegalPage>
  );
}
