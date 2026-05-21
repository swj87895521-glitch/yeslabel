import { Link } from "wouter";
import {
  ArrowRight,
  CalendarDays,
  CheckCircle2,
  MessageSquareText,
  Package,
  Tag,
  Trello,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { QuoteCTASection } from "@/components/layout/QuoteCTASection";
import { LabelBoardInteractive } from "@/components/layout/LabelBoardInteractive";
import { BlankFlipbookSection } from "@/components/flipbook/BlankFlipbookSection";

const sideCards = [
  {
    label: "Visit Guide",
    title: "방문안내",
    description: "샘플 확인과 상담을 원하시는 고객님을 위한 방문 상담 안내입니다.",
    button: "방문안내 보기",
    href: "/contact",
    icon: CalendarDays,
    image: `${import.meta.env.BASE_URL}images/visit-guide-bg.jpg`,
  },
  {
    label: "Request Quote",
    title: "견적문의",
    description: "수량, 소재, 사이즈 정보를 바탕으로 맞춤 견적을 문의할 수 있습니다.",
    button: "견적문의 하기",
    href: "/custom-order",
    icon: MessageSquareText,
    image: `${import.meta.env.BASE_URL}images/quote-request-bg.jpg`,
  },
];

const productCategories = [
  { name: "직조라벨", icon: <Trello className="h-8 w-8" /> },
  { name: "케어라벨", icon: <CheckCircle2 className="h-8 w-8" /> },
  { name: "인쇄라벨", icon: <Package className="h-8 w-8" /> },
  { name: "사이즈라벨", icon: <CheckCircle2 className="h-8 w-8" /> },
  { name: "행택", icon: <Tag className="h-8 w-8" /> },
  { name: "테이프", icon: <Package className="h-8 w-8" /> },
  { name: "와펜/패치", icon: <Tag className="h-8 w-8" /> },
];

const selfDesignImage = `${import.meta.env.BASE_URL}images/self-design-card-bg.jpg`;

function HomeHeroLayout() {
  return (
    <section className="bg-[#eee8dc] px-4 py-6 md:px-8 md:py-8 xl:px-10">
      <div className="grid gap-6 lg:grid-cols-[minmax(0,2.2fr)_minmax(280px,0.9fr)]">
        <Link
          href="/self-design"
          className="group relative min-h-[520px] overflow-hidden border border-[#d8cdb8] bg-[#fbfaf5] shadow-sm transition-all duration-300 hover:border-[#d6a21c] hover:shadow-[0_18px_50px_rgba(80,57,12,0.14)]"
        >
          <article className="grid h-full min-h-[520px] gap-8 p-7 md:p-10 lg:grid-cols-[minmax(0,0.92fr)_minmax(0,1.08fr)] lg:items-center">
            <div className="relative z-10 flex h-full flex-col justify-center">
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#b4895f]">
                SELF DESIGN
              </p>
              <h1 className="mt-4 text-4xl font-serif font-bold leading-tight text-primary md:text-5xl">
                의류 라벨 제작 전문
                <br />
                예스라벨
              </h1>
              <p className="mt-5 max-w-md text-base leading-relaxed text-muted-foreground md:text-lg">
                원하는 문구를 입력하고 크기와 배치를 조정해 라벨 시안을 직접 만들어보세요.
              </p>
              <span className="mt-9 inline-flex w-fit items-center border border-primary bg-primary px-5 py-3 text-sm font-semibold text-primary-foreground transition-colors group-hover:border-[#d6a21c] group-hover:bg-[#d6a21c] group-hover:text-[#0f1d35]">
                셀프 디자인 시작하기
                <ArrowRight className="ml-2 h-4 w-4" />
              </span>
            </div>

            <div className="relative min-h-[260px] overflow-hidden border border-[#e5ded1] bg-[#f6f1e8] p-3 shadow-sm md:min-h-[360px]">
              <img
                src={selfDesignImage}
                alt="셀프 디자인 라벨 시안 예시"
                loading="eager"
                decoding="async"
                className="h-full min-h-[240px] w-full object-cover md:min-h-[336px]"
                draggable={false}
              />
              <div className="absolute inset-3 bg-gradient-to-t from-[#0f1d35]/24 via-transparent to-[#fbfaf5]/10" />
            </div>
          </article>
        </Link>

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-1">
          {sideCards.map((card) => {
            const Icon = card.icon;
            const hasImage = Boolean(card.image);
            return (
              <Link key={card.title} href={card.href}>
                <article
                  className={cn(
                    "relative flex min-h-[247px] flex-col justify-between overflow-hidden border border-[#d8cdb8] p-7 shadow-sm transition-colors",
                    hasImage
                      ? "bg-primary hover:border-[#d6a21c]"
                      : "bg-[#fbfaf5] hover:border-secondary/60",
                  )}
                  style={
                    hasImage
                      ? {
                          backgroundImage: `linear-gradient(135deg, rgba(15, 29, 53, 0.82), rgba(15, 29, 53, 0.30)), url(${card.image})`,
                          backgroundPosition: "center",
                          backgroundSize: "cover",
                        }
                      : undefined
                  }
                >
                  {hasImage && (
                    <div className="absolute inset-0 bg-gradient-to-t from-[#0f1d35]/65 via-transparent to-[#f6f1e8]/10" />
                  )}
                  <div className="relative z-10">
                    <div className="mb-4 flex items-center justify-between">
                      <p
                        className={cn(
                          "text-xs font-semibold uppercase",
                          hasImage ? "text-[#d6a21c]" : "text-secondary",
                        )}
                      >
                        {card.label}
                      </p>
                      <Icon
                        className={cn(
                          "h-5 w-5",
                          hasImage ? "text-[#f6f1e8]" : "text-primary",
                        )}
                      />
                    </div>
                    <h2
                      className={cn(
                        "text-3xl font-serif font-bold",
                        hasImage ? "text-[#fbfaf5]" : "text-primary",
                      )}
                    >
                      {card.title}
                    </h2>
                    <p
                      className={cn(
                        "mt-4 text-sm leading-relaxed",
                        hasImage
                          ? "text-[#fbfaf5]/82"
                          : "text-muted-foreground",
                      )}
                    >
                      {card.description}
                    </p>
                  </div>
                  <div
                    className={cn(
                      "relative z-10 mt-8 flex items-center text-sm font-medium",
                      hasImage ? "text-[#fbfaf5]" : "text-primary",
                    )}
                  >
                    {card.button}
                    <ArrowRight className="ml-2 h-4 w-4" />
                  </div>
                </article>
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export default function Home() {
  return (
    <div className="w-full">
      <HomeHeroLayout />
      <LabelBoardInteractive />
      <BlankFlipbookSection />

      <section className="bg-background px-4 py-20 md:px-8 xl:px-10">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="mb-4 text-3xl font-serif font-bold text-primary md:text-4xl">
            제품 카테고리
          </h2>
          <p className="text-lg text-muted-foreground">
            다양한 소재와 기법으로 제작하는 프리미엄 라벨을 만나보세요.
          </p>
        </div>

        <div className="mt-14 grid grid-cols-2 gap-4 md:grid-cols-3 md:gap-6 xl:grid-cols-7">
          {productCategories.map((category) => (
            <Link key={category.name} href="/products">
              <div className="group flex h-full cursor-pointer flex-col items-center border border-border bg-card p-6 text-center transition-all duration-300 hover:border-secondary/50 hover:shadow-lg md:p-8">
                <div className="mb-4 rounded-full bg-muted p-4 text-primary transition-colors group-hover:bg-secondary group-hover:text-secondary-foreground">
                  {category.icon}
                </div>
                <h3 className="text-base font-semibold text-foreground md:text-lg">
                  {category.name}
                </h3>
              </div>
            </Link>
          ))}
        </div>
      </section>

      <QuoteCTASection />
    </div>
  );
}
