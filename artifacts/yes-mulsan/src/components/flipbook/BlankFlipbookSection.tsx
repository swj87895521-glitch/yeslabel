import { ArrowRight, BookOpen } from "lucide-react";
import { Link } from "wouter";
import { FlipbookViewer } from "./FlipbookViewer";

export function BlankFlipbookSection() {
  return (
    <section className="overflow-hidden bg-[#f6f1e8] px-3 py-14 sm:px-4 sm:py-20 md:px-8 xl:px-10">
      <div className="mx-auto mb-10 max-w-6xl">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2 border border-[#d8cdb8] bg-[#fbfaf5] px-3 py-2 text-xs font-bold uppercase tracking-[0.18em] text-[#b4895f]">
              <BookOpen className="h-4 w-4" />
              Production Portfolio
            </div>
            <h2 className="mt-4 text-3xl font-bold leading-tight text-primary sm:text-4xl md:text-5xl">
              제작사례
            </h2>
            <p className="mt-4 max-w-2xl text-base leading-7 text-muted-foreground md:text-lg md:leading-relaxed">
              예스라벨이 작업해온 다양한 라벨 제작 사례를 한 권의
              샘플북처럼 살펴보세요.
            </p>
          </div>

          <Link
            href="/portfolio"
            className="inline-flex min-h-12 w-full items-center justify-center border border-primary bg-primary px-5 py-3 text-center text-sm font-semibold leading-snug text-primary-foreground transition-colors hover:border-[#d6a21c] hover:bg-[#d6a21c] hover:text-[#0f1d35] sm:w-fit"
          >
            제작사례 보러가기
            <ArrowRight className="ml-2 h-4 w-4" />
          </Link>
        </div>
      </div>

      <FlipbookViewer />
    </section>
  );
}
