import { QuoteCTASection } from "@/components/layout/QuoteCTASection";

export default function About() {
  return (
    <div className="w-full">
      {/* Hero */}
      <div className="relative py-24 md:py-32 bg-primary overflow-hidden">
        <div className="absolute inset-0 opacity-10 bg-[url('https://images.unsplash.com/photo-1558024920-b41e1887dc32?q=80&w=2574&auto=format&fit=crop')] bg-cover bg-center"></div>
        <div className="container mx-auto px-4 md:px-8 relative z-10 text-center">
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-serif font-bold text-white mb-6">
            브랜드의 시작과 끝을<br />완성하는 디테일
          </h1>
          <p className="text-lg md:text-xl text-white/80 max-w-2xl mx-auto font-light">
            최고의 품질과 정교한 기술력으로 프리미엄 의류 부자재를 만듭니다.
          </p>
        </div>
      </div>

      <div className="container mx-auto px-4 md:px-8 py-20 md:py-32">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-16 md:gap-24 items-center mb-32">
          <div>
            <h2 className="text-3xl md:text-4xl font-serif font-bold text-primary mb-6">
              우리는 작은 디테일이<br />
              <span className="text-secondary">큰 차이</span>를 만든다고 믿습니다.
            </h2>
            <p className="text-muted-foreground text-lg leading-relaxed mb-6">
              예스물산은 20년 이상의 축적된 노하우와 기술력을 바탕으로 국내외 수많은 브랜드의 라벨과 부자재를 제작해왔습니다. 
            </p>
            <p className="text-muted-foreground text-lg leading-relaxed">
              최첨단 직조 설비와 전문 인력을 갖추고 기획부터 생산, 납품까지 원스톱 솔루션을 제공하며 파트너사의 브랜드 가치를 극대화하는데 기여하고 있습니다.
            </p>
          </div>
          <div className="aspect-square md:aspect-[4/3] bg-muted relative">
            <img 
              src="https://images.unsplash.com/photo-1612423284934-2850a4ea6b0f?q=80&w=2670&auto=format&fit=crop" 
              alt="Sewing machine detail" 
              className="w-full h-full object-cover"
            />
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-32">
          {[
            {
              title: "최고의 품질",
              desc: "엄격한 품질 관리 시스템을 통해 불량률 제로에 도전하며, 최고급 원사와 소재만을 사용하여 브랜드의 품격을 높입니다."
            },
            {
              title: "정확한 납기",
              desc: "효율적인 생산 시스템과 체계적인 공정 관리로 고객과의 약속인 납기일을 철저히 준수합니다."
            },
            {
              title: "맞춤 컨설팅",
              desc: "브랜드의 컨셉과 디자인에 가장 적합한 라벨 소재와 제작 방식을 제안하는 전문 컨설팅을 제공합니다."
            }
          ].map((item, idx) => (
            <div key={idx} className="p-8 border border-border bg-card">
              <div className="text-3xl font-serif font-bold text-secondary mb-4">0{idx + 1}</div>
              <h3 className="text-xl font-bold text-primary mb-4">{item.title}</h3>
              <p className="text-muted-foreground leading-relaxed">{item.desc}</p>
            </div>
          ))}
        </div>

        <div className="bg-muted/30 p-8 md:p-16 border border-border">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-serif font-bold text-primary mb-4">회사 정보</h2>
            <div className="w-12 h-1 bg-secondary mx-auto"></div>
          </div>
          <div className="max-w-2xl mx-auto">
            <dl className="space-y-6">
              <div className="flex border-b border-border pb-6">
                <dt className="w-32 font-bold text-primary shrink-0">상호명</dt>
                <dd className="text-muted-foreground">예스물산</dd>
              </div>
              <div className="flex border-b border-border pb-6">
                <dt className="w-32 font-bold text-primary shrink-0">대표이사</dt>
                <dd className="text-muted-foreground">김대표</dd>
              </div>
              <div className="flex border-b border-border pb-6">
                <dt className="w-32 font-bold text-primary shrink-0">사업분야</dt>
                <dd className="text-muted-foreground">의류 라벨 및 부자재 제조, 도소매</dd>
              </div>
              <div className="flex border-b border-border pb-6">
                <dt className="w-32 font-bold text-primary shrink-0">소재지</dt>
                <dd className="text-muted-foreground">서울특별시 중구 동호로 123 예스빌딩 1층</dd>
              </div>
            </dl>
          </div>
        </div>
      </div>

      <QuoteCTASection />
    </div>
  );
}
