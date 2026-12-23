"use client";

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

function MobileSpecs({ brand }: { brand: Brand }) {
  return (
    <dl className="cx-brand-mobile-specs">
      <div><dt>尺寸</dt><dd>{brand.dimensions.label}</dd></div>
      <div><dt>厚度</dt><dd>{brand.displayThickness}</dd></div>
      {brand.scope ? <div><dt>用途</dt><dd>{brand.scope}</dd></div> : null}
      <div><dt>特性</dt><dd>{brand.features}</dd></div>
    </dl>
  );
}

function BrandRow({ brand, onActivate }: { brand: Brand; onActivate: () => void }) {
  const contents = (
    <>
      <span className="cx-brand-number">{brand.number}</span>
      <BrandName brand={brand} />
      <span className="cx-brand-measurements">
        <span>{brand.dimensions.label}</span>
        <span>{brand.displayThickness}</span>
      </span>
      {brand.href !== "#" ? <span className="cx-brand-arrow" aria-hidden="true">↗</span> : null}
      <MobileSpecs brand={brand} />
    </>
  );

  return brand.href !== "#" ? (
    <a
      className="cx-brand-row"
      href={brand.href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`${brand.name}（另開新視窗）`}
      onMouseEnter={onActivate}
      onFocus={onActivate}
    >
      {contents}
    </a>
  ) : (
    <div className="cx-brand-row" tabIndex={0} onMouseEnter={onActivate} onFocus={onActivate}>
      {contents}
    </div>
  );
}

function SpecDiagram({ brand, diagramKey }: { brand: Brand; diagramKey: number }) {
  const drawingWidth = 384;
  const drawingHeight = drawingWidth * (brand.dimensions.height / brand.dimensions.width);
  const drawingX = 88;
  const drawingY = 78 + (192 - drawingHeight) / 2;
  const drawingBottom = drawingY + drawingHeight;
  const drawingRight = drawingX + drawingWidth;
  const dimensionTop = drawingY - 30;

  return (
    <div className="cx-spec" key={diagramKey} aria-live="polite">
      <p className="cx-spec-brand">{brand.name}</p>
      <svg className="cx-spec-drawing" viewBox="0 0 560 340" role="img" aria-label={`${brand.name} 石板規格圖`}>
        <g className="cx-spec-lines" fill="none">
          <rect x={drawingX} y={drawingY} width={drawingWidth} height={drawingHeight} pathLength="1" />
          <path d={`M ${drawingX} ${dimensionTop} L ${drawingRight} ${dimensionTop} M ${drawingX} ${dimensionTop - 9} L ${drawingX} ${dimensionTop + 9} M ${drawingRight} ${dimensionTop - 9} L ${drawingRight} ${dimensionTop + 9}`} pathLength="1" />
          <path d={`M 55 ${drawingY} L 55 ${drawingBottom} M 46 ${drawingY} L 64 ${drawingY} M 46 ${drawingBottom} L 64 ${drawingBottom}`} pathLength="1" />
        </g>
        <text x="280" y={dimensionTop - 14} textAnchor="middle">{brand.dimensions.width} cm</text>
        <text x="30" y="174" textAnchor="middle" transform="rotate(-90 30 174)">{brand.dimensions.height} cm</text>
      </svg>
      <dl className="cx-spec-details">
        <div><dt>厚度</dt><dd>{brand.displayThickness}</dd></div>
        {brand.scope ? <div><dt>用途</dt><dd>{brand.scope}</dd></div> : null}
        <div><dt>特性</dt><dd>{brand.features}</dd></div>
      </dl>
    </div>
  );
}

export default function BrandExplorer() {
  const [activeIndex, setActiveIndex] = useState(0);
  const activeBrand = conceptBrands[activeIndex];

  return (
    <div className="cx-brand-explorer">
      <div className="cx-brand-list">
        {conceptBrands.map((brand, index) => (
          <BrandRow key={brand.name} brand={brand} onActivate={() => setActiveIndex(index)} />
        ))}
      </div>
      <div className="cx-brand-stage">
        <SpecDiagram brand={activeBrand} diagramKey={activeIndex} />
      </div>
    </div>
  );
}
