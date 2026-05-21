import type { CSSProperties } from "react";
import { Link } from "wouter";
import type { BookSampleItem } from "@/types/book";
import { cn } from "@/lib/utils";

type BookItemProps = {
  item: BookSampleItem;
};

export function BookItem({ item }: BookItemProps) {
  const itemStyle: CSSProperties = {
    left: `${item.position.x}%`,
    top: `${item.position.y}%`,
    width: `${item.position.width}%`,
    transform: `rotate(${item.position.rotate ?? 0}deg)`,
    zIndex: item.position.zIndex ?? 1,
  };

  const content = (
    <figure className="group relative transition-transform duration-300 hover:-translate-y-1 focus-visible:-translate-y-1">
      <span className="pointer-events-none absolute -top-3 left-1/2 z-10 h-5 w-16 -translate-x-1/2 rotate-[-2deg] bg-[#d8cdb8]/75 shadow-sm" />
      <img
        src={item.image}
        alt={item.name}
        loading="lazy"
        decoding="async"
        className="block w-full select-none drop-shadow-[0_12px_18px_rgba(20,32,51,0.18)] transition duration-300 group-hover:drop-shadow-[0_16px_24px_rgba(20,32,51,0.25)]"
        draggable={false}
      />
      <figcaption className="pointer-events-none absolute left-1/2 top-full mt-2 -translate-x-1/2 whitespace-nowrap border border-[#d8cdb8] bg-[#fbfaf5]/95 px-3 py-1 text-xs font-bold text-primary opacity-0 shadow-sm transition-opacity duration-200 group-hover:opacity-100 group-focus-visible:opacity-100">
        {item.name}
      </figcaption>
    </figure>
  );

  if (item.href) {
    return (
      <Link
        href={item.href}
        aria-label={`${item.name} 상세 보기`}
        className={cn(
          "absolute block outline-none focus-visible:ring-2 focus-visible:ring-[#b4895f] focus-visible:ring-offset-2 focus-visible:ring-offset-[#fbfaf5]",
        )}
        style={itemStyle}
      >
        {content}
      </Link>
    );
  }

  return (
    <div className="absolute" style={itemStyle}>
      {content}
    </div>
  );
}
