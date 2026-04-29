import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";

export function QuoteCTASection() {
  return (
    <section className="bg-secondary py-20">
      <div className="container mx-auto px-4 md:px-8 text-center">
        <h2 className="text-3xl md:text-4xl font-serif font-bold text-secondary-foreground mb-6">
          브랜드의 가치를 높이는 디테일,<br className="hidden md:block" /> 지금 바로 시작하세요.
        </h2>
        <p className="text-secondary-foreground/80 max-w-2xl mx-auto mb-10 text-lg">
          예스물산의 전문가들이 고객님의 브랜드에 최적화된 라벨 제작을 도와드립니다. 
          간단한 정보 입력으로 맞춤 견적을 받아보세요.
        </p>
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <Link href="/custom-order">
            <Button size="lg" className="bg-primary text-primary-foreground hover:bg-primary/90 text-base px-8 h-14 rounded-none">
              맞춤 견적 문의하기
              <ArrowRight className="ml-2 h-5 w-5" />
            </Button>
          </Link>
          <Link href="/contact">
            <Button size="lg" variant="outline" className="bg-transparent text-secondary-foreground border-secondary-foreground/30 hover:bg-secondary-foreground/10 text-base px-8 h-14 rounded-none">
              빠른 상담 신청
            </Button>
          </Link>
        </div>
      </div>
    </section>
  );
}
