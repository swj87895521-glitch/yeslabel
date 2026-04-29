import { useState } from "react";
import { Link } from "wouter";
import { useListPortfolio } from "@workspace/api-client-react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { QuoteCTASection } from "@/components/layout/QuoteCTASection";

const PORTFOLIO_CATEGORIES = [
  { id: "all", name: "전체보기" },
  { id: "care-label", name: "케어라벨" },
  { id: "brand-label", name: "브랜드라벨" },
  { id: "hangtag", name: "행택" },
  { id: "package", name: "패키지" },
];

export default function Portfolio() {
  const [activeCategory, setActiveCategory] = useState("all");
  
  const { data: response, isLoading } = useListPortfolio(
    activeCategory !== "all" ? { labelType: activeCategory } : undefined
  );
  
  const portfolioItems = response?.data?.items || [];

  return (
    <div className="w-full">
      <div className="bg-muted py-16 md:py-24">
        <div className="container mx-auto px-4 md:px-8 text-center">
          <h1 className="text-4xl md:text-5xl font-serif font-bold text-primary mb-4">제작 사례</h1>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            다양한 브랜드와 함께한 예스물산의 프리미엄 제작 사례를 소개합니다.
          </p>
        </div>
      </div>

      <div className="container mx-auto px-4 md:px-8 py-16">
        <div className="flex flex-wrap justify-center gap-2 mb-12">
          {PORTFOLIO_CATEGORIES.map((cat) => (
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

        {isLoading ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[...Array(6)].map((_, i) => (
              <div key={i} className="animate-pulse">
                <div className="bg-muted aspect-square mb-4"></div>
                <div className="h-6 bg-muted w-3/4 mb-2"></div>
                <div className="h-4 bg-muted w-1/2"></div>
              </div>
            ))}
          </div>
        ) : portfolioItems.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {portfolioItems.map((item) => (
              <Link key={item.id} href={`/portfolio/${item.id}`}>
                <Card className="overflow-hidden border-none hover:shadow-xl transition-all duration-500 group cursor-pointer h-full rounded-none bg-muted/20">
                  <div className="aspect-square overflow-hidden bg-muted relative">
                    {item.imageUrl ? (
                      <img 
                        src={item.imageUrl} 
                        alt={item.title}
                        className="object-cover w-full h-full group-hover:scale-105 transition-transform duration-700 ease-out"
                      />
                    ) : (
                      <div className="w-full h-full flex items-center justify-center text-muted-foreground">
                        No Image
                      </div>
                    )}
                    <div className="absolute inset-0 bg-primary/60 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                      <span className="text-white font-medium border border-white/50 px-6 py-2">자세히 보기</span>
                    </div>
                  </div>
                  <CardContent className="p-6 text-center">
                    <div className="text-xs font-medium text-secondary mb-3 uppercase tracking-wider">
                      {item.labelType} • {item.productType}
                    </div>
                    <h3 className="text-xl font-bold text-primary mb-2">
                      {item.title}
                    </h3>
                  </CardContent>
                </Card>
              </Link>
            ))}
          </div>
        ) : (
          <div className="text-center py-20 text-muted-foreground">
            해당 카테고리의 제작 사례가 없습니다.
          </div>
        )}
      </div>

      <QuoteCTASection />
    </div>
  );
}
