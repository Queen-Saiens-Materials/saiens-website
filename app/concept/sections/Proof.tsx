import Image from "next/image";
import Link from "next/link";

import ContourMap from "../ContourMap";
import { proofImage, trustContent } from "../content";

function ProofStats() {
  const names = trustContent.certifications.map((item) => item.name);
  return (
    <dl className="cx-proof-stats">
      <div>
        <dt>創立</dt>
        <dd>
          <span>2019</span>
        </dd>
      </div>
      <div>
        <dt>
          最長材料保固
          <br />
          Mikado Quartz 帝雉石
        </dt>
        <dd>
          <span>25 年</span>
        </dd>
      </div>
      <div>
        <dt>
          國際認證<small>{names.join("、")}</small>
        </dt>
        <dd>
          <span>4 項</span>
        </dd>
      </div>
    </dl>
  );
}

export default function ProofSection() {
  return (
    <section
      className="cx-proof cx-dark"
      id="proof"
      aria-labelledby="cx-proof-title"
      data-cx-dark
    >
      <div className="cx-proof-image">
        <Image
          src={proofImage.src}
          alt={proofImage.alt}
          fill
          sizes="(max-width: 1023px) 100vw, (max-width: 1440px) 78vw, 60vw"
          style={{ objectPosition: proofImage.position }}
        />
      </div>
      <ContourMap className="cx-proof-contours" compact />
      <div className="cx-proof-copy">
        <p className="cx-eyebrow">您可以放心交給 Saiens</p>
        <h2 id="cx-proof-title" className="cx-heading">
          美感恆久，品質如一。
        </h2>
        <p className="cx-proof-body">{trustContent.body}</p>
        <ProofStats />
        <Link className="cx-text-link" href="/guarantees-and-warranties">
          查看品質保證說明 ›
        </Link>
      </div>
    </section>
  );
}
