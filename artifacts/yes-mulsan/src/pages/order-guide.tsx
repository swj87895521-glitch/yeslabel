import { useListFaqs } from "@workspace/api-client-react";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { QuoteCTASection } from "@/components/layout/QuoteCTASection";
import { CheckCircle2, FileText, Settings, Truck } from "lucide-react";

export default function OrderGuide() {
  const { data: faqResponse } = useListFaqs();
  const faqs = faqResponse?.data || [];

  const processSteps = [
    {
      icon: <FileText className="w-8 h-8" />,
      title: "견적 문의 및 상담",
      desc: "제작하고자 하는 라벨의 종류, 수량, 디자인 파일을 접수합니다."
    },
    {
      icon: <Settings className="w-8 h-8" />,
      title: "샘플 및 시안 확인",
      desc: "전문 디자이너가 시안을 검토하고 필요한 경우 샘플을 제작하여 확인합니다."
    },
    {
      icon: <CheckCircle2 className="w-8 h-8" />,
      title: "본 작업 진행",
      desc: "최종 확정된 시안을 바탕으로 고품질의 라벨 제작을 시작합니다."
    },
    {
      icon: <Truck className="w-8 h-8" />,
      title: "검수 및 납품",
      desc: "엄격한 품질 검수 후 안전하게 포장하여 지정된 장소로 배송합니다."
    }
  ];

  return (
    <div className="w-full">
      <div className="bg-muted py-16 md:py-24">
        <div className="container mx-auto px-4 md:px-8 text-center">
          <h1 className="text-4xl md:text-5xl font-serif font-bold text-primary mb-4">주문 가이드</h1>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            쉽고 빠른 예스물산의 주문 프로세스와 자주 묻는 질문을 안내해 드립니다.
          </p>
        </div>
      </div>

      <div className="container mx-auto px-4 md:px-8 py-20">
        <section className="mb-24">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-serif font-bold text-primary mb-4">제작 프로세스</h2>
            <div className="w-12 h-1 bg-secondary mx-auto"></div>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 relative">
            {/* Connecting line for desktop */}
            <div className="hidden md:block absolute top-12 left-[10%] right-[10%] h-0.5 bg-border/50 z-0"></div>
            
            {processSteps.map((step, idx) => (
              <div key={idx} className="relative z-10 flex flex-col items-center text-center">
                <div className="w-24 h-24 rounded-full bg-background border border-border shadow-sm flex items-center justify-center text-primary mb-6">
                  {step.icon}
                </div>
                <div className="text-sm font-bold text-secondary mb-2">STEP 0{idx + 1}</div>
                <h3 className="text-xl font-bold text-primary mb-3">{step.title}</h3>
                <p className="text-muted-foreground text-sm">{step.desc}</p>
              </div>
            ))}
          </div>
        </section>

        <section className="mb-24 bg-muted/30 p-8 md:p-16 border border-border/50">
          <div className="max-w-3xl mx-auto">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-serif font-bold text-primary mb-4">디자인 파일 가이드</h2>
              <div className="w-12 h-1 bg-secondary mx-auto"></div>
            </div>
            
            <div className="space-y-6 text-primary">
              <div className="flex items-start gap-4">
                <div className="w-1.5 h-1.5 rounded-full bg-secondary mt-2 shrink-0"></div>
                <div>
                  <h4 className="font-bold text-lg mb-1">작업 파일 포맷</h4>
                  <p className="text-muted-foreground text-sm">일러스트레이터(AI) 파일을 권장하며, PDF, EPS 파일도 접수 가능합니다. 포토샵이나 이미지 파일의 경우 해상도(300dpi 이상) 확인이 필요합니다.</p>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <div className="w-1.5 h-1.5 rounded-full bg-secondary mt-2 shrink-0"></div>
                <div>
                  <h4 className="font-bold text-lg mb-1">폰트(글꼴) 처리</h4>
                  <p className="text-muted-foreground text-sm">사용하신 모든 폰트는 반드시 윤곽선 만들기(Create Outlines) 처리를 해주셔야 폰트 깨짐 현상을 방지할 수 있습니다.</p>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <div className="w-1.5 h-1.5 rounded-full bg-secondary mt-2 shrink-0"></div>
                <div>
                  <h4 className="font-bold text-lg mb-1">컬러 설정</h4>
                  <p className="text-muted-foreground text-sm">모든 작업물은 CMYK 모드로 작업해주시기 바라며, 팬톤(Pantone) 컬러 코드를 지정해주시면 더욱 정확한 색상 표현이 가능합니다.</p>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section>
          <div className="text-center mb-12">
            <h2 className="text-3xl font-serif font-bold text-primary mb-4">자주 묻는 질문</h2>
            <div className="w-12 h-1 bg-secondary mx-auto"></div>
          </div>

          <div className="max-w-3xl mx-auto">
            {faqs.length > 0 ? (
              <Accordion type="single" collapsible className="w-full">
                {faqs.map((faq) => (
                  <AccordionItem key={faq.id} value={faq.id} className="border-border/50">
                    <AccordionTrigger className="text-left font-medium text-lg hover:text-secondary transition-colors py-6">
                      <span className="mr-4 text-secondary">Q.</span> {faq.question}
                    </AccordionTrigger>
                    <AccordionContent className="text-muted-foreground leading-relaxed pb-6 text-base whitespace-pre-wrap">
                      <span className="font-bold text-primary mr-4">A.</span> {faq.answer}
                    </AccordionContent>
                  </AccordionItem>
                ))}
              </Accordion>
            ) : (
              <div className="text-center py-10 text-muted-foreground">
                등록된 질문이 없습니다.
              </div>
            )}
          </div>
        </section>
      </div>

      <QuoteCTASection />
    </div>
  );
}
