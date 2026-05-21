import { useState } from "react";
import { Link } from "wouter";
import { ArrowRight } from "lucide-react";
import { useListProducts } from "@workspace/api-client-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { QuoteCTASection } from "@/components/layout/QuoteCTASection";
import {
  type CatalogProduct,
  productCatalog,
  productCategories,
} from "@/data/product-catalog";

type ApiProduct = {
  id: string | number;
  slug: string;
  categoryName: string;
  name: string;
  mainImageUrl?: string | null;
  shortDescription?: string | null;
  description?: string | null;
  materialOptions?: string[] | null;
  productionOptions?: string[] | null;
};

function normalizeApiProduct(product: ApiProduct): CatalogProduct {
  const fallback = productCatalog.find(
    (item) =>
      item.slug === product.slug || item.categoryName === product.categoryName,
  );

  return {
    id: String(product.id),
    slug: product.slug,
    categoryId: fallback?.categoryId ?? product.slug,
    categoryName: product.categoryName,
    englishName: fallback?.englishName ?? product.categoryName,
    name: product.name,
    description:
      product.description || product.shortDescription || fallback?.description || "",
    shortDescription:
      product.shortDescription || product.description || fallback?.shortDescription || "",
    imageUrl: product.mainImageUrl || fallback?.imageUrl,
    tags: fallback?.tags ?? [],
    options: product.productionOptions || product.materialOptions || fallback?.options || [],
    mainUse: fallback?.mainUse ?? "브랜드 라벨 및 부자재 제작",
    recommendedFor: fallback?.recommendedFor ?? "맞춤 제작이 필요한 브랜드",
    featureSummary:
      fallback?.featureSummary ?? "브랜드 방향에 맞춰 소재와 사양을 조정할 수 있습니다.",
  };
}

function ProductImage({ product }: { product: CatalogProduct }) {
  if (product.imageUrl) {
    return (
      <img
        src={product.imageUrl}
        alt={`${product.name} 샘플 이미지`}
        loading="lazy"
        decoding="async"
        className="h-full w-full object-contain p-8 transition-transform duration-500 group-hover:scale-105"
      />
    );
  }

  return (
    <div className="flex h-full w-full flex-col items-center justify-center bg-[#f6f1e8] px-6 text-center">
      <span className="text-xs font-semibold uppercase tracking-[0.2em] text-[#b4895f]">
        Yes Label
      </span>
      <span className="mt-3 text-lg font-bold text-primary">
        샘플 이미지 준비 중
      </span>
      <span className="mt-2 text-sm text-muted-foreground">
        {product.englishName}
      </span>
    </div>
  );
}

