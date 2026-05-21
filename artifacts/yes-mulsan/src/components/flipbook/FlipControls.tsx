import { ArrowLeft, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";

type FlipControlsProps = {
  currentIndex: number;
  total: number;
  isFlipping: boolean;
  onPrev: () => void;
  onNext: () => void;
};

export function FlipControls({
  currentIndex,
  total,
  isFlipping,
  onPrev,
  onNext,
}: FlipControlsProps) {
  return (
    <div className="flex flex-col items-center justify-between gap-4 md:flex-row">
      <p className="text-sm font-semibold text-muted-foreground" aria-live="polite">
        {currentIndex + 1} / {total}
      </p>
      <div className="flex items-center gap-3">
        <Button
          type="button"
          variant="outline"
          className="h-11 min-w-24 rounded-none border-[#cdbb9f] bg-[#fbfaf5] px-4"
          onClick={onPrev}
          disabled={currentIndex === 0 || isFlipping}
          aria-label="이전 플립북 페이지"
        >
          <ArrowLeft className="h-4 w-4" />
          이전
        </Button>
        <Button
          type="button"
          className="h-11 min-w-24 rounded-none bg-primary px-4 text-primary-foreground hover:bg-[#b4895f]"
          onClick={onNext}
          disabled={currentIndex === total - 1 || isFlipping}
          aria-label="다음 플립북 페이지"
        >
          다음
          <ArrowRight className="h-4 w-4" />
        </Button>
      </div>
    </div>
  );
}
