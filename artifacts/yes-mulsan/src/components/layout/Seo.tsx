import { useEffect } from "react";
import { useLocation } from "wouter";
import { getCatalogProduct, productCatalog } from "@/data/product-catalog";
import { companyInfo } from "@/data/company-info";

type SeoEntry = {
  title: string;
  description: string;
  keywords?: string;
  image?: string;
  noindex?: boolean;
};

const siteName = companyInfo.brandName;
const defaultDescription =
  "예스라벨은 직조라벨, 케어라벨, 인쇄라벨, 사이즈라벨, 행택, 테이프, 와펜/패치를 제작하는 의류 라벨 B2B 제작 전문 브랜드입니다.";
const defaultKeywords =
  "의류 라벨 제작, 직조라벨, 케어라벨, 인쇄라벨, 사이즈라벨, 행택, 테이프, 와펜, 패치, 예스라벨";

const routeSeo: Record<string, SeoEntry> = {
  "/": {
    title: "예스라벨 | 의류 라벨 제작 전문 B2B 브랜드",
    description:
      "직조라벨, 케어라벨, 인쇄라벨, 사이즈라벨, 행택, 테이프, 와펜/패치까지 브랜드에 맞는 의류 부자재 제작을 상담해보세요.",
    keywords: defaultKeywords,
  },
  "/products": {
    title: "제품 소개 | 예스라벨 의류 라벨 카탈로그",
    description:
      "예스라벨에서 취급하는 직조라벨, 케어라벨, 인쇄라벨, 사이즈라벨, 행택, 테이프, 와펜/패치 제품을 한눈에 확인해보세요.",
    keywords:
      "의류 라벨 종류, 직조라벨 제작, 케어라벨 제작, 인쇄라벨 제작, 행택 제작, 와펜 패치 제작",
  },
  "/portfolio": {
    title: "제작사례 | 예스라벨 라벨 제작 포트폴리오",
    description:
      "예스라벨이 작업한 다양한 의류 라벨, 행택, 패키지 부자재 제작 사례를 확인해보세요.",
    keywords: "라벨 제작 사례, 의류 라벨 포트폴리오, 행택 제작 사례",
  },
  "/order-guide": {
    title: "주문가이드 | 라벨 제작 진행 방법",
    description:
      "라벨 제작 상담부터 시안 확인, 생산, 납품까지 예스라벨 주문 진행 과정을 안내합니다.",
    keywords: "라벨 주문 방법, 라벨 제작 과정, 의류 라벨 견적",
  },
  "/about": {
    title: "회사소개 | 예스라벨",
    description:
      "20년간 브랜드와 함께한 예스라벨의 의류 라벨 제작 경험과 제작 철학을 소개합니다.",
    keywords: "예스라벨 회사소개, 의류 라벨 제작 업체, 라벨 전문 기업",
  },
  "/contact": {
    title: "고객센터 | 예스라벨 상담 및 방문안내",
    description:
      "라벨 샘플 확인, 방문 상담, 제작 문의 등 예스라벨 고객센터 정보를 확인해보세요.",
    keywords: "라벨 제작 상담, 라벨 방문상담, 예스라벨 고객센터",
  },
  "/self-design": {
    title: "셀프 디자인 | 온라인 라벨 시안 만들기",
    description:
      "라벨 문구, 크기, 배치를 직접 조정하며 간단한 의류 라벨 시안을 확인해보세요.",
    keywords: "라벨 셀프 디자인, 온라인 라벨 시안, 의류 라벨 디자인",
  },
  "/custom-order": {
    title: "견적문의 | 맞춤 라벨 제작 상담",
    description:
      "제작 수량, 소재, 사이즈, 후가공 정보를 바탕으로 맞춤 라벨 제작 견적을 문의해보세요.",
    keywords: "라벨 견적 문의, 직조라벨 견적, 행택 견적, 맞춤 라벨 제작",
  },
};

function normalizeSiteUrl() {
  const configuredUrl = import.meta.env.VITE_SITE_URL as string | undefined;

  if (configuredUrl) {
    return configuredUrl.replace(/\/$/, "");
  }

  if (typeof window !== "undefined") {
    return window.location.origin;
  }

  return "https://yeslabel.co.kr";
}

function normalizeBasePath() {
  const base = import.meta.env.BASE_URL || "/";
  return base === "/" ? "" : `/${base.replace(/^\/|\/$/g, "")}`;
}

function upsertMeta(selector: string, attributes: Record<string, string>) {
  let element = document.head.querySelector<HTMLMetaElement>(selector);

  if (!element) {
    element = document.createElement("meta");
    document.head.appendChild(element);
  }

  Object.entries(attributes).forEach(([key, value]) => {
    element?.setAttribute(key, value);
  });
}