export default function Products() {
  const [activeCategory, setActiveCategory] = useState("all");

  const { data: response } = useListProducts();
  const apiProducts = (response?.data || []) as ApiProduct[];
  const sourceProducts =
    apiProducts.length > 0 ? apiProducts.map(normalizeApiProduct) : productCatalog;
  const products = sourceProducts.filter(
    (product) =>
      activeCategory === "all" || product.categoryId === activeCategory,
  );

  return (
    <div className="w-full">
      <section className="bg-muted py-16 md:py-24">
        <div className="container mx-auto px-4 text-center md:px-8">
          <h1 className="mb-4 text-4xl font-serif font-bold text-primary md:text-5xl">
            제품 소개
          </h1>
          <p className="mx-auto max-w-2xl text-lg leading-relaxed text-muted-foreground">
            예스라벨에서 취급하는 직조라벨, 케어라벨, 인쇄라벨,
            사이즈라벨, 행택, 테이프, 와펜/패치를 확인해보세요.
          </p>
        </div>
      </section>

      <main className="container mx-auto px-4 py-16 md:px-8">
        <div className="mb-14 flex flex-wrap justify-center gap-2">
          {productCategories.map((cat) => (
            <Button
              key={cat.id}
              variant={activeCategory === cat.id ? "default" : "outline"}
              onClick={() => setActiveCategory(cat.id)}
              className="min-h-11 rounded-full px-6"
            >
              {cat.name}
            </Button>
          ))}
        </div>

        <section className="mb-16">
          <div className="mb-7 flex flex-col gap-2 md:flex-row md:items-end md:justify-between">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#b4895f]">
                Product Guide
              </p>
              <h2 className="mt-2 text-3xl font-bold text-primary">
                라벨 종류별 비교
              </h2>
            </div>
            <p className="max-w-xl text-sm leading-relaxed text-muted-foreground">
              제작 목적에 따라 어울리는 라벨과 부자재가 다릅니다. 사용
              위치와 추천 고객을 기준으로 먼저 비교해보세요.
            </p>
          </div>

          <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-7">
            {productCatalog.map((product) => (
              <article
                key={product.id}
                className="border border-[#e5ded1] bg-[#fbfaf5] p-5 transition-colors hover:border-[#d6a21c]"
              >
                <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#b4895f]">
                  {product.englishName}
                </p>
                <h3 className="mt-2 text-xl font-bold text-primary">
                  {product.name}
                </h3>
                <dl className="mt-5 space-y-4 text-sm">
                  <div>
                    <dt className="font-semibold text-primary">주 사용 위치</dt>
                    <dd className="mt-1 leading-relaxed text-muted-foreground">
                      {product.mainUse}
                    </dd>
                  </div>
                  <div>
                    <dt className="font-semibold text-primary">추천 고객</dt>
                    <dd className="mt-1 leading-relaxed text-muted-foreground">
                      {product.recommendedFor}
                    </dd>
                  </div>
                  <div>
                    <dt className="font-semibold text-primary">특징</dt>
                    <dd className="mt-1 leading-relaxed text-muted-foreground">
                      {product.featureSummary}
                    </dd>
                  </div>
                </dl>
              </article>
            ))}
          </div>
        </section>

        <section>
          <div className="mb-8">
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#b4895f]">
              Catalog
            </p>
            <h2 className="mt-2 text-3xl font-bold text-primary">
              제품 카탈로그
            </h2>
          </div>

          <div className="grid grid-cols-1 gap-7 md:grid-cols-2 xl:grid-cols-3">
            {products.map((product) => (
              <Card
                key={product.id}
                className="group flex h-full flex-col overflow-hidden rounded-none border-[#e5ded1] bg-card transition-all duration-300 hover:border-[#d6a21c] hover:shadow-[0_18px_45px_rgba(80,57,12,0.12)]"
              >
                <div className="relative aspect-[4/3] overflow-hidden bg-[#f6f1e8]">
                  <ProductImage product={product} />
                </div>

                <CardContent className="flex flex-1 flex-col p-6">
                  <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#b4895f]">
                    {product.englishName}
                  </p>
                  <h3 className="mt-2 text-2xl font-bold text-primary">
                    {product.name}
                  </h3>
                  <p className="mt-4 flex-1 text-sm leading-relaxed text-muted-foreground">
                    {product.description}
                  </p>

                  <div className="mt-5">
                    <p className="mb-2 text-xs font-semibold text-primary">
                      추천 용도
                    </p>
                    <div className="flex flex-wrap gap-2">
                      {product.tags.map((tag) => (
                        <Badge
                          key={tag}
                          variant="outline"
                          className="rounded-none border-[#d8cdb8] bg-[#fbfaf5] font-normal"
                        >
                          {tag}
                        </Badge>
                      ))}
                    </div>
                  </div>

                  <div className="mt-5">
                    <p className="mb-2 text-xs font-semibold text-primary">
                      제작 옵션
                    </p>
                    <div className="flex flex-wrap gap-2">
                      {product.options.map((option) => (
                        <Badge
                          key={option}
                          className="rounded-none bg-[#f0e6d6] font-normal text-primary hover:bg-[#f0e6d6]"
                        >
                          {option}
                        </Badge>
                      ))}
                    </div>
                  </div>

                  <div className="mt-7 grid gap-2 sm:grid-cols-2">
                    <Button
                      asChild
                      variant="outline"
                      className="min-h-11 rounded-none"
                    >
                      <Link href={`/products/${product.slug}`}>
                        자세히 보기
                        <ArrowRight className="h-4 w-4" />
                      </Link>
                    </Button>
                    <Button asChild className="min-h-11 rounded-none">
                      <Link href={`/custom-order?product=${product.slug}`}>
                        견적문의
                      </Link>
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </section>
      </main>

      <QuoteCTASection />
    </div>
  );
}
