import {
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
  type PointerEvent,
  type ReactNode,
} from "react";
import { cn } from "@/lib/utils";
import { FlipbookPage } from "./FlipbookPage";
import { FlipControls } from "./FlipControls";

type FlipDirection = "next" | "prev";

type FlipState = {
  direction: FlipDirection;
  targetIndex: number;
};

export type BlankFlipbookSpread = {
  id: string;
  leftPageContentLayer?: ReactNode;
  rightPageContentLayer?: ReactNode;
};

type FlipbookViewerProps = {
  spreads?: BlankFlipbookSpread[];
};

const defaultBlankSpreads: BlankFlipbookSpread[] = [
  { id: "blank-spread-01" },
  { id: "blank-spread-02" },
  { id: "blank-spread-03" },
  { id: "blank-spread-04" },
];

const flipDuration = 900;
const reducedMotionDuration = 220;
const swipeThreshold = 56;

function usePrefersReducedMotion() {
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);

  useEffect(() => {
    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    const handleChange = () => setPrefersReducedMotion(media.matches);

    handleChange();
    media.addEventListener("change", handleChange);

    return () => {
      media.removeEventListener("change", handleChange);
    };
  }, []);

  return prefersReducedMotion;
}

export function FlipbookViewer({ spreads = defaultBlankSpreads }: FlipbookViewerProps) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [flipState, setFlipState] = useState<FlipState | null>(null);
  const timeoutRef = useRef<number | null>(null);
  const pointerStartX = useRef<number | null>(null);
  const prefersReducedMotion = usePrefersReducedMotion();

  const safeSpreads = useMemo(
    () => (spreads.length > 0 ? spreads : defaultBlankSpreads),
    [spreads],
  );
  const currentSpread = safeSpreads[currentIndex] ?? safeSpreads[0];
  const targetSpread = flipState ? safeSpreads[flipState.targetIndex] : null;

  const clearFlipTimeout = useCallback(() => {
    if (timeoutRef.current) {
      window.clearTimeout(timeoutRef.current);
      timeoutRef.current = null;
    }
  }, []);

  const startFlip = useCallback(
    (direction: FlipDirection) => {
      if (flipState) return;

      const targetIndex = direction === "next" ? currentIndex + 1 : currentIndex - 1;
      if (targetIndex < 0 || targetIndex >= safeSpreads.length) return;

      clearFlipTimeout();
      setFlipState({ direction, targetIndex });

      timeoutRef.current = window.setTimeout(
        () => {
          setCurrentIndex(targetIndex);
          setFlipState(null);
          timeoutRef.current = null;
        },
        prefersReducedMotion ? reducedMotionDuration : flipDuration,
      );
    },
    [clearFlipTimeout, currentIndex, flipState, prefersReducedMotion, safeSpreads.length],
  );

  useEffect(() => clearFlipTimeout, [clearFlipTimeout]);

  const handlePointerDown = (event: PointerEvent<HTMLDivElement>) => {
    const target = event.target as HTMLElement;
    if (target.closest("button, a")) return;
    pointerStartX.current = event.clientX;
  };

  const handlePointerUp = (event: PointerEvent<HTMLDivElement>) => {
    if (pointerStartX.current === null) return;

    const dragDistance = event.clientX - pointerStartX.current;
    pointerStartX.current = null;

    if (Math.abs(dragDistance) < swipeThreshold) return;
    startFlip(dragDistance < 0 ? "next" : "prev");
  };

  return (
    <div className="mx-auto max-w-6xl min-w-0">
      <div
        className="blank-flipbook-stage relative mx-auto max-w-5xl min-w-0 touch-pan-y select-none outline-none"
        onPointerDown={handlePointerDown}
        onPointerUp={handlePointerUp}
        onPointerCancel={() => {
          pointerStartX.current = null;
        }}
        onKeyDown={(event) => {
          if (event.key === "ArrowRight") startFlip("next");
          if (event.key === "ArrowLeft") startFlip("prev");
        }}
        role="region"
        aria-label="빈 흰 종이 플립북 샘플북"
        tabIndex={0}
      >
        <div className="pointer-events-none absolute -inset-x-4 bottom-2 top-6 hidden bg-[#d6c8b2] opacity-25 shadow-[0_22px_55px_rgba(20,32,51,0.16)] md:block" />
        <div className="pointer-events-none absolute -right-3 top-8 hidden h-[calc(100%-4rem)] w-7 border border-[#d8cdb8] bg-[#f4eadb] shadow-md md:block" />
        <div className="pointer-events-none absolute -right-6 top-12 hidden h-[calc(100%-6rem)] w-7 border border-[#d8cdb8] bg-[#efe2cd] shadow-md md:block" />
        <div className="pointer-events-none absolute -left-3 top-8 hidden h-[calc(100%-4rem)] w-7 border border-[#d8cdb8] bg-[#f4eadb] shadow-md md:block" />
        <div className="pointer-events-none absolute -left-6 top-12 hidden h-[calc(100%-6rem)] w-7 border border-[#d8cdb8] bg-[#efe2cd] shadow-md md:block" />

        <div className="relative overflow-hidden border border-[#cdbb9f] bg-[#bba586] p-1.5 shadow-[0_28px_74px_rgba(20,32,51,0.20)] sm:p-2">
          <div className="relative grid min-h-[300px] overflow-hidden border border-[#ddd1be] bg-[#fffefb] sm:min-h-[340px] md:grid-cols-2 md:min-h-[540px]">
            <FlipbookPage side="left" contentLayer={currentSpread.leftPageContentLayer} />
            <FlipbookPage side="right" contentLayer={currentSpread.rightPageContentLayer} />

            <div className="pointer-events-none absolute inset-y-0 left-1/2 hidden w-12 -translate-x-1/2 bg-[linear-gradient(90deg,rgba(15,29,53,0.12),rgba(255,255,255,0.46),rgba(15,29,53,0.10))] md:block" />
            <div className="pointer-events-none absolute inset-y-8 left-1/2 hidden w-px -translate-x-1/2 bg-[#9c8a72]/55 md:block" />
            <div className="pointer-events-none absolute inset-x-0 bottom-0 h-12 bg-gradient-to-t from-[#142033]/8 to-transparent" />
          </div>
        </div>

        {flipState && targetSpread && (
          <div
            className={cn(
              "blank-flipbook-turner pointer-events-none absolute top-2 bottom-2 z-30 hidden w-[calc(50%-0.5rem)] md:block",
              flipState.direction === "next"
                ? "right-2 origin-left blank-flipbook-next"
                : "left-2 origin-right blank-flipbook-prev",
            )}
          >
            <div className="blank-flipbook-face absolute inset-0 overflow-hidden border border-[#ddd1be] bg-[#fffefb] shadow-[0_20px_42px_rgba(20,32,51,0.24)]">
              <FlipbookPage
                side={flipState.direction === "next" ? "right" : "left"}
                contentLayer={
                  flipState.direction === "next"
                    ? currentSpread.rightPageContentLayer
                    : currentSpread.leftPageContentLayer
                }
                className="h-full min-h-full"
              />
            </div>
            <div className="blank-flipbook-face blank-flipbook-back absolute inset-0 overflow-hidden border border-[#ddd1be] bg-[#fffefb] shadow-[0_20px_42px_rgba(20,32,51,0.20)]">
              <FlipbookPage
                side={flipState.direction === "next" ? "left" : "right"}
                contentLayer={
                  flipState.direction === "next"
                    ? targetSpread.leftPageContentLayer
                    : targetSpread.rightPageContentLayer
                }
                className="h-full min-h-full"
              />
            </div>
          </div>
        )}
      </div>

      <div className="mt-8">
        <FlipControls
          currentIndex={currentIndex}
          total={safeSpreads.length}
          isFlipping={Boolean(flipState)}
          onPrev={() => startFlip("prev")}
          onNext={() => startFlip("next")}
        />
      </div>
    </div>
  );
}
