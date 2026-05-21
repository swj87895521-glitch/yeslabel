import { useParams, Link } from "wouter";
import { useGetPortfolioItem, getGetPortfolioItemQueryKey } from "@workspace/api-client-react";
import { ArrowLeft } from "lucide-react";
import { QuoteCTASection } from "@/components/layout/QuoteCTASection";
import { Badge } from "@/components/ui/badge";

export default function PortfolioDetail() {
  const params = useParams();
  const id = params.id || "";
  
  const { data: resp, isLoading } = useGetPortfolioItem(id, { 
    query: { enabled: !!id, queryKey: getGetPortfolioItemQueryKey(id) } 
  });

  const item = resp?.data;

  if (isLoading) {
    return <div className="min-h-[50vh] flex items-center justify-center">Loading...</div>;
  }

  if (!item) {
    return <div className="min-h-[50vh] flex items-center justify-center">Portfolio item not found</div>;
  }

  return (
    <div className="w-full">
      <div className="container mx-auto px-4 md:px-8 py-12">
        <Link href="/portfolio" className="inline-flex items-center text-muted-foreground hover:text-primary mb-12 transition-colors">
          <ArrowLeft className="w-4 h-4 mr-2" />
          목록으로 돌아가기
        </Link>

        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-12">
            <div className="flex justify-center gap-2 mb-6">
              <Badge variant="outline" className="bg-muted/50 rounded-none border-border font-normal px-4 py-1">
                {item.labelType}
              </Badge>
              <Badge variant="outline" className="bg-muted/50 rounded-none border-border font-normal px-4 py-1">
                {item.productType}
              </Badge>
            </div>
            <h1 className="text-4xl md:text-5xl font-serif font-bold text-primary mb-6">{item.title}</h1>
            <p className="text-xl text-muted-foreground leading-relaxed">
              {item.description}
            </p>
          </div>

          <div className="space-y-8 mb-20">
            <div className="aspect-[16/9] bg-muted overflow-hidden">
              {item.imageUrl ? (
                <img
                  src={item.imageUrl}
                  alt={item.title}
                  loading="lazy"
                  decoding="async"
                  className="w-full h-full object-cover"
                />
              ) : (
                <div className="w-full h-full flex items-center justify-center text-muted-foreground">No Image</div>
              )}
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 p-8 md:p-12 bg-muted/30 border border-border/50">
            <div>
              <h3 className="text-lg font-bold text-primary mb-4 font-serif border-b border-border/50 pb-4">프로젝트 정보</h3>
              <dl className="space-y-4 text-sm">
                <div className="flex">
                  <dt className="w-24 text-muted-foreground">라벨 종류</dt>
                  <dd className="font-medium text-primary">{item.labelType}</dd>
                </div>
                <div className="flex">
                  <dt className="w-24 text-muted-foreground">적용 제품</dt>
                  <dd className="font-medium text-primary">{item.productType}</dd>
                </div>
                {item.productionMethod && (
                  <div className="flex">
                    <dt className="w-24 text-muted-foreground">제작 방식</dt>
                    <dd className="font-medium text-primary">{item.productionMethod}</dd>
                  </div>
                )}
                {item.usePosition && (
                  <div className="flex">
                    <dt className="w-24 text-muted-foreground">부착 위치</dt>
                    <dd className="font-medium text-primary">{item.usePosition}</dd>
                  </div>
                )}
              </dl>
            </div>
            
            <div>
              <h3 className="text-lg font-bold text-primary mb-4 font-serif border-b border-border/50 pb-4">상세 설명</h3>
              <div className="text-muted-foreground leading-relaxed whitespace-pre-wrap text-sm">
                {item.detailDescription || "상세 설명이 없습니다."}
              </div>
              
              {item.tags && item.tags.length > 0 && (
                <div className="mt-6 flex flex-wrap gap-2">
                  {item.tags.map((tag: string, i: number) => (
                    <span key={i} className="text-xs text-secondary bg-secondary/10 px-2 py-1">
                      #{tag}
                    </span>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
      </div>

      <QuoteCTASection />
    </div>
  );
}
