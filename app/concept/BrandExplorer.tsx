"use client";

import { useState } from "react";

import ContourMap from "./ContourMap";
import FocusedImage from "./FocusedImage";
import {
  brandImageCrops,
  conceptBrands,
  defaultBrandImageCrop,
} from "./content";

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
  const crop = brand.product
    ? brandImageCrops[brand.product.code] ?? defaultBrandImageCrop
    : defaultBrandImageCrop;
  const zoomed = crop.desktop.focus.zoom > 1;
  return (
    <span
      className={`cx-spec-visual${brand.product ? "" : " cx-spec-empty"}`}
      aria-hidden="true"
    >
      {brand.product ? (
        <FocusedImage
          image={{
            src: brand.product.image,
            alt: "",
            width: 1,
            height: 1,
            crop,
          }}
          decorative
          className="cx-spec-image"
          sizes={
            mobile
              ? "(max-width: 1023px) calc(115vw - 5.75rem), 1px"
              : `(min-width: 1024px) ${zoomed ? "740px" : "643px"}, 1px`
          }
        />
      ) : (
        <ContourMap className="cx-spec-empty-contours" compact />
      )}
      <span className="cx-frame-edge cx-frame-top" />
      <span className="cx-frame-edge cx-frame-right" />
      <span className="cx-frame-edge cx-frame-bottom" />
      <span className="cx-frame-edge cx-frame-left" />
      {brand.dimensions ? (
        <>
          <DimensionLine axis="width" value={brand.dimensions.width} />
          <DimensionLine axis="height" value={brand.dimensions.height} />
        </>
      ) : null}
    </span>
  );
}

function SpecDetails({ brand }: { brand: Brand }) {
  return (
    <span className="cx-spec-details">
      <span>
        <span className="cx-spec-term">厚度</span>
        <span className="cx-spec-description">{brand.displayThickness}</span>
      </span>
      {brand.scope ? (
        <span>
          <span className="cx-spec-term">用途</span>
          <span className="cx-spec-description">{brand.scope}</span>
        </span>
      ) : null}
      <span>
        <span className="cx-spec-term">特性</span>
        <span className="cx-spec-description">{brand.features}</span>
      </span>
    </span>
  );
}

function AccessibleSpecs({ brand }: { brand: Brand }) {
  return (
    <span className="cx-visually-hidden">
      尺寸 {brand.dimensions?.label ?? brand.spec}；厚度 {brand.displayThickness}；
      {brand.scope ? `用途 ${brand.scope}；` : ""}
      特性 {brand.features}。
      {brand.href !== "#" ? "（另開新視窗）" : ""}
    </span>
  );
}

function MobileSpecs({ brand }: { brand: Brand }) {
  return (
    <span className="cx-brand-mobile-specs" aria-hidden="true">
      <ProductVisual brand={brand} mobile />
      {brand.product ? (
        <span className="cx-product-label">
          {brand.product.code}｜{brand.product.name}
        </span>
      ) : null}
      <SpecDetails brand={brand} />
    </span>
  );
}

function RowContents({
  brand,
  mobile = true,
}: {
  brand: Brand;
  mobile?: boolean;
}) {
  return (
    <>
      <span className="cx-brand-number">{brand.number}</span>
      <BrandName brand={brand} />
      <span className="cx-brand-measurements" aria-hidden="true">
        <span>{brand.dimensions?.label ?? brand.spec}</span>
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
      {mobile ? <MobileSpecs brand={brand} /> : null}
    </>
  );
}

function BrandRow({
  brand,
  active,
  onActivate,
}: {
  brand: Brand;
  active: boolean;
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
    <>
      <button
        className="cx-brand-row cx-brand-atlas-desktop"
        type="button"
        onMouseEnter={onActivate}
        onFocus={onActivate}
        onClick={onActivate}
        aria-pressed={active}
        aria-controls="cx-brand-spec-panel"
      >
        <RowContents brand={brand} mobile={false} />
      </button>
      <span className="cx-brand-row cx-brand-atlas-mobile">
        <RowContents brand={brand} />
      </span>
    </>
  );
}

function SpecPanel({ brand }: { brand: Brand }) {
  return (
    <div className="cx-spec-panel" id="cx-brand-spec-panel">
      <div aria-hidden="true">
        <ProductVisual brand={brand} />
        {brand.product ? (
          <span className="cx-product-label">
            {brand.product.code}｜{brand.product.name}
          </span>
        ) : null}
        <SpecDetails brand={brand} />
      </div>
    </div>
  );
}

export default function BrandExplorer() {
  const [activeIndex, setActiveIndex] = useState(0);
  const activeBrand = conceptBrands[activeIndex] ?? conceptBrands[0];
  if (!activeBrand) return null;
  return (
    <div className="cx-brand-explorer">
      <div className="cx-brand-list">
        {conceptBrands.map((brand, index) => (
          <BrandRow
            key={brand.name}
            brand={brand}
            active={index === activeIndex}
            onActivate={() => setActiveIndex(index)}
          />
        ))}
      </div>
      <div className="cx-brand-stage">
        <p className="cx-spec-brand" aria-live="polite">
          {activeBrand.name}
        </p>
        <SpecPanel brand={activeBrand} key={activeBrand.name} />
      </div>
    </div>
  );
}
