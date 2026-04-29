import { useParams, Link } from "wouter";
import { useGetProduct, getGetProductQueryKey } from "@workspace/api-client-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { ArrowLeft, Check } from "lucide-react";
import { QuoteCTASection } from "@/components/layout/QuoteCTASection";

export default function ProductDetail() {
  const params = useParams();
  const slug = params.slug || "";
  
  const { data: resp, isLoading } = useGetProduct(slug, { 
    query: { enabled: !!slug, queryKey: getGetProductQueryKey(slug) } 
  });

  const product = resp?.data;

  if (isLoading) {
    return <div className="min-h-[50vh] flex items-center justify-center">Loading...</div>;
  }

  if (!product) {
    return <div className="min-h-[50vh] flex items-center justify-center">Product not found</div>;
  }

  return (
    <div className="w-full">
      <div className="container mx-auto px-4 md:px-8 py-12">
        <Link href="/products" className="inline-flex items-center text-muted-foreground hover:text-primary mb-8 transition-colors">
          <ArrowLeft className="w-4 h-4 mr-2" />
          제품 목록으로 돌아가기
        </Link>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 mb-24">
          <div className="space-y-4">
            <div className="aspect-[4/3] bg-muted overflow-hidden">
              {product.mainImageUrl ? (
                <img src={product.mainImageUrl} alt={product.name} className="w-full h-full object-cover" />
              ) : (
                <div className="w-full h-full flex items-center justify-center text-muted-foreground">No Image</div>
              )}
            </div>
          </div>

          <div className="flex flex-col justify-center">
            <div className="mb-4">
              <span className="text-sm font-medium text-secondary uppercase tracking-wider">
                {product.categoryName}
              </span>
            </div>
            <h1 className="text-4xl md:text-5xl font-serif font-bold text-primary mb-6">{product.name}</h1>
            <p className="text-xl text-muted-foreground mb-8 leading-relaxed">
              {product.description || product.shortDescription}
            </p>

            <div className="space-y-8 mb-10">
              {product.materialOptions && product.materialOptions.length > 0 && (
                <div>
                  <h3 className="text-lg font-bold text-primary mb-3">소재 옵션</h3>
                  <div className="flex flex-wrap gap-2">
                    {product.materialOptions.map((opt: string, i: number) => (
                      <Badge key={i} variant="outline" className="text-sm py-1.5 px-4 font-normal bg-muted/50 rounded-none border-border">
                        {opt}
                      </Badge>
                    ))}
                  </div>
                </div>
              )}

              {product.productionOptions && product.productionOptions.length > 0 && (
                <div>
                  <h3 className="text-lg font-bold text-primary mb-3">제작 방식</h3>
                  <ul className="space-y-2">
                    {product.productionOptions.map((opt: string, i: number) => (
                      <li key={i} className="flex items-start">
                        <Check className="w-5 h-5 text-secondary mr-2 shrink-0 mt-0.5" />
                        <span className="text-muted-foreground">{opt}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {product.minQuantityText && (
                <div>
                  <h3 className="text-lg font-bold text-primary mb-2">최소 주문 수량 (MOQ)</h3>
                  <p className="text-muted-foreground">{product.minQuantityText}</p>
                </div>
              )}
            </div>

            <div className="pt-8 border-t border-border mt-auto">
              <Link href="/custom-order">
                <Button size="lg" className="w-full md:w-auto h-14 px-10 text-base rounded-none">
                  이 제품으로 견적 문의하기
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </div>

      <QuoteCTASection />
    </div>
  );
}
