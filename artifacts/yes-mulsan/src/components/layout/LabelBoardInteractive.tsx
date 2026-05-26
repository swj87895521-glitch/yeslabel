import { useRef, useState } from "react";
import { useLocation } from "wouter";
import { cn } from "@/lib/utils";

type Hotspot = {
  id: string;
  label: string;
  href: string;
  x: number;
  y: number;
  width: number;
  height: number;
  shape?: "rect" | "circle";
};

type DragState = {
  id: string;
  startX: number;
  startY: number;
  offsetX: number;
  offsetY: number;
  dragging: boolean;
};

const hotspots: Hotspot[] = [
  {
    id: "woven-label",
    label: "직조라벨",
    href: "/products/woven-label",
    x: 10.1,
    y: 15.2,
    width: 45.1,
    height: 22.2,
  },
  {
    id: "size-label",
    label: "사이즈라벨",
    href: "/products/size-label",
    x: 18.3,
    y: 46.2,
    width: 27.2,
    height: 9.2,
  },
  {
    id: "care-label",
    label: "케어라벨",
    href: "/products/care-label",
    x: 12.3,
    y: 60.3,
    width: 37.5,
    height: 10,
  },
  {
    id: "printed-label",
    label: "인쇄라벨",
    href: "/products/printed-label",
    x: 7,
    y: 78,
    width: 18.9,
    height: 16.6,
  },
  {
    id: "tapes",
    label: "테이프",
    href: "/products/tapes",
    x: 31.5,
    y: 81.2,
    width: 32.7,
    height: 10,
  },
  {
    id: "hang-tag",
    label: "행택",
    href: "/products/hang-tag",
    x: 60.2,
    y: 20.5,
    width: 27.6,
    height: 48.7,
  },
  {
    id: "wappen-patches",
    label: "와펜/패치",
    href: "/products/wappen-patches",
    x: 76.3,
    y: 77.5,
    width: 12.4,
    height: 17.5,
    shape: "circle",
  },
];

const dragThreshold = 6;

