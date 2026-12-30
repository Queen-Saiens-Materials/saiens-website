import type { Metadata } from "next";
import LegalPage from "@/components/LegalPage";
import { heroTagline, heroSubtitle, sections } from "./content";
import RegisterProductForm from "./RegisterProductForm";
import { socialMetadata } from "@/lib/seo/social";

const title = "品質保證-為您帶來數十年如一日的美 | Saiens";
const description = "Saiens 山恩依產品系列提供不同年限的材料保固，自施工完成日起算。本頁說明各系列的保固年限與範圍；使用期間請依原廠保養卡建議的方法定期清潔保養。";

export const metadata: Metadata = {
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
