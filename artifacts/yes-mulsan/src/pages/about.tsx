import { QuoteCTASection } from "@/components/layout/QuoteCTASection";
import { companyInfo } from "@/data/company-info";

const strengths = [
  {
    title: "정교한 제작",
    desc: "라벨의 소재, 직조 밀도, 컬러 표현까지 브랜드 톤에 맞춰 세밀하게 제작합니다.",
  },
  {
    title: "안정적인 상담",
    desc: "처음 라벨을 제작하는 고객도 이해하기 쉽도록 사이즈, 소재, 접지 방식까지 함께 안내합니다.",
  },
  {
    title: "맞춤형 제안",
    desc: "의류 브랜드, 유니폼, 굿즈, 패키지 등 사용 목적에 맞는 라벨 구성을 제안합니다.",
  },
];

export default function About() {
  return (
    <div className="w-full">
      <div className="relative overflow-hidden bg-primary py-24 md:py-32">
        <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1558024920-b41e1887dc32?q=80&w=2574&auto=format&fit=crop')] bg-cover bg-center opacity-10" />
        <div className="container relative z-10 mx-auto px-4 text-center md:px-8">
          <h1 className="mb-6 text-4xl font-serif font-bold text-white md:text-5xl lg:text-6xl">
            브랜드의 디테일을
            <br />
            완성하는 라벨 제작
          </h1>
          <p className="mx-auto max-w-2xl text-lg font-light text-white/80 md:text-xl">
            예스라벨은 의류 라벨과 부자재 제작을 통해 브랜드의 첫인상을 정교하게 완성합니다.
          </p>
        </div>
      </div>

      <div className="container mx-auto px-4 py-20 md:px-8 md:py-32">
        <div className="mb-32 grid grid-cols-1 items-center gap-16 md:grid-cols-2 md:gap-24">
          <div>
            <h2 className="mb-6 text-3xl font-serif font-bold text-primary md:text-4xl">
              작은 라벨 하나에도
              <br />
              <span className="text-secondary">브랜드의 기준</span>을 담습니다.
            </h2>
            <p className="mb-6 text-lg leading-relaxed text-muted-foreground">
              예스라벨은 직조라벨, 케어라벨, 인쇄라벨, 사이즈라벨, 행택, 테이프,
              와펜/패치까지 의류 브랜드에 필요한 다양한 부자재를 상담하고 제작합니다.
            </p>
            <p className="text-lg leading-relaxed text-muted-foreground">
              상담부터 시안 확인, 제작 사양 정리까지 고객이 이해하기 쉬운 방식으로 안내하며,
              브랜드에 맞는 소재와 제작 방식을 함께 찾아드립니다.
            </p>
          </div>
          <div className="relative aspect-square bg-muted md:aspect-[4/3]">
            <img
              src="https://images.unsplash.com/photo-1612423284934-2850a4ea6b0f?q=80&w=2670&auto=format&fit=crop"
              alt="라벨 제작 공정 이미지"
              className="h-full w-full object-cover"
            />
          </div>
        </div>

        <div className="mb-32 grid grid-cols-1 gap-8 md:grid-cols-3">
          {strengths.map((item, idx) => (
            <div key={item.title} className="border border-border bg-card p-8">
              <div className="mb-4 text-3xl font-serif font-bold text-secondary">
                0{idx + 1}
              </div>
              <h3 className="mb-4 text-xl font-bold text-primary">{item.title}</h3>
              <p className="leading-relaxed text-muted-foreground">{item.desc}</p>
            </div>
          ))}
        </div>

        <div className="border border-border bg-muted/30 p-8 md:p-16">
          <div className="mb-12 text-center">
            <h2 className="mb-4 text-3xl font-serif font-bold text-primary">
              회사 정보
            </h2>
            <div className="mx-auto h-1 w-12 bg-secondary" />
          </div>
          <div className="mx-auto max-w-2xl">
            <dl className="space-y-6">
              <div className="flex border-b border-border pb-6">
                <dt className="w-32 shrink-0 font-bold text-primary">상호명</dt>
                <dd className="text-muted-foreground">{companyInfo.companyName}</dd>
              </div>
              <div className="flex border-b border-border pb-6">
                <dt className="w-32 shrink-0 font-bold text-primary">대표자</dt>
                <dd className="text-muted-foreground">
                  {companyInfo.representativeName}
                </dd>
              </div>
              <div className="flex border-b border-border pb-6">
                <dt className="w-32 shrink-0 font-bold text-primary">사업분야</dt>
                <dd className="text-muted-foreground">
                  의류 라벨 및 부자재 제작, 상담
                </dd>
              </div>
              <div className="flex border-b border-border pb-6">
                <dt className="w-32 shrink-0 font-bold text-primary">소재지</dt>
                <dd className="text-muted-foreground">{companyInfo.address}</dd>
              </div>
              <div className="flex border-b border-border pb-6">
                <dt className="w-32 shrink-0 font-bold text-primary">문의번호</dt>
                <dd className="text-muted-foreground">{companyInfo.phone}</dd>
              </div>
              <div className="flex pb-2">
                <dt className="w-32 shrink-0 font-bold text-primary">이메일</dt>
                <dd className="text-muted-foreground">{companyInfo.email}</dd>
              </div>
            </dl>
          </div>
        </div>
      </div>

      <QuoteCTASection />
    </div>
  );
}
