import { useState } from "react";
import { Link } from "wouter";
import { useListProducts } from "@workspace/api-client-react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { QuoteCTASection } from "@/components/layout/QuoteCTASection";

const CATEGORIES = [
  { id: "all", name: "전체보기" },
  { id: "care-label", name: "케어라벨" },
  { id: "brand-label", name: "브랜드라벨" },
  { id: "woven-label", name: "직조라벨" },
  { id: "printed-label", name: "인쇄라벨" },
  { id: "hangtag", name: "행택" },
  { id: "leather-label", name: "가죽라벨" },
  { id: "silicone-rubber", name: "실리콘고무라벨" },
  { id: "wappen-patch", name: "와펜/패치" },
];

export default function Products() {
  const [activeCategory, setActiveCategory] = useState("all");
  
  // Using the hook to fetch products
  const { data: response, isLoading } = useListProducts(
    activeCategory !== "all" ? { category: activeCategory } : undefined
  );
  
  const products = response?.data || [];

  return (
    <div className="w-full">
      <div className="bg-muted py-16 md:py-24">
        <div className="container mx-auto px-4 md:px-8 text-center">
          <h1 className="text-4xl md:text-5xl font-serif font-bold text-primary mb-4">제품 소개</h1>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            예스물산의 축적된 기술력으로 완성된 프리미엄 의류 부자재 컬렉션을 확인해보세요.
          </p>
        </div>
      </div>

      <div className="container mx-auto px-4 md:px-8 py-16">
        {/* Category Filters */}
        <div className="flex flex-wrap justify-center gap-2 mb-12">
          {CATEGORIES.map((cat) => (
            <Button
              key={cat.id}
              variant={activeCategory === cat.id ? "default" : "outline"}
              onClick={() => setActiveCategory(cat.id)}
              className="rounded-full px-6"
            >
              {cat.name}
            </Button>
          ))}
        </div>

        {/* Product Grid */}
        {isLoading ? (
          <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-8">
            {[...Array(8)].map((_, i) => (
              <div key={i} className="animate-pulse">
                <div className="bg-muted aspect-[4/3] mb-4"></div>
                <div className="h-6 bg-muted w-3/4 mb-2"></div>
                <div className="h-4 bg-muted w-1/2"></div>
              </div>
            ))}
          </div>
        ) : products.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-8">
            {products.map((product) => (
              <Link key={product.id} href={`/products/${product.slug}`}>
                <Card className="overflow-hidden border-border/50 hover:shadow-lg transition-all duration-300 group cursor-pointer h-full flex flex-col rounded-none">
                  <div className="aspect-[4/3] overflow-hidden bg-muted relative">
                    {product.mainImageUrl ? (
                      <img 
                        src={product.mainImageUrl} 
                        alt={product.name}
                        className="object-cover w-full h-full group-hover:scale-105 transition-transform duration-500"
                      />
                    ) : (
                      <div className="w-full h-full flex items-center justify-center text-muted-foreground">
                        No Image
                      </div>
                    )}
                  </div>
                  <CardContent className="p-6 flex-1 flex flex-col">
                    <div className="text-xs font-medium text-secondary mb-2 uppercase tracking-wider">
                      {product.categoryName}
                    </div>
                    <h3 className="text-xl font-bold text-primary mb-2 group-hover:text-secondary transition-colors">
                      {product.name}
                    </h3>
                    <p className="text-muted-foreground text-sm line-clamp-2">
                      {product.shortDescription}
                    </p>
                  </CardContent>
                </Card>
              </Link>
            ))}
          </div>
        ) : (
          <div className="text-center py-20 text-muted-foreground">
            해당 카테고리의 제품이 없습니다.
          </div>
        )}
      </div>

      <QuoteCTASection />
    </div>
  );
}
