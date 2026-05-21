import { Link, useParams } from "wouter";
import { ArrowLeft, Check } from "lucide-react";
import { getGetProductQueryKey, useGetProduct } from "@workspace/api-client-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { QuoteCTASection } from "@/components/layout/QuoteCTASection";
import {
  type CatalogProduct,
  getCatalogProduct,
  productCatalog,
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
  minQuantityText?: string | null;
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
        className="h-full w-full object-contain p-10"
      />
    );
  }

  return (
    <div className="flex h-full w-full flex-col items-center justify-center bg-[#f6f1e8] px-6 text-center">
      <span className="text-xs font-semibold uppercase tracking-[0.2em] text-[#b4895f]">
        Yes Label
      </span>
      <span className="mt-3 text-xl font-bold text-primary">
        샘플 이미지 준비 중
      </span>
      <span className="mt-2 text-sm text-muted-foreground">
        {product.englishName}
      </span>
    </div>
  );
}

export default function ProductDetail() {
  const params = useParams();
  const slug = params.slug || "";

  const { data: resp, isLoading } = useGetProduct(slug, {
    query: { enabled: !!slug, queryKey: getGetProductQueryKey(slug) },
  });

  const fallbackProduct = getCatalogProduct(slug);
  const product = resp?.data
    ? normalizeApiProduct(resp.data as ApiProduct)
    : fallbackProduct;

  if (isLoading && !fallbackProduct) {
    return (
      <div className="flex min-h-[50vh] items-center justify-center">
        Loading...
      </div>
    );
  }

  if (!product) {
    return (
      <div className="flex min-h-[50vh] items-center justify-center">
        Product not found
      </div>
    );
  }

  return (
    <div className="w-full">
      <div className="container mx-auto px-4 py-12 md:px-8">
        <Link
          href="/products"
          className="mb-8 inline-flex items-center text-muted-foreground transition-colors hover:text-primary"
        >
          <ArrowLeft className="mr-2 h-4 w-4" />
          제품 목록으로 돌아가기
        </Link>

        <div className="mb-24 grid grid-cols-1 gap-12 lg:grid-cols-2 lg:gap-20">
          <div className="space-y-4">
            <div className="aspect-[4/3] overflow-hidden border border-[#e5ded1] bg-[#f6f1e8]">
              <ProductImage product={product} />
            </div>
          </div>

          <div className="flex flex-col justify-center">
            <div className="mb-4">
              <span className="text-sm font-medium uppercase tracking-[0.18em] text-[#b4895f]">
                {product.englishName}
              </span>
            </div>
            <h1 className="mb-6 text-4xl font-serif font-bold text-primary md:text-5xl">
              {product.name}
            </h1>
            <p className="mb-8 text-xl leading-relaxed text-muted-foreground">
              {product.description}
            </p>

            <div className="mb-10 space-y-8">
              <div>
                <h2 className="mb-3 text-lg font-bold text-primary">
                  추천 용도
                </h2>
                <div className="flex flex-wrap gap-2">
                  {product.tags.map((tag) => (
                    <Badge
                      key={tag}
                      variant="outline"
                      className="rounded-none border-[#d8cdb8] bg-[#fbfaf5] px-4 py-1.5 text-sm font-normal"
                    >
                      {tag}
                    </Badge>
                  ))}
                </div>
              </div>

              <div>
                <h2 className="mb-3 text-lg font-bold text-primary">
                  제작 옵션
                </h2>
                <ul className="space-y-2">
                  {product.options.map((option) => (
                    <li key={option} className="flex items-start">
                      <Check className="mr-2 mt-0.5 h-5 w-5 shrink-0 text-secondary" />
                      <span className="text-muted-foreground">{option}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="grid gap-4 border-y border-border py-6 md:grid-cols-3">
                <div>
                  <h2 className="mb-2 text-sm font-bold text-primary">
                    주 사용 위치
                  </h2>
                  <p className="text-sm leading-relaxed text-muted-foreground">
                    {product.mainUse}
                  </p>
                </div>
                <div>
                  <h2 className="mb-2 text-sm font-bold text-primary">
                    추천 고객
                  </h2>
                  <p className="text-sm leading-relaxed text-muted-foreground">
                    {product.recommendedFor}
                  </p>
                </div>
                <div>
                  <h2 className="mb-2 text-sm font-bold text-primary">특징</h2>
                  <p className="text-sm leading-relaxed text-muted-foreground">
                    {product.featureSummary}
                  </p>
                </div>
              </div>
            </div>

            <div className="mt-auto border-t border-border pt-8">
              <Button
                asChild
                size="lg"
                className="h-14 w-full rounded-none px-10 text-base md:w-auto"
              >
                <Link href={`/custom-order?product=${product.slug}`}>
                  이 제품으로 견적 문의하기
                </Link>
              </Button>
            </div>
          </div>
        </div>
      </div>

      <QuoteCTASection />
    </div>
  );
}