function upsertLink(rel: string, href: string) {
  let element = document.head.querySelector<HTMLLinkElement>(`link[rel="${rel}"]`);

  if (!element) {
    element = document.createElement("link");
    element.rel = rel;
    document.head.appendChild(element);
  }

  element.href = href;
}

function upsertJsonLd(id: string, data: Record<string, unknown>) {
  let element = document.head.querySelector<HTMLScriptElement>(`script#${id}`);

  if (!element) {
    element = document.createElement("script");
    element.id = id;
    element.type = "application/ld+json";
    document.head.appendChild(element);
  }

  element.textContent = JSON.stringify(data);
}

function getSeoEntry(pathname: string): SeoEntry {
  if (pathname.startsWith("/products/")) {
    const slug = pathname.replace("/products/", "").split("/")[0];
    const product = getCatalogProduct(slug);

    if (product) {
      return {
        title: `${product.name} 제작 | ${product.englishName} | 예스라벨`,
        description: product.description,
        keywords: [
          `${product.name} 제작`,
          product.englishName,
          ...product.tags,
          ...product.options,
          "의류 라벨 제작",
          "예스라벨",
        ].join(", "),
      };
    }
  }

  if (pathname.startsWith("/portfolio/")) {
    return {
      title: "제작사례 상세 | 예스라벨",
      description:
        "예스라벨의 의류 라벨, 행택, 패키지 부자재 제작 사례 상세 내용을 확인해보세요.",
      keywords: "라벨 제작 사례, 의류 라벨 포트폴리오, 예스라벨",
    };
  }

  if (pathname.startsWith("/admin")) {
    return {
      title: "관리자 | 예스라벨",
      description: "예스라벨 관리자 페이지입니다.",
      noindex: true,
    };
  }

  return routeSeo[pathname] ?? {
    title: "예스라벨 | 의류 라벨 제작 전문 브랜드",
    description: defaultDescription,
    keywords: defaultKeywords,
  };
}

export function Seo() {
  const [location] = useLocation();

  useEffect(() => {
    const pathname = location.split("?")[0] || "/";
    const seo = getSeoEntry(pathname);
    const siteUrl = normalizeSiteUrl();
    const basePath = normalizeBasePath();
    const canonicalUrl = `${siteUrl}${basePath}${pathname === "/" ? "/" : pathname}`;
    const imageUrl = seo.image ?? `${siteUrl}${basePath}/opengraph.jpg`;
    const robotsContent = seo.noindex ? "noindex, nofollow" : "index, follow";

    document.documentElement.lang = "ko";
    document.title = seo.title;

    upsertMeta('meta[name="description"]', {
      name: "description",
      content: seo.description,
    });
    upsertMeta('meta[name="keywords"]', {
      name: "keywords",
      content: seo.keywords ?? defaultKeywords,
    });
    upsertMeta('meta[name="robots"]', {
      name: "robots",
      content: robotsContent,
    });
    upsertMeta('meta[property="og:site_name"]', {
      property: "og:site_name",
      content: siteName,
    });
    upsertMeta('meta[property="og:type"]', {
      property: "og:type",
      content: "website",
    });
    upsertMeta('meta[property="og:title"]', {
      property: "og:title",
      content: seo.title,
    });
    upsertMeta('meta[property="og:description"]', {
      property: "og:description",
      content: seo.description,
    });
    upsertMeta('meta[property="og:url"]', {
      property: "og:url",
      content: canonicalUrl,
    });
    upsertMeta('meta[property="og:image"]', {
      property: "og:image",
      content: imageUrl,
    });
    upsertMeta('meta[name="twitter:card"]', {
      name: "twitter:card",
      content: "summary_large_image",
    });
    upsertMeta('meta[name="twitter:title"]', {
      name: "twitter:title",
      content: seo.title,
    });
    upsertMeta('meta[name="twitter:description"]', {
      name: "twitter:description",
      content: seo.description,
    });
    upsertMeta('meta[name="twitter:image"]', {
      name: "twitter:image",
      content: imageUrl,
    });

    upsertLink("canonical", canonicalUrl);
    upsertJsonLd("yeslabel-organization", {
      "@context": "https://schema.org",
      "@type": "LocalBusiness",
      name: companyInfo.brandName,
      legalName: companyInfo.companyName,
      founder: companyInfo.representativeName,
      telephone: companyInfo.phone,
      email: companyInfo.email,
      url: `${siteUrl}${basePath}/`,
      address: {
        "@type": "PostalAddress",
        streetAddress: "가산디지털2로 67 1402호",
        addressLocality: "구로구",
        addressRegion: "서울특별시",
        addressCountry: "KR",
      },
      areaServed: "KR",
      description: defaultDescription,
    });
  }, [location]);

  return null;
}

export const sitemapProductUrls = productCatalog.map(
  (product) => `/products/${product.slug}`,
);