export function LabelBoardInteractive() {
  const [, setLocation] = useLocation();
  const activePointerId = useRef<number | null>(null);
  const [hoveredId, setHoveredId] = useState<string | null>(null);
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [dragState, setDragState] = useState<DragState | null>(null);

  const selectedHotspot =
    hotspots.find((hotspot) => hotspot.id === selectedId) ?? null;
  const hoveredHotspot =
    hotspots.find((hotspot) => hotspot.id === hoveredId) ?? null;

  const navigateTo = (href: string) => {
    setLocation(href);
  };

  const handlePointerDown = (
    event: React.PointerEvent<HTMLButtonElement>,
    hotspot: Hotspot,
  ) => {
    activePointerId.current = event.pointerId;
    event.currentTarget.setPointerCapture(event.pointerId);
    setSelectedId(hotspot.id);
    setDragState({
      id: hotspot.id,
      startX: event.clientX,
      startY: event.clientY,
      offsetX: 0,
      offsetY: 0,
      dragging: false,
    });
  };

  const handlePointerMove = (event: React.PointerEvent<HTMLButtonElement>) => {
    if (!dragState || activePointerId.current !== event.pointerId) {
      return;
    }

    const diffX = event.clientX - dragState.startX;
    const diffY = event.clientY - dragState.startY;
    const distance = Math.hypot(diffX, diffY);

    setDragState({
      ...dragState,
      offsetX: diffX * 0.08,
      offsetY: diffY * 0.08,
      dragging: distance > dragThreshold,
    });
  };

  const handlePointerUp = (
    event: React.PointerEvent<HTMLButtonElement>,
    hotspot: Hotspot,
  ) => {
    if (activePointerId.current !== event.pointerId) {
      return;
    }

    const shouldNavigate = !dragState?.dragging;
    activePointerId.current = null;
    setDragState(null);

    if (shouldNavigate) {
      navigateTo(hotspot.href);
    }
  };

  const handlePointerCancel = () => {
    activePointerId.current = null;
    setDragState(null);
  };

  const handleKeyDown = (
    event: React.KeyboardEvent<HTMLButtonElement>,
    hotspot: Hotspot,
  ) => {
    if (event.key === "Enter" || event.key === " ") {
      event.preventDefault();
      setSelectedId(hotspot.id);
      navigateTo(hotspot.href);
    }
  };

  return (
    <section className="bg-[#f6f1e8] px-3 py-12 sm:px-4 sm:py-16 md:px-8 xl:px-10">
      <div className="mb-8">
        <p className="text-xs font-semibold uppercase tracking-[0.18em] text-secondary">
          Label Category
        </p>
        <h2 className="mt-3 text-3xl font-serif font-bold leading-tight text-primary md:text-4xl">
          라벨 카테고리
        </h2>
      </div>

      <div className="grid min-w-0 gap-5 sm:gap-6 xl:grid-cols-[minmax(0,1fr)_260px]">
        <div className="overflow-hidden border border-[#d8cdb8] bg-[#fbfaf5] shadow-sm">
          <div className="relative aspect-[1448/1086] w-full select-none">
            <img
              src={`${import.meta.env.BASE_URL}images/label-board.jpg`}
              alt="직조라벨, 사이즈라벨, 케어라벨, 인쇄라벨, 테이프, 행택, 와펜/패치 샘플 보드"
              loading="lazy"
              decoding="async"
              className="h-full w-full object-cover"
              draggable={false}
            />

            {hotspots.map((hotspot) => {
              const isHovered = hoveredId === hotspot.id;
              const isSelected = selectedId === hotspot.id;
              const isDragging =
                dragState?.id === hotspot.id && dragState.dragging;
              const offsetX =
                dragState?.id === hotspot.id ? dragState.offsetX : 0;
              const offsetY =
                dragState?.id === hotspot.id ? dragState.offsetY : 0;

              return (
                <button
                  key={hotspot.id}
                  type="button"
                  aria-label={`${hotspot.label} 상세 보기`}
                  className={cn(
                    "group absolute cursor-grab transition-[box-shadow,border-color,background-color,transform] duration-300 ease-out focus-visible:outline-none",
                    hotspot.shape === "circle" ? "rounded-full" : "rounded-[10px]",
                    "border-2 border-[#d6a21c]/85 bg-[#d6a21c]/10 shadow-[0_0_0_1px_rgba(214,162,28,0.24)] sm:border-[5px]",
                    isHovered &&
                      "border-[3px] border-[#d6a21c] bg-[#d6a21c]/29 shadow-[0_0_0_2px_rgba(214,162,28,0.36)] sm:border-[6px]",
                    isSelected &&
                      "border-4 border-[#c99516] bg-[#d6a21c]/42 shadow-[0_10px_28px_rgba(80,57,12,0.25)] sm:border-[8px]",
                    isDragging &&
                      "cursor-grabbing border-4 border-[#d6a21c] bg-[#d6a21c]/62 shadow-[0_16px_40px_rgba(80,57,12,0.42)] sm:border-[8px]",
                    "focus-visible:border-[3px] focus-visible:border-[#d6a21c] focus-visible:shadow-[0_0_0_4px_rgba(214,162,28,0.26)] sm:focus-visible:border-[6px]",
                  )}
                  style={{
                    left: `${hotspot.x}%`,
                    top: `${hotspot.y}%`,
                    width: `${hotspot.width}%`,
                    height: `${hotspot.height}%`,
                    transform: `translate(${offsetX}px, ${offsetY}px)`,
                  }}
                  onPointerEnter={() => setHoveredId(hotspot.id)}
                  onPointerLeave={() =>
                    setHoveredId((id) => (id === hotspot.id ? null : id))
                  }
                  onPointerDown={(event) => handlePointerDown(event, hotspot)}
                  onPointerMove={handlePointerMove}
                  onPointerUp={(event) => handlePointerUp(event, hotspot)}
                  onPointerCancel={handlePointerCancel}
                  onKeyDown={(event) => handleKeyDown(event, hotspot)}
                >
                  <span
                    className={cn(
                      "pointer-events-none absolute left-1/2 top-0 hidden -translate-x-1/2 -translate-y-[calc(100%+8px)] whitespace-nowrap border border-[#d6a21c] bg-[#fbfaf5] px-3 py-1 text-xs font-semibold text-primary opacity-0 shadow-sm transition-opacity sm:block",
                      (isHovered || isSelected) && "opacity-100",
                    )}
                  >
                    {hotspot.label}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        <aside className="border border-[#d8cdb8] bg-[#fbfaf5] p-5 shadow-sm sm:p-6 xl:self-stretch">
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-secondary">
            Selected Item
          </p>
          <h3 className="mt-3 text-2xl font-serif font-bold leading-tight text-primary">
            {hoveredHotspot?.label ?? selectedHotspot?.label ?? "선택 대기"}
          </h3>
          <p className="mt-4 text-sm leading-relaxed text-muted-foreground">
            {selectedHotspot
              ? `${selectedHotspot.label} 영역을 선택했습니다.`
              : "라벨 종류별 제작 방식과 샘플 구성을 확인해보세요."}
          </p>

          <div className="mt-6 grid gap-2">
            {hotspots.map((hotspot) => (
              <button
                key={hotspot.id}
                type="button"
                className={cn(
                  "flex min-h-12 items-center justify-between gap-3 border border-[#d8cdb8] px-3 py-2 text-left text-sm leading-snug transition-colors",
                  selectedId === hotspot.id
                    ? "bg-primary text-primary-foreground"
                    : "bg-white/60 text-muted-foreground hover:border-primary/50 hover:text-primary",
                )}
                onMouseEnter={() => setHoveredId(hotspot.id)}
                onMouseLeave={() =>
                  setHoveredId((id) => (id === hotspot.id ? null : id))
                }
                onClick={() => {
                  setSelectedId(hotspot.id);
                  navigateTo(hotspot.href);
                }}
              >
                <span>{hotspot.label}</span>
                <span className="text-xs opacity-70">보기</span>
              </button>
            ))}
          </div>
        </aside>
      </div>
    </section>
  );
}
