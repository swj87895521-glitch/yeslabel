import type { BookPageSide, BookSpread as BookSpreadType } from "@/types/book";
import { cn } from "@/lib/utils";
import { BookItem } from "./BookItem";

type BookPageProps = {
  spread: BookSpreadType;
  side: BookPageSide;
  pageNumber: number;
  className?: string;
};

export function BookPage({ spread, side, pageNumber, className }: BookPageProps) {
  const pageItems = spread.items.filter((item) => item.page === side);
  const isLeft = side === "left";

  return (
    <article
      className={cn(
        "relative min-h-[430px] overflow-hidden bg-[#fbfaf5] px-5 py-6 shadow-[inset_0_0_32px_rgba(180,137,95,0.12)] md:min-h-[560px] md:px-7 md:py-8",
        isLeft ? "md:rounded-l-[2px]" : "md:rounded-r-[2px]",
        className,
      )}
    >
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_20%_15%,rgba(255,255,255,0.82),transparent_32%),linear-gradient(135deg,rgba(180,137,95,0.08),transparent_30%,rgba(15,29,53,0.03)_100%)]" />
      <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-white/80" />
      <div className="relative z-10 flex items-start justify-between gap-4">
        <div>
          <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#b4895f]">
            Yes Moolsan Sample Book
          </p>
          {isLeft ? (
            <>
              <h3 className="mt-2 text-3xl font-bold leading-tight text-primary md:text-4xl">
                {spread.title}
              </h3>
              {spread.subtitle && (
                <p className="mt-3 max-w-[18rem] text-sm leading-relaxed text-muted-foreground">
                  {spread.subtitle}
                </p>
              )}
            </>
          ) : (
            <p className="mt-2 max-w-[16rem] text-sm leading-relaxed text-muted-foreground">
              실제 샘플북에 붙인 라벨처럼 소재별 질감과 크기감을 확인해보세요.
            </p>
          )}
        </div>
        <span className="text-xs font-bold text-[#b4895f]">{String(pageNumber).padStart(2, "0")}</span>
      </div>

      <div className="absolute inset-x-5 bottom-12 top-28 md:inset-x-7 md:bottom-14 md:top-36">
        {pageItems.map((item) => (
          <BookItem key={item.id} item={item} />
        ))}
      </div>

      <div className="pointer-events-none absolute bottom-5 left-7 right-7 flex items-center justify-between text-[11px] font-bold uppercase tracking-[0.16em] text-[#b4895f]/80">
        <span>{isLeft ? "material archive" : "premium label"}</span>
        <span>{spread.id.replaceAll("-", " ")}</span>
      </div>
    </article>
  );
}

type BookSpreadProps = {
  spread: BookSpreadType;
  spreadIndex: number;
  className?: string;
};

export function BookSpread({ spread, spreadIndex, className }: BookSpreadProps) {
  return (
    <div
      className={cn(
        "relative overflow-hidden border border-[#cdbb9f] bg-[#bca78a] p-2 shadow-[0_24px_70px_rgba(20,32,51,0.18)]",
        className,
      )}
    >
      <div className="relative grid overflow-hidden border border-[#d8cdb8] bg-[#fbfaf5] md:grid-cols-2">
        <BookPage spread={spread} side="left" pageNumber={spreadIndex * 2 + 1} className="border-b border-[#e5ded1] md:border-b-0 md:border-r" />
        <BookPage spread={spread} side="right" pageNumber={spreadIndex * 2 + 2} />
        <div className="pointer-events-none absolute inset-y-0 left-1/2 hidden w-10 -translate-x-1/2 bg-[linear-gradient(90deg,rgba(15,29,53,0.12),rgba(255,255,255,0.22),rgba(15,29,53,0.10))] md:block" />
        <div className="pointer-events-none absolute inset-y-6 left-1/2 hidden w-px -translate-x-1/2 bg-[#9c8a72]/60 md:block" />
      </div>
    </div>
  );
}
