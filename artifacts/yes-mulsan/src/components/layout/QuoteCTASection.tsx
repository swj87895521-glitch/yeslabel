import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";

export function QuoteCTASection() {
  return (
    <section className="bg-secondary py-14 sm:py-20">
      <div className="container mx-auto px-3 text-center sm:px-4 md:px-8">
        <h2 className="mb-6 text-3xl font-serif font-bold leading-tight text-secondary-foreground md:text-4xl">
          브랜드의 가치를 높이는 디테일,<br className="hidden md:block" /> 지금 바로 시작하세요.
        </h2>
        <p className="mx-auto mb-10 max-w-2xl text-base leading-7 text-secondary-foreground/80 md:text-lg md:leading-relaxed">
          예스물산의 전문가들이 고객님의 브랜드에 최적화된 라벨 제작을 도와드립니다. 
          간단한 정보 입력으로 맞춤 견적을 받아보세요.
        </p>
        <div className="flex flex-col items-stretch justify-center gap-3 sm:flex-row sm:items-center sm:gap-4">
          <Link href="/custom-order" className="w-full sm:w-auto">
            <Button size="lg" className="h-14 w-full rounded-none bg-primary px-6 text-base text-primary-foreground hover:bg-primary/90 sm:px-8">
              맞춤 견적 문의하기
              <ArrowRight className="ml-2 h-5 w-5 shrink-0" />
            </Button>
          </Link>
          <Link href="/contact" className="w-full sm:w-auto">
            <Button size="lg" variant="outline" className="h-14 w-full rounded-none border-secondary-foreground/30 bg-transparent px-6 text-base text-secondary-foreground hover:bg-secondary-foreground/10 sm:px-8">
              빠른 상담 신청
            </Button>
          </Link>
        </div>
      </div>
    </section>
  );
}
