import BrandExplorer from "../BrandExplorer";

export default function BrandsSection() {
  return (
    <section
      className="cx-brands"
      id="brands"
      aria-labelledby="cx-brands-title"
    >
      <div className="cx-container cx-section-heading">
        <p className="cx-eyebrow">Our Brand</p>
        <h2 id="cx-brands-title" className="cx-heading">
          我們的品牌
        </h2>
      </div>
      <div className="cx-container">
        <BrandExplorer />
      </div>
    </section>
  );
}
