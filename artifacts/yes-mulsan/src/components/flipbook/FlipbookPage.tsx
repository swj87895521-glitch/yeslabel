import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

type FlipbookPageProps = {
  side: "left" | "right";
  contentLayer?: ReactNode;
  className?: string;
};

export function FlipbookPage({ side, contentLayer, className }: FlipbookPageProps) {
  return (
    <article
      className={cn(
        "relative h-full min-h-[320px] overflow-hidden border-[#e0d5c4] bg-[#fffefb]",
        "shadow-[inset_0_0_38px_rgba(180,137,95,0.10)] md:min-h-[520px]",
        side === "left"
          ? "border-r md:rounded-l-[2px]"
          : "border-l md:rounded-r-[2px]",
        className,
      )}
      aria-label={side === "left" ? "왼쪽 빈 종이 페이지" : "오른쪽 빈 종이 페이지"}
    >
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_22%_16%,rgba(255,255,255,0.9),transparent_30%),linear-gradient(115deg,rgba(180,137,95,0.055),transparent_34%,rgba(15,29,53,0.025)_100%)]" />
      <div
        className={cn(
          "pointer-events-none absolute inset-y-0 w-16",
          side === "left"
            ? "right-0 bg-gradient-to-l from-[#142033]/10 via-[#b4895f]/5 to-transparent"
            : "left-0 bg-gradient-to-r from-[#142033]/10 via-[#b4895f]/5 to-transparent",
        )}
      />
      <div
        className="flipbook-content-layer absolute inset-5 z-10 md:inset-9"
        data-flipbook-content-layer={side}
      >
        {contentLayer}
      </div>
    </article>
  );
}
