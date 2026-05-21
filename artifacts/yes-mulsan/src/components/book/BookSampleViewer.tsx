import { useCallback, useEffect, useRef, useState, type KeyboardEvent, type PointerEvent } from "react";
import { ArrowLeft, ArrowRight, BookOpen } from "lucide-react";
import { Button } from "@/components/ui/button";
import { bookSampleSpreads } from "@/data/book-sample-data";
import { cn } from "@/lib/utils";
import { BookPage, BookSpread } from "./BookSpread";

type TurnDirection = "next" | "prev";

type TurningState = {
  direction: TurnDirection;
  targetIndex: number;
};

export function BookSampleViewer() {
  const [spreadIndex, setSpreadIndex] = useState(0);
  const [turning, setTurning] = useState<TurningState | null>(null);
  const pointerStartX = useRef<number | null>(null);
  const timeoutRef = useRef<number | null>(null);

  const currentSpread = bookSampleSpreads[spreadIndex];
  const targetSpread = turning ? bookSampleSpreads[turning.targetIndex] : null;
  const isFirst = spreadIndex === 0;
  const isLast = spreadIndex === bookSampleSpreads.length - 1;

  const clearTurnTimeout = useCallback(() => {
    if (timeoutRef.current) {
      window.clearTimeout(timeoutRef.current);
      timeoutRef.current = null;
    }
  }, []);

  const startTurn = useCallback(
    (direction: TurnDirection) => {
      if (turning) return;

      const targetIndex = direction === "next" ? spreadIndex + 1 : spreadIndex - 1;
      if (targetIndex < 0 || targetIndex >= bookSampleSpreads.length) return;

      clearTurnTimeout();
      setTurning({ direction, targetIndex });

      const prefersDesktopFlip =
        typeof window !== "undefined" &&
        window.matchMedia("(min-width: 768px)").matches;

      timeoutRef.current = window.setTimeout(
        () => {
          setSpreadIndex(targetIndex);
          setTurning(null);
          timeoutRef.current = null;
        },
        prefersDesktopFlip ? 660 : 260,
      );
    },
    [clearTurnTimeout, spreadIndex, turning],
  );

  const jumpToSpread = useCallback(
    (targetIndex: number) => {
      if (turning || targetIndex === spreadIndex) return;
      if (targetIndex < 0 || targetIndex >= bookSampleSpreads.length) return;

      const direction = targetIndex > spreadIndex ? "next" : "prev";
      clearTurnTimeout();
      setTurning({ direction, targetIndex });

      const prefersDesktopFlip =
        typeof window !== "undefined" &&
        window.matchMedia("(min-width: 768px)").matches;

      timeoutRef.current = window.setTimeout(
        () => {
          setSpreadIndex(targetIndex);
          setTurning(null);
          timeoutRef.current = null;
        },
        prefersDesktopFlip ? 660 : 260,
      );
    },
    [clearTurnTimeout, spreadIndex, turning],
  );

  useEffect(() => clearTurnTimeout, [clearTurnTimeout]);

  const handlePointerDown = (event: PointerEvent<HTMLDivElement>) => {
    const target = event.target as HTMLElement;
    if (target.closest("a, button")) return;
    pointerStartX.current = event.clientX;
  };

  const handlePointerUp = (event: PointerEvent<HTMLDivElement>) => {
    if (pointerStartX.current === null) return;

    const dragDistance = event.clientX - pointerStartX.current;
    pointerStartX.current = null;

    if (Math.abs(dragDistance) < 56) return;
    startTurn(dragDistance < 0 ? "next" : "prev");
  };

  return (
    <section className="overflow-hidden bg-[#f6f1e8] px-4 py-20 md:px-8 xl:px-10">
      <div className="mx-auto max-w-6xl">
        <div className="mb-10 flex flex-col gap-5 md:flex-row md:items-end md:justify-between">
          <div>
            <div className="inline-flex items-center gap-2 border border-[#d8cdb8] bg-[#fbfaf5] px-3 py-2 text-xs font-bold uppercase tracking-[0.18em] text-[#b4895f]">
              <BookOpen className="h-4 w-4" />
              Label Sample Book
            </div>
            <h2 className="mt-4 text-4xl font-bold leading-tight text-primary md:text-5xl">
              라벨 샘플북
            </h2>
            <p className="mt-4 max-w-2xl text-base leading-relaxed text-muted-foreground md:text-lg">
              20년 동안 저희가 작업한 라벨입니다. 한 권의 샘플북처럼 살펴보세요.
            </p>
          </div>

          <div className="flex items-center gap-3">
            <Button
              type="button"
              variant="outline"
              className="h-11 rounded-none border-[#cdbb9f] bg-[#fbfaf5] px-4"
              onClick={() => startTurn("prev")}
              disabled={isFirst || Boolean(turning)}
              aria-label="이전 샘플북 페이지"
            >
              <ArrowLeft className="h-4 w-4" />
              이전
            </Button>
            <Button
              type="button"
              className="h-11 rounded-none bg-primary px-4 text-primary-foreground hover:bg-[#b4895f]"
              onClick={() => startTurn("next")}
              disabled={isLast || Boolean(turning)}
              aria-label="다음 샘플북 페이지"
            >
              다음
              <ArrowRight className="h-4 w-4" />
            </Button>
          </div>
        </div>

        <div
          className="book-flip-stage relative mx-auto max-w-5xl touch-pan-y select-none"
          onPointerDown={handlePointerDown}
          onPointerUp={handlePointerUp}
          onPointerCancel={() => {
            pointerStartX.current = null;
          }}
          onKeyDown={(event: KeyboardEvent<HTMLDivElement>) => {
            if (event.key === "ArrowRight") startTurn("next");
            if (event.key === "ArrowLeft") startTurn("prev");
          }}
          role="region"
          aria-label="라벨 샘플북"
          tabIndex={0}
        >
          <BookSpread spread={currentSpread} spreadIndex={spreadIndex} />

          {turning && targetSpread && (
            <div
              className={cn(
                "book-page-turner pointer-events-none absolute top-2 bottom-2 z-20 hidden w-1/2 md:block",
                turning.direction === "next"
                  ? "right-2 origin-left book-page-turn-next"
                  : "left-2 origin-right book-page-turn-prev",
              )}
            >
              <div className="book-page-face absolute inset-0 overflow-hidden border border-[#d8cdb8] bg-[#fbfaf5] shadow-[0_18px_38px_rgba(20,32,51,0.2)]">
                <BookPage
                  spread={currentSpread}
                  side={turning.direction === "next" ? "right" : "left"}
                  pageNumber={
                    turning.direction === "next"
                      ? spreadIndex * 2 + 2
                      : spreadIndex * 2 + 1
                  }
                  className="h-full min-h-full"
                />
              </div>
              <div className="book-page-face book-page-back absolute inset-0 overflow-hidden border border-[#d8cdb8] bg-[#fbfaf5] shadow-[0_18px_38px_rgba(20,32,51,0.18)]">
                <BookPage
                  spread={targetSpread}
                  side={turning.direction === "next" ? "left" : "right"}
                  pageNumber={
                    turning.direction === "next"
                      ? turning.targetIndex * 2 + 1
                      : turning.targetIndex * 2 + 2
                  }
                  className="h-full min-h-full"
                />
              </div>
            </div>
          )}
        </div>

        <div className="mt-8 flex flex-col items-center justify-between gap-4 md:flex-row">
          <p className="text-sm font-bold text-muted-foreground" aria-live="polite">
            {spreadIndex + 1} / {bookSampleSpreads.length} · {currentSpread.title}
          </p>
          <div className="flex gap-2" aria-label="샘플북 페이지 위치">
            {bookSampleSpreads.map((spread, index) => (
              <button
                key={spread.id}
                type="button"
                onClick={() => {
                  jumpToSpread(index);
                }}
                className={cn(
                  "h-2.5 transition-all",
                  index === spreadIndex
                    ? "w-8 bg-primary"
                    : "w-2.5 bg-[#cdbb9f] hover:bg-[#b4895f]",
                )}
                aria-label={`${index + 1}번째 샘플북 펼침면`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
