import Image from "next/image";
import Link from "next/link";

export default function ConceptHeader() {
  return (
    <header className="cx-site-header" data-cx-header>
      <Link prefetch={false}
        href="/"
        className="cx-logo-link"
        aria-label="Saiens 山恩首頁"
      >
        <Image
          className="cx-logo cx-logo-dark"
          src="/images/26e0957c-b1be-47b8-a31a-275504f344dd/logo+black.png"
          alt="Saiens"
          width={136}
          height={24}
        />
        <Image
          className="cx-logo cx-logo-light"
          src="/images/4e5eb5e9-ee4f-4310-8968-239e6d312f1d/logo+white+small.png"
          alt=""
          width={136}
          height={24}
        />
      </Link>
      <nav className="cx-nav" aria-label="概念首頁導覽">
        <a className="cx-nav-optional" href="#brands">
          品牌
        </a>
        <a className="cx-nav-optional" href="#spaces">
          空間
        </a>
        <a className="cx-nav-optional" href="#proof">
          品質
        </a>
        <a className="cx-nav-optional" href="#news">
          文章
        </a>
        <Link href="/visit-us" prefetch={false}>展間</Link>
        <Link href="/" prefetch={false}>
          返回官網
        </Link>
      </nav>
    </header>
  );
}
