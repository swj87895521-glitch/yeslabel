import { useMemo, useState } from "react";
import {
  Bookmark,
  Bold,
  Copy,
  Download,
  HelpCircle,
  Mail,
  MoveHorizontal,
  Phone,
  Share2,
  ShoppingCart,
  Trash2,
  Type,
  Unlock,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

type Unit = "mm" | "inch";

const sizePresets = [
  { id: "50x15", width: 50, height: 15 },
  { id: "60x20", width: 60, height: 20 },
  { id: "70x25", width: 70, height: 25 },
];

const fontOptions = [
  "Noto Sans KR",
  "Noto Serif KR",
  "나눔고딕",
  "나눔명조",
  "나눔펜",
  "검은고딕",
  "도현",
  "주아",
  "구기",
  "개구",
  "Gothic A1",
  "IBM Plex Sans KR",
  "고운돋움",
  "고운바탕",
  "함렛",
  "송명",
];

const fontFamilyMap: Record<string, string> = {
  "Noto Sans KR": '"Noto Sans KR", sans-serif',
  "Noto Serif KR": '"Noto Serif KR", serif',
  나눔고딕: '"Nanum Gothic", sans-serif',
  나눔명조: '"Nanum Myeongjo", serif',
  나눔펜: '"Nanum Pen Script", cursive',
  검은고딕: '"Black Han Sans", sans-serif',
  도현: '"Do Hyeon", sans-serif',
  주아: '"Jua", sans-serif',
  구기: '"Gugi", sans-serif',
  개구: '"Gaegu", cursive',
  "Gothic A1": '"Gothic A1", sans-serif',
  "IBM Plex Sans KR": '"IBM Plex Sans KR", sans-serif',
  고운돋움: '"Gowun Dodum", sans-serif',
  고운바탕: '"Gowun Batang", serif',
  함렛: '"Hahmlet", serif',
  송명: '"Song Myung", serif',
};

const quantityOptions = [
  { label: "300개에 140달러", value: 300, price: 140 },
  { label: "500개에 190달러", value: 500, price: 190 },
  { label: "1,000개에 310달러", value: 1000, price: 310 },
];

function formatSize(value: number, unit: Unit) {
  if (unit === "mm") return `${value} mm`;
  return `${(value / 25.4).toFixed(2)} in`;
}

export function SelfDesignEditor() {
  const [unit, setUnit] = useState<Unit>("mm");
  const [selectedSize, setSelectedSize] = useState(sizePresets[0]);
  const [labelText, setLabelText] = useState("yes");
  const [secondLabelText, setSecondLabelText] = useState("");
  const [selectedFont, setSelectedFont] = useState("Noto Serif KR");
  const [activeTab, setActiveTab] = useState<"text" | "shape">("text");
  const [bold, setBold] = useState(true);
  const [quantity, setQuantity] = useState(quantityOptions[0]);
  const activeFontFamily = fontFamilyMap[selectedFont] ?? fontFamilyMap["Noto Serif KR"];

  const previewSize = useMemo(() => {
    const scale = 6.9;
    return {
      width: Math.round(selectedSize.width * scale),
      height: Math.round(selectedSize.height * scale),
    };
  }, [selectedSize]);

  return (
    <section className="bg-[#eee8dc] px-4 py-6 md:px-8 md:py-8 xl:px-10">
      <div className="mb-6 flex flex-col gap-3 border border-[#d8cdb8] bg-[#fbfaf5] px-5 py-4 md:flex-row md:items-end md:justify-between">
        <div>
          <p className="text-xs font-semibold uppercase text-secondary">
            Self Design
          </p>
          <h1 className="mt-2 text-3xl font-serif font-bold text-primary md:text-4xl">
            셀프 디자인
          </h1>
        </div>
        <p className="max-w-xl text-sm leading-relaxed text-muted-foreground">
          라벨 사이즈와 문구를 바로 바꿔보며 간단한 시안을 확인할 수 있는 온라인 편집 화면입니다.
        </p>
      </div>

      <div className="grid gap-5 2xl:grid-cols-[minmax(0,1fr)_380px]">
        <div className="space-y-5">
          <div className="border border-[#d8cdb8] bg-[#fbfaf5] p-5 shadow-sm">
            <div className="mb-5 flex items-center justify-between">
              <h2 className="text-xl font-bold text-foreground">치수</h2>
              <HelpCircle className="h-5 w-5 text-foreground/75" />
            </div>

            <div className="mb-4 flex items-center gap-3">
              <span className="text-sm text-foreground">측정 단위</span>
              <div className="flex rounded-full bg-[#e6dfd2] p-1">
                {(["mm", "inch"] as const).map((item) => (
                  <button
                    key={item}
                    type="button"
                    onClick={() => setUnit(item)}
                    className={cn(
                      "h-8 rounded-full px-5 text-sm transition-colors",
                      unit === item
                        ? "bg-[#1d2227] text-white"
                        : "text-foreground hover:bg-white/60",
                    )}
                  >
                    {item === "mm" ? "mm" : "인치"}
                  </button>
                ))}
              </div>
            </div>

            <div className="grid gap-4 md:grid-cols-3">
              {sizePresets.map((preset) => (
                <button
                  key={preset.id}
                  type="button"
                  onClick={() => setSelectedSize(preset)}
                  className={cn(
                    "min-h-[140px] border bg-[#eee8dc] p-5 text-center transition-colors hover:border-primary",
                    selectedSize.id === preset.id
                      ? "border-primary"
                      : "border-transparent",
                  )}
                >
                  <div className="mx-auto mb-4 h-5 bg-[#b9a789]" style={{ width: `${preset.width}px` }} />
                  <MoveHorizontal className="mx-auto mb-7 h-5 w-12 text-muted-foreground" />
                  <span className="text-sm text-foreground">
                    {formatSize(preset.width, unit)} x {formatSize(preset.height, unit)}
                  </span>
                </button>
              ))}

              <button
                type="button"
                className="relative min-h-[140px] border border-transparent bg-[#eee8dc] p-5 text-center transition-colors hover:border-primary"
              >
                <span className="absolute left-0 top-0 bg-[#1d2227] px-2 py-1 text-xs font-semibold text-white">
                  차별
                </span>
                <MoveHorizontal className="mx-auto mt-8 h-14 w-14 rotate-45 text-[#a99a82]" />
                <span className="mt-3 block text-sm text-foreground">맞춤 사이즈</span>
              </button>
            </div>
          </div>

          <div className="border border-[#d8cdb8] bg-[#fbfaf5] shadow-sm">
            <div className="grid grid-cols-2 border-b border-primary">
              <button
                type="button"
                onClick={() => setActiveTab("text")}
                className={cn(
                  "flex h-12 items-center justify-center gap-2 text-sm font-semibold",
                  activeTab === "text"
                    ? "bg-[#1d2227] text-white"
                    : "bg-[#eee8dc] text-foreground",
                )}
              >
                <Type className="h-5 w-5" />
                텍스트
              </button>
              <button
                type="button"
                onClick={() => setActiveTab("shape")}
                className={cn(
                  "flex h-12 items-center justify-center gap-2 text-sm font-semibold",
                  activeTab === "shape"
                    ? "bg-[#1d2227] text-white"
                    : "bg-[#eee8dc] text-foreground",
                )}
              >
                △○□
                <span>상</span>
              </button>
            </div>

            {activeTab === "text" ? (
              <div className="p-5">
                <div className="mb-4 flex items-center justify-between">
                  <h2 className="text-xl font-bold text-foreground">텍스트 1</h2>
                  <div className="flex items-center gap-3">
                    <button type="button" aria-label="텍스트 삭제">
                      <Trash2 className="h-5 w-5 text-red-500" />
                    </button>
                    <button type="button" aria-label="텍스트 복사">
                      <Copy className="h-5 w-5 text-foreground" />
                    </button>
                    <button type="button" aria-label="도움말">
                      <HelpCircle className="h-5 w-5 text-foreground" />
                    </button>
                  </div>
                </div>

                <textarea
                  value={labelText}
                  onChange={(event) => setLabelText(event.target.value)}
                  className="min-h-14 w-full resize-y border border-[#d8cdb8] bg-white p-3 text-sm outline-none focus:border-primary"
                  style={{ fontFamily: activeFontFamily }}
                  aria-label="라벨 텍스트"
                />

                <div className="mt-5 flex flex-wrap gap-2">
                  <button
                    type="button"
                    className="h-10 border border-[#1d2227] bg-[#1d2227] px-4 text-sm font-semibold text-white"
                  >
                    Aa
                  </button>
                  <button
                    type="button"
                    className="h-10 border border-[#d8cdb8] bg-[#f4efe6] px-4 text-sm font-semibold"
                  >
                    T
                  </button>
                  <button
                    type="button"
                    className="h-10 border border-[#d8cdb8] bg-[#f4efe6] px-4 text-sm font-semibold"
                  >
                    ≡
                  </button>
                  <button
                    type="button"
                    onClick={() => setBold((value) => !value)}
                    className={cn(
                      "flex h-10 items-center border px-4 text-sm font-semibold",
                      bold
                        ? "border-[#172436] bg-[#172436] text-white"
                        : "border-[#d8cdb8] bg-[#f4efe6]",
                    )}
                  >
                    <Bold className="h-4 w-4" />
                  </button>
                </div>

                <p className="mt-5 text-sm font-semibold text-muted-foreground">글꼴</p>
                <div className="mt-3 grid max-h-40 grid-cols-2 gap-2 overflow-y-auto pr-2 sm:grid-cols-3 lg:grid-cols-4">
                  {fontOptions.map((font) => (
                    <button
                      key={font}
                      type="button"
                      onClick={() => setSelectedFont(font)}
                      className={cn(
                        "h-9 border px-3 text-sm transition-colors",
                        selectedFont === font
                          ? "border-primary bg-[#ede7dc] text-primary"
                          : "border-transparent bg-[#f4efe6] text-foreground hover:border-border",
                      )}
                      style={{ fontFamily: fontFamilyMap[font] ?? activeFontFamily }}
                    >
                      {font}
                    </button>
                  ))}
                </div>

                <div className="mt-6 border-t border-[#d8cdb8] pt-5">
                  <div className="mb-3 flex items-center justify-between">
                    <h3 className="text-lg font-bold text-foreground">텍스트 2 추가</h3>
                    <HelpCircle className="h-5 w-5 text-foreground/75" />
                  </div>
                  <textarea
                    value={secondLabelText}
                    onChange={(event) => setSecondLabelText(event.target.value)}
                    placeholder="여기를 클릭하여 텍스트를 편집하세요."
                    className="min-h-12 w-full resize-y border border-[#d8cdb8] bg-white p-3 text-sm outline-none focus:border-primary"
                    style={{ fontFamily: activeFontFamily }}
                    aria-label="두 번째 텍스트"
                  />
                </div>
              </div>
            ) : (
              <div className="p-5">
                <h2 className="text-xl font-bold text-foreground">도형</h2>
                <p className="mt-3 text-sm text-muted-foreground">
                  도형 추가 기능은 준비 중입니다. 현재는 텍스트 라벨 시안만 편집할 수 있습니다.
                </p>
              </div>
            )}
          </div>
        </div>

        <aside className="space-y-4">
          <div className="border border-[#d8cdb8] bg-[#fbfaf5] p-4 shadow-sm">
            <div
              className="relative flex h-[340px] items-center justify-center overflow-hidden bg-[#eee8dc]"
              style={{
                backgroundImage:
                  "linear-gradient(45deg, rgba(255,255,255,.55) 25%, transparent 25%), linear-gradient(-45deg, rgba(255,255,255,.55) 25%, transparent 25%), linear-gradient(45deg, transparent 75%, rgba(255,255,255,.55) 75%), linear-gradient(-45deg, transparent 75%, rgba(255,255,255,.55) 75%)",
                backgroundPosition: "0 0, 0 8px, 8px -8px, -8px 0",
                backgroundSize: "16px 16px",
              }}
            >
              <div className="relative">
                <div
                  className="relative flex items-center justify-center border-2 border-[#b4895f] bg-[#fbfaf5] shadow-sm"
                  style={{
                    width: `${previewSize.width}px`,
                    height: `${previewSize.height}px`,
                  }}
                >
                  <div
                    className={cn(
                      "flex flex-col items-center gap-1 px-3 text-center text-4xl leading-none text-black",
                      bold ? "font-bold" : "font-normal",
                    )}
                    style={{ fontFamily: activeFontFamily }}
                  >
                    <span>{labelText || "yes"}</span>
                    {secondLabelText.trim() && (
                      <span className="text-2xl leading-none">
                        {secondLabelText}
                      </span>
                    )}
                  </div>

                  {["-left-3 -top-3", "-right-3 -top-3", "-bottom-3 -left-3", "-bottom-3 -right-3"].map((position) => (
                    <span
                      key={position}
                      className={cn(
                        "absolute flex h-7 w-7 items-center justify-center rounded-full bg-[#b4895f] text-sm font-bold text-white",
                        position,
                      )}
                    >
                      L
                    </span>
                  ))}
                  <span className="absolute -top-4 left-1/2 flex h-7 w-7 -translate-x-1/2 items-center justify-center rounded-full bg-[#b4895f] text-white">
                    ⌃
                  </span>
                  <span className="absolute -bottom-4 left-1/2 flex h-7 w-7 -translate-x-1/2 items-center justify-center rounded-full bg-[#b4895f] text-white">
                    ⌄
                  </span>
                  <span className="absolute -left-4 top-1/2 flex h-7 w-7 -translate-y-1/2 items-center justify-center rounded-full bg-[#b4895f] text-white">
                    ‹
                  </span>
                  <span className="absolute -right-4 top-1/2 flex h-7 w-7 -translate-y-1/2 items-center justify-center rounded-full bg-[#b4895f] text-white">
                    ›
                  </span>
                </div>

                <span className="absolute -bottom-8 left-1/2 -translate-x-1/2 text-sm font-semibold text-foreground">
                  {formatSize(selectedSize.width, unit)}
                </span>
                <span className="absolute -right-12 top-1/2 -translate-y-1/2 rotate-90 text-sm font-semibold text-foreground">
                  {formatSize(selectedSize.height, unit)}
                </span>
              </div>

              <div className="absolute bottom-4 left-4 flex gap-2">
                <button type="button" className="flex h-10 w-10 items-center justify-center rounded-full bg-red-500 text-white">
                  <Trash2 className="h-5 w-5" />
                </button>
                <button type="button" className="flex h-10 w-10 items-center justify-center rounded-full bg-white text-foreground">
                  <Unlock className="h-5 w-5" />
                </button>
              </div>
              <div className="absolute bottom-4 right-4 flex gap-2">
                <button type="button" className="flex h-11 w-14 items-center justify-center bg-[#1d2227] text-white">
                  <Share2 className="h-5 w-5" />
                </button>
                <button type="button" className="flex h-11 w-14 items-center justify-center bg-[#1d2227] text-white">
                  ⛶
                </button>
              </div>
            </div>
          </div>

          <div className="border border-[#d8cdb8] bg-[#fbfaf5] p-4 shadow-sm">
            <label className="mb-2 block text-sm font-bold text-foreground" htmlFor="label-quantity">
              수량
            </label>
            <select
              id="label-quantity"
              value={quantity.value}
              onChange={(event) => {
                const next = quantityOptions.find(
                  (option) => option.value === Number(event.target.value),
                );
                if (next) setQuantity(next);
              }}
              className="h-11 w-full border border-[#1d2227] bg-white px-3 text-sm"
            >
              {quantityOptions.map((option) => (
                <option key={option.value} value={option.value}>
                  {option.label}
                </option>
              ))}
            </select>
            <div className="mt-4 flex items-center justify-between text-base font-bold text-foreground">
              <span>총 가격</span>
              <span>{quantity.price}달러</span>
            </div>
            <Button className="mt-4 h-12 w-full rounded-none bg-[#b4895f] text-white hover:bg-[#9a714d]">
              <ShoppingCart className="h-5 w-5" />
              주문에 추가
            </Button>
            <Button className="mt-3 h-12 w-full rounded-none bg-[#1d2227] text-white hover:bg-[#15191d]">
              <Download className="h-5 w-5" />
              디지털 증명
            </Button>
          </div>

          <div className="border border-[#d8cdb8] bg-[#fbfaf5] p-4 shadow-sm">
            <h2 className="text-lg font-bold text-foreground">디자인을 저장하고 공유하세요</h2>
            <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
              아래 버튼을 사용하여 디자인을 쉽게 저장하고 공유할 수 있습니다.
            </p>
            <div className="mt-4 grid grid-cols-2 gap-3">
              <Button className="h-11 rounded-none bg-[#1d2227] text-white hover:bg-[#15191d]">
                <Bookmark className="h-5 w-5" />
                저장하기
              </Button>
              <Button className="h-11 rounded-none bg-[#1d2227] text-white hover:bg-[#15191d]">
                <Share2 className="h-5 w-5" />
                공유하기
              </Button>
            </div>
          </div>

          <div className="border border-[#d8cdb8] bg-[#fbfaf5] p-4 shadow-sm">
            <h2 className="text-lg font-bold text-foreground">고객 서비스</h2>
            <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
              궁금한 점이 있으신가요? 언제든 편하게 문의해주세요.
            </p>
            <div className="mt-4 grid gap-3">
              <Button className="h-11 rounded-none bg-[#1d2227] text-white hover:bg-[#15191d]">
                <Phone className="h-5 w-5" />
                02-1234-5678
              </Button>
              <Button className="h-11 rounded-none bg-[#1d2227] text-white hover:bg-[#15191d]">
                <Mail className="h-5 w-5" />
                contact@yesmulsan.com
              </Button>
            </div>
          </div>
        </aside>
      </div>
    </section>
  );
}
