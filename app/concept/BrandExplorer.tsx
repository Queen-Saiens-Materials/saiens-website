"use client";

import Image from "next/image";
import { useState } from "react";

import { conceptBrands } from "./content";

type Brand = (typeof conceptBrands)[number];

function BrandName({ brand }: { brand: Brand }) {
  return (
    <span className="cx-brand-name">
      <span className="cx-brand-name-en">{brand.englishName}</span>
      <span className="cx-brand-name-zh">{brand.chineseName}</span>
    </span>
  );
}

function DimensionLine({
  axis,
  value,
}: {
  axis: "width" | "height";
  value: number;
}) {
  return (
    <span
      className={`cx-dimension-line cx-dimension-line-${axis}`}
      aria-hidden="true"
    >
      <span className="cx-dimension-value">{value} cm</span>
    </span>
  );
}

function ProductVisual({
  brand,
  mobile = false,
}: {
  brand: Brand;
  mobile?: boolean;
}) {
  return (
    <div
      className={`cx-spec-visual${brand.product ? "" : " cx-spec-empty"}`}
      aria-hidden="true"
    >
      {brand.product ? (
        <Image
          src={brand.product.image}
          alt=""
          fill
          sizes={
            mobile
              ? "(max-width: 1023px) calc(100vw - 5rem), 1px"
              : "(min-width: 1024px) 520px, 1px"
          }
        />
      ) : null}
      <span className="cx-frame-edge cx-frame-top" />
      <span className="cx-frame-edge cx-frame-right" />
      <span className="cx-frame-edge cx-frame-bottom" />
      <span className="cx-frame-edge cx-frame-left" />
      <DimensionLine axis="width" value={brand.dimensions.width} />
      <DimensionLine axis="height" value={brand.dimensions.height} />
    </div>
  );
}

function SpecDetails({ brand }: { brand: Brand }) {
  return (
    <dl className="cx-spec-details">
      <div>
        <dt>厚度</dt>
        <dd>{brand.displayThickness}</dd>
      </div>
      {brand.scope ? (
        <div>
          <dt>用途</dt>
          <dd>{brand.scope}</dd>
        </div>
      ) : null}
      <div>
        <dt>特性</dt>
        <dd>{brand.features}</dd>
      </div>
    </dl>
  );
}

function AccessibleSpecs({ brand }: { brand: Brand }) {
  return (
    <span className="cx-visually-hidden">
      尺寸 {brand.dimensions.label}；厚度 {brand.displayThickness}；
      {brand.scope ? `用途 ${brand.scope}；` : ""}
      特性 {brand.features}。
      {brand.href !== "#" ? "（另開新視窗）" : ""}
    </span>
  );
}

function MobileSpecs({ brand }: { brand: Brand }) {
  return (
    <div className="cx-brand-mobile-specs" aria-hidden="true">
      <ProductVisual brand={brand} mobile />
      {brand.product ? (
        <p className="cx-product-label">
          {brand.product.code}｜{brand.product.name}
        </p>
      ) : null}
      <SpecDetails brand={brand} />
    </div>
  );
}

function RowContents({ brand }: { brand: Brand }) {
  return (
    <>
      <span className="cx-brand-number">{brand.number}</span>
      <BrandName brand={brand} />
      <span className="cx-brand-measurements" aria-hidden="true">
        <span>{brand.dimensions.label}</span>
        <span>{brand.displayThickness}</span>
      </span>
      {brand.href !== "#" ? (
        <span className="cx-brand-arrow" aria-hidden="true">
          ↗
        </span>
      ) : (
        <span />
      )}
      <AccessibleSpecs brand={brand} />
      <MobileSpecs brand={brand} />
    </>
  );
}

function BrandRow({
  brand,
  onActivate,
}: {
  brand: Brand;
  onActivate: () => void;
}) {
  if (brand.href !== "#") {
    return (
      <a
        className="cx-brand-row"
        href={brand.href}
        target="_blank"
        rel="noopener noreferrer"
        onMouseEnter={onActivate}
        onFocus={onActivate}
      >
        <RowContents brand={brand} />
      </a>
    );
  }
  return (
    <button
      className="cx-brand-row"
      type="button"
      onMouseEnter={onActivate}
      onFocus={onActivate}
      onClick={onActivate}
    >
      <RowContents brand={brand} />
    </button>
  );
}

function SpecPanel({ brand }: { brand: Brand }) {
  return (
    <div className="cx-spec-panel">
      <div aria-hidden="true">
        <ProductVisual brand={brand} />
        {brand.product ? (
          <p className="cx-product-label">
            {brand.product.code}｜{brand.product.name}
          </p>
        ) : null}
        <SpecDetails brand={brand} />
      </div>
    </div>
  );
}

export default function BrandExplorer() {
  const [activeIndex, setActiveIndex] = useState(0);
  return (
    <div className="cx-brand-explorer">
      <div className="cx-brand-list">
        {conceptBrands.map((brand, index) => (
          <BrandRow
            key={brand.name}
            brand={brand}
            onActivate={() => setActiveIndex(index)}
          />
        ))}
      </div>
      <div className="cx-brand-stage">
        <p className="cx-spec-brand" aria-live="polite">
          {conceptBrands[activeIndex].name}
        </p>
        <SpecPanel
          brand={conceptBrands[activeIndex]}
          key={conceptBrands[activeIndex].name}
        />
      </div>
    </div>
  );
}
