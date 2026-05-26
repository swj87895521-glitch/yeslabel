import { Link } from "wouter";
import {
  ArrowRight,
  CalendarDays,
  MessageSquareText,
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

const selfDesignImage = `${import.meta.env.BASE_URL}images/self-design-editor-bg.png`;

function HomeHeroLayout() {
  return (
    <section className="bg-[#eee8dc] px-3 py-4 sm:px-4 sm:py-6 md:px-8 md:py-8 xl:px-10">
      <div className="grid min-w-0 gap-4 sm:gap-6 lg:grid-cols-[minmax(0,2.2fr)_minmax(280px,0.9fr)]">
        <Link
          href="/self-design"
          className="group relative min-w-0 overflow-hidden border border-[#d8cdb8] bg-primary shadow-sm transition-all duration-300 hover:border-[#d6a21c] hover:shadow-[0_18px_50px_rgba(80,57,12,0.14)] sm:min-h-[520px]"
          style={{
            backgroundImage: `linear-gradient(135deg, rgba(15, 29, 53, 0.68), rgba(15, 29, 53, 0.24)), url(${selfDesignImage})`,
            backgroundPosition: "center",
            backgroundRepeat: "no-repeat",
            backgroundSize: "contain",
          }}
        >
          <div className="absolute inset-0 bg-gradient-to-t from-[#0f1d35]/42 via-[#0f1d35]/10 to-[#f6f1e8]/0" />
          <article className="flex h-full min-w-0 p-5 sm:min-h-[520px] sm:p-7 md:p-10">
            <div className="relative z-10 flex h-full min-w-0 max-w-xl flex-col justify-center">
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#d6a21c]">
                SELF DESIGN
              </p>
              <h1 className="mt-4 text-3xl font-serif font-bold leading-snug text-[#fbfaf5] sm:text-4xl md:text-5xl md:leading-tight">
                셀프 디자인
              </h1>
              <p className="mt-4 max-w-md text-base leading-7 text-[#fbfaf5]/82 md:mt-5 md:text-lg md:leading-relaxed">
                원하는 문구를 입력하고 크기와 배치를 조정해 라벨 시안을 직접 만들어보세요.
              </p>
              <span className="mt-7 inline-flex min-h-12 w-full items-center justify-center border border-[#fbfaf5]/30 bg-[#fbfaf5] px-4 py-3 text-center text-sm font-semibold leading-snug text-primary transition-colors group-hover:border-[#d6a21c] group-hover:bg-[#d6a21c] group-hover:text-[#0f1d35] sm:mt-9 sm:w-fit sm:px-5">
                셀프 디자인 시작하기
                <ArrowRight className="ml-2 h-4 w-4 shrink-0" />
              </span>
            </div>

            <div className="hidden">
              <img
                src={selfDesignImage}
                alt="셀프 디자인 라벨 시안 예시"
                loading="eager"
                decoding="async"
                className="h-full min-h-[184px] w-full object-cover sm:min-h-[240px] md:min-h-[336px]"
                draggable={false}
              />
              <div className="absolute inset-3 bg-gradient-to-t from-[#0f1d35]/24 via-transparent to-[#fbfaf5]/10" />
            </div>
          </article>
        </Link>

        <div className="grid min-w-0 gap-4 sm:gap-6 md:grid-cols-2 lg:grid-cols-1">
          {sideCards.map((card) => {
            const Icon = card.icon;
            const hasImage = Boolean(card.image);
            return (
              <Link key={card.title} href={card.href}>
                <article
                  className={cn(
                    "relative flex min-h-[220px] min-w-0 flex-col justify-between overflow-hidden border border-[#d8cdb8] p-5 shadow-sm transition-colors sm:min-h-[247px] sm:p-7",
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
                    <div className="mb-4 flex items-center justify-between gap-3">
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
                          "h-5 w-5 shrink-0",
                          hasImage ? "text-[#f6f1e8]" : "text-primary",
                        )}
                      />
                    </div>
                    <h2
                      className={cn(
                        "text-2xl font-serif font-bold leading-tight sm:text-3xl",
                        hasImage ? "text-[#fbfaf5]" : "text-primary",
                      )}
                    >
                      {card.title}
                    </h2>
                    <p
                      className={cn(
                        "mt-4 text-sm leading-6",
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
                      "relative z-10 mt-7 flex min-h-11 items-center text-sm font-medium sm:mt-8",
                      hasImage ? "text-[#fbfaf5]" : "text-primary",
                    )}
                  >
                    {card.button}
                    <ArrowRight className="ml-2 h-4 w-4 shrink-0" />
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

      <QuoteCTASection />
    </div>
  );
}
