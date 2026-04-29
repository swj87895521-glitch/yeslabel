import { Link, useLocation } from "wouter";
import { Button } from "@/components/ui/button";
import { CheckCircle2, ArrowRight } from "lucide-react";
import { useEffect, useState } from "react";

export default function CustomOrderComplete() {
  const [location] = useLocation();
  const [inquiryNumber, setInquiryNumber] = useState<string | null>(null);

  useEffect(() => {
    // Extract ID from URL if present
    const searchParams = new URLSearchParams(window.location.search);
    const id = searchParams.get("id");
    if (id) {
      setInquiryNumber(id);
    }
  }, [location]);

  return (
    <div className="min-h-[70vh] flex flex-col items-center justify-center py-20 px-4">
      <div className="w-20 h-20 bg-green-100 text-green-600 rounded-full flex items-center justify-center mb-8">
        <CheckCircle2 className="w-10 h-10" />
      </div>
      
      <h1 className="text-3xl md:text-4xl font-serif font-bold text-primary mb-4 text-center">
        견적 문의가 성공적으로 접수되었습니다.
      </h1>
      
      <p className="text-lg text-muted-foreground text-center max-w-xl mb-8 leading-relaxed">
        담당자가 내용을 꼼꼼히 확인한 후, 기재해주신 연락처로 
        가장 합리적이고 정확한 견적을 안내해 드리겠습니다.
      </p>

      {inquiryNumber && (
        <div className="bg-muted py-4 px-8 mb-12 border border-border">
          <span className="text-muted-foreground mr-4">접수 번호</span>
          <span className="font-bold text-xl text-primary tracking-wider">{inquiryNumber}</span>
        </div>
      )}

      <div className="flex flex-col sm:flex-row gap-4">
        <Link href="/">
          <Button variant="outline" size="lg" className="rounded-none h-14 px-8 w-full sm:w-auto bg-background">
            홈으로 돌아가기
          </Button>
        </Link>
        <Link href="/products">
          <Button size="lg" className="rounded-none h-14 px-8 w-full sm:w-auto bg-primary text-primary-foreground hover:bg-primary/90">
            다른 제품 둘러보기 <ArrowRight className="w-4 h-4 ml-2" />
          </Button>
        </Link>
      </div>
    </div>
  );
}
