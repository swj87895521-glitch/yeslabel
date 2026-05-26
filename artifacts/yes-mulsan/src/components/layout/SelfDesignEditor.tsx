import { useMemo, useState } from "react";
import {
  AlignCenter,
  AlignLeft,
  AlignRight,
  Check,
  FileText,
  Palette,
  RotateCcw,
  Ruler,
  Save,
  Send,
  Type,
  ZoomIn,
  ZoomOut,
} from "lucide-react";
import { useLocation } from "wouter";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

type LabelTypeId =
  | "woven-label"
  | "care-label"
  | "printed-label"
  | "size-label"
  | "hang-tag"
  | "tapes"
  | "wappen-patches";

type TextAlign = "left" | "center" | "right";
type FontWeight = "regular" | "medium" | "bold";

type TextLayer = {
  id: string;
  value: string;
  fontFamily: string;
  fontSize: number;
  fontWeight: FontWeight;
  color: string;
  x: number;
  y: number;
  align: TextAlign;
};

export type SelfDesignDraft = {
  labelType: "woven-label";
  templateId: string;
  size: {
    widthMm: number;
    heightMm: number;
  };
  textLayers: TextLayer[];
  style: {
    fabricColor: string;
    threadColor: string;
    edgeColor: string;
    borderColor?: string;
  };
  productionOptions: {
    foldType: string;
    quantity: string;
  };
  previewImageUrl?: string;
};

type TemplatePreset = {
  id: string;
  name: string;
  description: string;
  layers: TextLayer[];
  style?: Partial<SelfDesignDraft["style"]>;
};

type ColorPreset = {
  name: string;
  value: string;
};

const selfDesignDraftKey = "yeslabel.selfDesignDraft.v1";

const labelTypes: Array<{
  id: LabelTypeId;
  name: string;
  description: string;
  enabled: boolean;
}> = [
  {
    id: "woven-label",
    name: "직조라벨",
    description: "실로 로고와 문구를 표현하는 고급 의류 라벨",
    enabled: true,
  },
  {
    id: "care-label",
    name: "케어라벨",
    description: "세탁표기와 혼용률 정보 라벨",
    enabled: false,
  },
  {
    id: "printed-label",
    name: "인쇄라벨",
    description: "공단, 면, 나일론 소재 인쇄 라벨",
    enabled: false,
  },
  {
    id: "size-label",
    name: "사이즈라벨",
    description: "S, M, L, XL 등 사이즈 표기 라벨",
    enabled: false,
  },
  {
    id: "hang-tag",
    name: "행택",
    description: "브랜드 첫인상을 만드는 종이 태그",
    enabled: false,
  },
  {
    id: "tapes",
    name: "테이프",
    description: "로고와 패턴을 반복하는 부자재",
    enabled: false,
  },
  {
    id: "wappen-patches",
    name: "와펜/패치",
    description: "의류와 모자에 입체감을 더하는 포인트",
    enabled: false,
  },
];

const fontOptions = [
  { name: "Noto Serif KR", value: '"Noto Serif KR", serif' },
  { name: "Noto Sans KR", value: '"Noto Sans KR", sans-serif' },
  { name: "Nanum Myeongjo", value: '"Nanum Myeongjo", serif' },
  { name: "Nanum Gothic", value: '"Nanum Gothic", sans-serif' },
  { name: "Gothic A1", value: '"Gothic A1", sans-serif' },
  { name: "IBM Plex Sans KR", value: '"IBM Plex Sans KR", sans-serif' },
  { name: "Pretendard", value: '"Pretendard", "Noto Sans KR", sans-serif' },
  { name: "Song Myung", value: '"Song Myung", serif' },
];

const threadColors: ColorPreset[] = [
  { name: "네이비", value: "#10233b" },
  { name: "블랙", value: "#171717" },
  { name: "아이보리", value: "#efe6d4" },
  { name: "브라운", value: "#7a5635" },
  { name: "골드", value: "#b98a43" },
  { name: "그레이", value: "#747474" },
  { name: "화이트", value: "#ffffff" },
];

const fabricColors: ColorPreset[] = [
  { name: "아이보리", value: "#f2eadc" },
  { name: "화이트", value: "#fbfaf5" },
  { name: "블랙", value: "#171717" },
  { name: "네이비", value: "#10233b" },
  { name: "베이지", value: "#d8c5a8" },
  { name: "그레이", value: "#b8b4aa" },
];

const colorCombinations = [
  { name: "아이보리 + 네이비", fabricColor: "#f2eadc", threadColor: "#10233b" },
  { name: "네이비 + 아이보리", fabricColor: "#10233b", threadColor: "#efe6d4" },
  { name: "블랙 + 골드", fabricColor: "#171717", threadColor: "#b98a43" },
  { name: "베이지 + 브라운", fabricColor: "#d8c5a8", threadColor: "#7a5635" },
  { name: "화이트 + 블랙", fabricColor: "#fbfaf5", threadColor: "#171717" },
];

const sizePresets = [
  { id: "40x15", label: "40mm x 15mm", widthMm: 40, heightMm: 15 },
  { id: "50x15", label: "50mm x 15mm", widthMm: 50, heightMm: 15 },
  { id: "60x20", label: "60mm x 20mm", widthMm: 60, heightMm: 20 },
  { id: "70x25", label: "70mm x 25mm", widthMm: 70, heightMm: 25 },
  { id: "consult", label: "상담 필요", widthMm: 50, heightMm: 15 },
];

const foldTypes = [
  "접지 없음",
  "양끝접기",
  "센터접기",
  "맨하탄접기",
  "루프접기",
  "상담 필요",
];

const quantityOptions = ["500개", "1,000개", "3,000개", "5,000개", "직접 입력"];

const templatePresets: TemplatePreset[] = [
  {
    id: "basic-brand",
    name: "기본 브랜드형",
    description: "브랜드명을 중앙에 크게 배치하는 가장 기본적인 직조라벨입니다.",
    layers: [
      {
        id: "brand",
        value: "YES LABEL",
        fontFamily: '"Noto Serif KR", serif',
        fontSize: 34,
        fontWeight: "bold",
        color: "#10233b",
        x: 50,
        y: 50,
        align: "center",
      },
    ],
  },
  {
    id: "brand-subcopy",
    name: "브랜드 + 서브문구형",
    description: "브랜드명 아래에 짧은 슬로건이나 원산지 문구를 함께 넣습니다.",
    layers: [
      {
        id: "brand",
        value: "YES LABEL",
        fontFamily: '"Noto Serif KR", serif',
        fontSize: 31,
        fontWeight: "bold",
        color: "#10233b",
        x: 50,
        y: 43,
        align: "center",
      },
      {
        id: "subcopy",
        value: "PREMIUM QUALITY",
        fontFamily: '"IBM Plex Sans KR", sans-serif',
        fontSize: 12,
        fontWeight: "medium",
        color: "#10233b",
        x: 50,
        y: 68,
        align: "center",
      },
    ],
  },
  {
    id: "classic-border",
    name: "테두리 클래식형",
    description: "얇은 테두리로 고급스러운 클래식 라벨 느낌을 만듭니다.",
    style: {
      borderColor: "#b98a43",
    },
    layers: [
      {
        id: "brand",
        value: "YES LABEL",
        fontFamily: '"Song Myung", serif',
        fontSize: 30,
        fontWeight: "medium",
        color: "#10233b",
        x: 50,
        y: 47,
        align: "center",
      },
      {
        id: "subcopy",
        value: "BY YESMOOLSAN",
        fontFamily: '"Noto Sans KR", sans-serif',
        fontSize: 10,
        fontWeight: "regular",
        color: "#b98a43",
        x: 50,
        y: 66,
        align: "center",
      },
    ],
  },
  {
    id: "icon-brand",
    name: "아이콘 + 브랜드형",
    description: "작은 심볼과 브랜드명을 함께 보여주는 포인트형 템플릿입니다.",
    layers: [
      {
        id: "icon",
        value: "Y",
        fontFamily: '"Noto Serif KR", serif',
        fontSize: 25,
        fontWeight: "bold",
        color: "#b98a43",
        x: 28,
        y: 50,
        align: "center",
      },
      {
        id: "brand",
        value: "YES LABEL",
        fontFamily: '"Noto Serif KR", serif',
        fontSize: 27,
        fontWeight: "bold",
        color: "#10233b",
        x: 57,
        y: 50,
        align: "left",
      },
    ],
  },
  {
    id: "size-included",
    name: "사이즈 포함형",
    description: "브랜드명과 사이즈 표기를 한 라벨 안에 함께 구성합니다.",
    layers: [
      {
        id: "brand",
        value: "YES LABEL",
        fontFamily: '"Noto Serif KR", serif',
        fontSize: 28,
        fontWeight: "bold",
        color: "#10233b",
        x: 43,
        y: 50,
        align: "center",
      },
      {
        id: "size",
        value: "M",
        fontFamily: '"Noto Sans KR", sans-serif',
        fontSize: 24,
        fontWeight: "bold",
        color: "#10233b",
        x: 77,
        y: 50,
        align: "center",
      },
    ],
  },
];

const initialDraft: SelfDesignDraft = {
  labelType: "woven-label",
  templateId: "basic-brand",
  size: {
    widthMm: 50,
    heightMm: 15,
  },
  textLayers: templatePresets[0].layers,
  style: {
    fabricColor: "#f2eadc",
    threadColor: "#10233b",
    edgeColor: "#10233b",
  },
  productionOptions: {
    foldType: "접지 없음",
    quantity: "500개",
  },
};

const mobileTabs = [
  { id: "template", label: "템플릿", icon: FileText },
  { id: "text", label: "텍스트", icon: Type },
  { id: "color", label: "색상", icon: Palette },
  { id: "size", label: "크기", icon: Ruler },
  { id: "quote", label: "문의", icon: Send },
] as const;

type MobileTab = (typeof mobileTabs)[number]["id"];

function cloneLayers(layers: TextLayer[]) {
  return layers.map((layer) => ({ ...layer }));
}

function getWeightValue(weight: FontWeight) {
  if (weight === "bold") return 700;
  if (weight === "medium") return 500;
  return 400;
}

function getReadableTextColor(backgroundColor: string) {
  return ["#171717", "#10233b"].includes(backgroundColor) ? "#fbfaf5" : "#10233b";
}

function mmLabel(widthMm: number, heightMm: number) {
  return `${widthMm}mm x ${heightMm}mm`;
}

export function SelfDesignEditor() {
  const [, setLocation] = useLocation();
  const [draft, setDraft] = useState<SelfDesignDraft>(initialDraft);
  const [selectedLabelType, setSelectedLabelType] = useState<LabelTypeId>("woven-label");
  const [activeLayerId, setActiveLayerId] = useState(draft.textLayers[0]?.id ?? "");
  const [mobileTab, setMobileTab] = useState<MobileTab>("template");
  const [zoom, setZoom] = useState(1);
  const [customQuantity, setCustomQuantity] = useState("");
  const [notice, setNotice] = useState("");

  const activeTemplate =
    templatePresets.find((template) => template.id === draft.templateId) ??
    templatePresets[0];

  const activeLayer =
    draft.textLayers.find((layer) => layer.id === activeLayerId) ??
    draft.textLayers[0];

  const previewSize = useMemo(() => {
    const scale = 7.2 * zoom;
    return {
      width: Math.round(draft.size.widthMm * scale),
      height: Math.round(draft.size.heightMm * scale),
    };
  }, [draft.size.heightMm, draft.size.widthMm, zoom]);

  const selectedSizeId =
    sizePresets.find(
      (size) =>
        size.widthMm === draft.size.widthMm && size.heightMm === draft.size.heightMm,
    )?.id ?? "consult";
  const quantitySelectValue = quantityOptions.includes(draft.productionOptions.quantity)
    ? draft.productionOptions.quantity
    : "직접 입력";

  const updateDraft = (updater: (current: SelfDesignDraft) => SelfDesignDraft) => {
    setNotice("");
    setDraft(updater);
  };

  const updateActiveLayer = (patch: Partial<TextLayer>) => {
    if (!activeLayer) return;

    updateDraft((current) => ({
      ...current,
      textLayers: current.textLayers.map((layer) =>
        layer.id === activeLayer.id ? { ...layer, ...patch } : layer,
      ),
    }));
  };

  const applyTemplate = (template: TemplatePreset) => {
    updateDraft((current) => ({
      ...current,
      templateId: template.id,
      textLayers: cloneLayers(template.layers).map((layer) => ({
        ...layer,
        color: current.style.threadColor,
      })),
      style: {
        fabricColor: current.style.fabricColor,
        threadColor: current.style.threadColor,
        edgeColor: current.style.edgeColor,
        borderColor: template.style?.borderColor,
      },
    }));
    setActiveLayerId(template.layers[0]?.id ?? "");
  };

  const setThreadColor = (color: string) => {
    updateDraft((current) => ({
      ...current,
      style: {
        ...current.style,
        threadColor: color,
      },
      textLayers: current.textLayers.map((layer) => ({
        ...layer,
        color,
      })),
    }));
  };

  const setFabricColor = (color: string) => {
    updateDraft((current) => ({
      ...current,
      style: {
        ...current.style,
        fabricColor: color,
        edgeColor: "#10233b",
      },
    }));
  };

  const saveDraft = () => {
    window.localStorage.setItem(selfDesignDraftKey, JSON.stringify(draft));
    setNotice("현재 시안 정보를 저장했습니다.");
  };

  const goToQuote = () => {
    window.localStorage.setItem(selfDesignDraftKey, JSON.stringify(draft));
    setLocation("/custom-order?source=self-design");
  };

  const resetDraft = () => {
    setDraft(initialDraft);
    setSelectedLabelType("woven-label");
    setActiveLayerId(initialDraft.textLayers[0]?.id ?? "");
    setZoom(1);
    setCustomQuantity("");
    setNotice("초기 상태로 되돌렸습니다.");
  };

  const labelTypePanel = (
    <div className="space-y-5">
      <section className="border border-[#d8cdb8] bg-[#fbfaf5] p-4 shadow-sm">
        <p className="text-xs font-semibold uppercase tracking-[0.16em] text-secondary">
          Label Type
        </p>
        <h2 className="mt-2 text-lg font-bold text-primary">라벨 종류 선택</h2>
        <div className="mt-4 grid gap-2">
          {labelTypes.map((type) => {
            const isSelected = selectedLabelType === type.id;

            return (
              <button
                key={type.id}
                type="button"
                disabled={!type.enabled}
                onClick={() => setSelectedLabelType(type.id)}
                className={cn(
                  "min-h-16 border px-3 py-3 text-left transition-colors",
                  isSelected
                    ? "border-primary bg-primary text-primary-foreground"
                    : "border-[#d8cdb8] bg-white/60 text-primary hover:border-primary/50",
                  !type.enabled && "cursor-not-allowed opacity-55 hover:border-[#d8cdb8]",
                )}
              >
                <span className="flex items-center justify-between gap-3 text-sm font-bold">
                  {type.name}
                  {!type.enabled && (
                    <span className="shrink-0 border border-[#d8cdb8] px-2 py-0.5 text-[11px] font-semibold text-muted-foreground">
                      준비 중
                    </span>
                  )}
                </span>
                <span className="mt-1 block text-xs leading-relaxed opacity-80">
                  {type.description}
                </span>
              </button>
            );
          })}
        </div>
      </section>

      <section className="border border-[#d8cdb8] bg-[#fbfaf5] p-4 shadow-sm">
        <p className="text-xs font-semibold uppercase tracking-[0.16em] text-secondary">
          Woven Templates
        </p>
        <h2 className="mt-2 text-lg font-bold text-primary">직조라벨 템플릿</h2>
        <div className="mt-4 grid gap-3">
          {templatePresets.map((template) => (
            <button
              key={template.id}
              type="button"
              onClick={() => applyTemplate(template)}
              className={cn(
                "border px-3 py-3 text-left transition-colors",
                draft.templateId === template.id
                  ? "border-primary bg-[#efe7da] text-primary"
                  : "border-[#d8cdb8] bg-white/60 text-muted-foreground hover:border-primary/50 hover:text-primary",
              )}
            >
              <span className="text-sm font-bold">{template.name}</span>
              <span className="mt-1 block text-xs leading-relaxed">
                {template.description}
              </span>
            </button>
          ))}
        </div>
      </section>

      <section className="border border-[#d8cdb8] bg-[#fbfaf5] p-4 shadow-sm">
        <p className="text-xs font-semibold uppercase tracking-[0.16em] text-secondary">
          Text Layers
        </p>
        <h2 className="mt-2 text-lg font-bold text-primary">텍스트 요소</h2>
        <div className="mt-4 grid gap-2">
          {draft.textLayers.map((layer) => (
            <button
              key={layer.id}
              type="button"
              onClick={() => setActiveLayerId(layer.id)}
              className={cn(
                "flex min-h-11 items-center justify-between border px-3 py-2 text-left text-sm",
                activeLayerId === layer.id
                  ? "border-primary bg-primary text-primary-foreground"
                  : "border-[#d8cdb8] bg-white/60 text-muted-foreground hover:border-primary/50 hover:text-primary",
              )}
            >
              <span>{layer.id === "brand" ? "브랜드명" : layer.id === "subcopy" ? "서브문구" : layer.id === "size" ? "사이즈" : "아이콘"}</span>
              <span className="max-w-[120px] truncate text-xs opacity-80">
                {layer.value}
              </span>
            </button>
          ))}
        </div>
      </section>
    </div>
  );

  const textPanel = (
    <section className="border border-[#d8cdb8] bg-[#fbfaf5] p-4 shadow-sm">
      <p className="text-xs font-semibold uppercase tracking-[0.16em] text-secondary">
        Text
      </p>
      <h2 className="mt-2 text-lg font-bold text-primary">텍스트 편집</h2>

      {activeLayer ? (
        <div className="mt-4 space-y-4">
          <div>
            <label className="mb-2 block text-sm font-semibold text-primary">
              텍스트 내용
            </label>
            <textarea
              value={activeLayer.value}
              onChange={(event) => updateActiveLayer({ value: event.target.value })}
              className="min-h-20 w-full resize-y border border-[#d8cdb8] bg-white px-3 py-2 text-sm outline-none focus:border-primary"
              style={{ fontFamily: activeLayer.fontFamily }}
            />
          </div>

          <div>
            <label className="mb-2 block text-sm font-semibold text-primary">
              글꼴
            </label>
            <select
              value={activeLayer.fontFamily}
              onChange={(event) => updateActiveLayer({ fontFamily: event.target.value })}
              className="h-11 w-full border border-[#d8cdb8] bg-white px-3 text-sm outline-none focus:border-primary"
            >
              {fontOptions.map((font) => (
                <option key={font.name} value={font.value}>
                  {font.name}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="mb-2 block text-sm font-semibold text-primary">
              글자 크기
            </label>
            <div className="grid grid-cols-[1fr_76px] gap-3">
              <input
                type="range"
                min="8"
                max="44"
                value={activeLayer.fontSize}
                onChange={(event) =>
                  updateActiveLayer({ fontSize: Number(event.target.value) })
                }
                className="w-full"
              />
              <input
                type="number"
                min="8"
                max="44"
                value={activeLayer.fontSize}
                onChange={(event) =>
                  updateActiveLayer({ fontSize: Number(event.target.value) })
                }
                className="h-11 border border-[#d8cdb8] bg-white px-2 text-center text-sm outline-none focus:border-primary"
              />
            </div>
          </div>

          <div>
            <label className="mb-2 block text-sm font-semibold text-primary">
              굵기
            </label>
            <div className="grid grid-cols-3 gap-2">
              {(["regular", "medium", "bold"] as const).map((weight) => (
                <button
                  key={weight}
                  type="button"
                  onClick={() => updateActiveLayer({ fontWeight: weight })}
                  className={cn(
                    "min-h-11 border px-3 text-sm font-semibold",
                    activeLayer.fontWeight === weight
                      ? "border-primary bg-primary text-primary-foreground"
                      : "border-[#d8cdb8] bg-white/60 text-muted-foreground",
                  )}
                >
                  {weight === "regular"
                    ? "Regular"
                    : weight === "medium"
                      ? "Medium"
                      : "Bold"}
                </button>
              ))}
            </div>
          </div>

          <div>
            <label className="mb-2 block text-sm font-semibold text-primary">
              정렬
            </label>
            <div className="grid grid-cols-3 gap-2">
              {([
                { value: "left", icon: AlignLeft, label: "Left" },
                { value: "center", icon: AlignCenter, label: "Center" },
                { value: "right", icon: AlignRight, label: "Right" },
              ] as const).map((item) => {
                const Icon = item.icon;
                return (
                  <button
                    key={item.value}
                    type="button"
                    onClick={() => updateActiveLayer({ align: item.value })}
                    className={cn(
                      "flex min-h-11 items-center justify-center gap-2 border px-3 text-sm font-semibold",
                      activeLayer.align === item.value
                        ? "border-primary bg-primary text-primary-foreground"
                        : "border-[#d8cdb8] bg-white/60 text-muted-foreground",
                    )}
                  >
                    <Icon className="h-4 w-4" />
                    {item.label}
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      ) : (
        <p className="mt-4 text-sm text-muted-foreground">
          편집할 텍스트 요소를 선택해주세요.
        </p>
      )}
    </section>
  );

  const colorPanel = (
    <section className="border border-[#d8cdb8] bg-[#fbfaf5] p-4 shadow-sm">
      <p className="text-xs font-semibold uppercase tracking-[0.16em] text-secondary">
        Color
      </p>
      <h2 className="mt-2 text-lg font-bold text-primary">색상 선택</h2>

      <div className="mt-4 space-y-5">
        <div>
          <label className="mb-2 block text-sm font-semibold text-primary">
            추천 조합
          </label>
          <div className="grid gap-2">
            {colorCombinations.map((combo) => (
              <button
                key={combo.name}
                type="button"
                onClick={() => {
                  updateDraft((current) => ({
                    ...current,
                    style: {
                      ...current.style,
                      fabricColor: combo.fabricColor,
                      threadColor: combo.threadColor,
                      edgeColor: "#10233b",
                    },
                    textLayers: current.textLayers.map((layer) => ({
                      ...layer,
                      color: combo.threadColor,
                    })),
                  }));
                }}
                className="flex min-h-11 items-center gap-3 border border-[#d8cdb8] bg-white/60 px-3 text-left text-sm font-semibold text-primary hover:border-primary/50"
              >
                <span className="flex -space-x-1">
                  <span
                    className="h-5 w-5 border border-[#d8cdb8]"
                    style={{ backgroundColor: combo.fabricColor }}
                  />
                  <span
                    className="h-5 w-5 border border-[#d8cdb8]"
                    style={{ backgroundColor: combo.threadColor }}
                  />
                </span>
                {combo.name}
              </button>
            ))}
          </div>
        </div>

        <div>
          <label className="mb-2 block text-sm font-semibold text-primary">
            실 색상
          </label>
          <div className="grid grid-cols-4 gap-2">
            {threadColors.map((color) => (
              <button
                key={color.name}
                type="button"
                onClick={() => setThreadColor(color.value)}
                className={cn(
                  "min-h-12 border p-1 text-[11px] font-semibold",
                  draft.style.threadColor === color.value
                    ? "border-primary"
                    : "border-[#d8cdb8]",
                )}
                style={{
                  backgroundColor: color.value,
                  color: getReadableTextColor(color.value),
                }}
              >
                {color.name}
              </button>
            ))}
          </div>
        </div>

        <div>
          <label className="mb-2 block text-sm font-semibold text-primary">
            원단 색상
          </label>
          <div className="grid grid-cols-3 gap-2">
            {fabricColors.map((color) => (
              <button
                key={color.name}
                type="button"
                onClick={() => setFabricColor(color.value)}
                className={cn(
                  "min-h-12 border p-1 text-xs font-semibold",
                  draft.style.fabricColor === color.value
                    ? "border-primary"
                    : "border-[#d8cdb8]",
                )}
                style={{
                  backgroundColor: color.value,
                  color: getReadableTextColor(color.value),
                }}
              >
                {color.name}
              </button>
            ))}
          </div>
        </div>
      </div>
    </section>
  );

  const sizePanel = (
    <section className="border border-[#d8cdb8] bg-[#fbfaf5] p-4 shadow-sm">
      <p className="text-xs font-semibold uppercase tracking-[0.16em] text-secondary">
        Size & Production
      </p>
      <h2 className="mt-2 text-lg font-bold text-primary">크기와 제작 조건</h2>

      <div className="mt-4 space-y-5">
        <div>
          <label className="mb-2 block text-sm font-semibold text-primary">
            라벨 크기
          </label>
          <div className="grid gap-2">
            {sizePresets.map((size) => (
              <button
                key={size.id}
                type="button"
                onClick={() =>
                  updateDraft((current) => ({
                    ...current,
                    size: {
                      widthMm: size.widthMm,
                      heightMm: size.heightMm,
                    },
                  }))
                }
                className={cn(
                  "min-h-11 border px-3 text-left text-sm font-semibold",
                  selectedSizeId === size.id
                    ? "border-primary bg-primary text-primary-foreground"
                    : "border-[#d8cdb8] bg-white/60 text-muted-foreground",
                )}
              >
                {size.label}
              </button>
            ))}
          </div>
        </div>

        <div>
          <label className="mb-2 block text-sm font-semibold text-primary">
            접지 방식
          </label>
          <select
            value={draft.productionOptions.foldType}
            onChange={(event) =>
              updateDraft((current) => ({
                ...current,
                productionOptions: {
                  ...current.productionOptions,
                  foldType: event.target.value,
                },
              }))
            }
            className="h-11 w-full border border-[#d8cdb8] bg-white px-3 text-sm outline-none focus:border-primary"
          >
            {foldTypes.map((foldType) => (
              <option key={foldType} value={foldType}>
                {foldType}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label className="mb-2 block text-sm font-semibold text-primary">
            예상 수량
          </label>
          <select
            value={quantitySelectValue}
            onChange={(event) => {
              const value = event.target.value;
              updateDraft((current) => ({
                ...current,
                productionOptions: {
                  ...current.productionOptions,
                  quantity: value,
                },
              }));
            }}
            className="h-11 w-full border border-[#d8cdb8] bg-white px-3 text-sm outline-none focus:border-primary"
          >
            {quantityOptions.map((quantity) => (
              <option key={quantity} value={quantity}>
                {quantity}
              </option>
            ))}
          </select>
          {quantitySelectValue === "직접 입력" && (
            <input
              value={customQuantity}
              onChange={(event) => {
                setCustomQuantity(event.target.value);
                updateDraft((current) => ({
                  ...current,
                  productionOptions: {
                    ...current.productionOptions,
                    quantity: event.target.value || "직접 입력",
                  },
                }));
              }}
              placeholder="예: 2,000개"
              className="mt-2 h-11 w-full border border-[#d8cdb8] bg-white px-3 text-sm outline-none focus:border-primary"
            />
          )}
        </div>
      </div>
    </section>
  );

  const quotePanel = (
    <section className="border border-[#d8cdb8] bg-[#fbfaf5] p-4 shadow-sm">
      <p className="text-xs font-semibold uppercase tracking-[0.16em] text-secondary">
        Request Quote
      </p>
      <h2 className="mt-2 text-lg font-bold text-primary">상담용 시안 정보</h2>
      <dl className="mt-4 space-y-3 text-sm">
        <div className="grid grid-cols-[92px_1fr] gap-3">
          <dt className="text-muted-foreground">라벨 종류</dt>
          <dd className="font-semibold text-primary">직조라벨</dd>
        </div>
        <div className="grid grid-cols-[92px_1fr] gap-3">
          <dt className="text-muted-foreground">템플릿</dt>
          <dd className="font-semibold text-primary">{activeTemplate.name}</dd>
        </div>
        <div className="grid grid-cols-[92px_1fr] gap-3">
          <dt className="text-muted-foreground">크기</dt>
          <dd className="font-semibold text-primary">
            {mmLabel(draft.size.widthMm, draft.size.heightMm)}
          </dd>
        </div>
        <div className="grid grid-cols-[92px_1fr] gap-3">
          <dt className="text-muted-foreground">접지</dt>
          <dd className="font-semibold text-primary">
            {draft.productionOptions.foldType}
          </dd>
        </div>
        <div className="grid grid-cols-[92px_1fr] gap-3">
          <dt className="text-muted-foreground">수량</dt>
          <dd className="font-semibold text-primary">
            {draft.productionOptions.quantity}
          </dd>
        </div>
      </dl>

      <div className="mt-5 grid gap-3">
        <Button
          type="button"
          onClick={saveDraft}
          variant="outline"
          className="min-h-11 rounded-none bg-white"
        >
          <Save className="h-4 w-4" />
          미리보기 저장
        </Button>
        <Button
          type="button"
          onClick={goToQuote}
          className="min-h-12 rounded-none bg-primary text-primary-foreground hover:bg-primary/90"
        >
          <Send className="h-4 w-4" />
          이 시안으로 견적문의하기
        </Button>
      </div>
    </section>
  );

  const preview = (
    <section className="self-start border border-[#d8cdb8] bg-[#fbfaf5] p-4 shadow-sm">
      <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.16em] text-secondary">
            Preview Canvas
          </p>
          <h2 className="mt-1 text-lg font-bold text-primary">
            {activeTemplate.name}
          </h2>
        </div>
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => setZoom((value) => Math.max(0.75, value - 0.1))}
            className="flex h-11 w-11 items-center justify-center border border-[#d8cdb8] bg-white text-primary"
            aria-label="축소"
          >
            <ZoomOut className="h-4 w-4" />
          </button>
          <span className="min-w-14 text-center text-xs font-semibold text-muted-foreground">
            {Math.round(zoom * 100)}%
          </span>
          <button
            type="button"
            onClick={() => setZoom((value) => Math.min(1.25, value + 0.1))}
            className="flex h-11 w-11 items-center justify-center border border-[#d8cdb8] bg-white text-primary"
            aria-label="확대"
          >
            <ZoomIn className="h-4 w-4" />
          </button>
        </div>
      </div>

      <div
        className="relative flex min-h-[300px] items-center justify-center overflow-hidden bg-[#eee8dc] p-8 md:min-h-[420px]"
        style={{
          backgroundImage:
            "linear-gradient(45deg, rgba(255,255,255,.45) 25%, transparent 25%), linear-gradient(-45deg, rgba(255,255,255,.45) 25%, transparent 25%), linear-gradient(45deg, transparent 75%, rgba(255,255,255,.45) 75%), linear-gradient(-45deg, transparent 75%, rgba(255,255,255,.45) 75%)",
          backgroundPosition: "0 0, 0 10px, 10px -10px, -10px 0",
          backgroundSize: "20px 20px",
        }}
      >
        <div className="relative">
          <div
            className="relative overflow-visible border border-[#c9b895] shadow-[0_18px_45px_rgba(50,38,22,0.16)]"
            style={{
              width: `${previewSize.width}px`,
              height: `${previewSize.height}px`,
              backgroundColor: draft.style.fabricColor,
              color: draft.style.threadColor,
              backgroundImage:
                "repeating-linear-gradient(0deg, rgba(255,255,255,.13) 0, rgba(255,255,255,.13) 1px, transparent 1px, transparent 4px), repeating-linear-gradient(90deg, rgba(0,0,0,.055) 0, rgba(0,0,0,.055) 1px, transparent 1px, transparent 5px)",
              borderColor: draft.style.borderColor ?? "#c9b895",
            }}
          >
            <span
              aria-hidden="true"
              className="absolute inset-y-0 left-0 w-[7%]"
              style={{
                backgroundColor: draft.style.edgeColor,
                backgroundImage:
                  "repeating-linear-gradient(180deg, rgba(255,255,255,.22) 0, rgba(255,255,255,.22) 2px, transparent 2px, transparent 7px)",
              }}
            />
            <span
              aria-hidden="true"
              className="absolute inset-y-0 right-0 w-[7%]"
              style={{
                backgroundColor: draft.style.edgeColor,
                backgroundImage:
                  "repeating-linear-gradient(180deg, rgba(255,255,255,.22) 0, rgba(255,255,255,.22) 2px, transparent 2px, transparent 7px)",
              }}
            />
            {draft.style.borderColor && (
              <span
                aria-hidden="true"
                className="absolute inset-[10%] border"
                style={{ borderColor: draft.style.borderColor }}
              />
            )}

            {draft.textLayers.map((layer) => {
              const isActive = activeLayerId === layer.id;
              return (
                <button
                  key={layer.id}
                  type="button"
                  onClick={() => setActiveLayerId(layer.id)}
                  className={cn(
                    "absolute min-h-11 min-w-16 -translate-x-1/2 -translate-y-1/2 px-2 py-1 transition-colors",
                    isActive
                      ? "border border-[#b98a43] bg-white/10"
                      : "border border-transparent hover:border-[#b98a43]/60",
                  )}
                  style={{
                    left: `${layer.x}%`,
                    top: `${layer.y}%`,
                    color: layer.color,
                    fontFamily: layer.fontFamily,
                    fontSize: `${layer.fontSize * zoom}px`,
                    fontWeight: getWeightValue(layer.fontWeight),
                    textAlign: layer.align,
                    lineHeight: 1,
                    width: layer.align === "left" ? "42%" : "auto",
                  }}
                >
                  {layer.value || "텍스트"}
                  {isActive &&
                    ["left-[-5px] top-[-5px]", "right-[-5px] top-[-5px]", "bottom-[-5px] left-[-5px]", "bottom-[-5px] right-[-5px]"].map(
                      (position) => (
                        <span
                          key={position}
                          aria-hidden="true"
                          className={cn(
                            "absolute h-2.5 w-2.5 border border-[#b98a43] bg-[#fbfaf5]",
                            position,
                          )}
                        />
                      ),
                    )}
                </button>
              );
            })}
          </div>

          <span className="absolute -bottom-8 left-1/2 -translate-x-1/2 text-sm font-semibold text-primary">
            {draft.size.widthMm}mm
          </span>
          <span className="absolute -right-12 top-1/2 -translate-y-1/2 rotate-90 text-sm font-semibold text-primary">
            {draft.size.heightMm}mm
          </span>
        </div>
      </div>
    </section>
  );

  return (
    <section className="bg-[#eee8dc] px-4 py-5 md:px-8 xl:px-10">
      <div className="sticky top-0 z-20 -mx-4 mb-5 border-b border-[#d8cdb8] bg-[#fbfaf5]/95 px-4 py-3 backdrop-blur md:-mx-8 md:px-8 xl:-mx-10 xl:px-10">
        <div className="flex flex-col gap-3 xl:flex-row xl:items-center xl:justify-between">
          <div className="flex flex-wrap items-center gap-x-4 gap-y-1">
            <span className="font-serif text-2xl font-bold tracking-[0.08em] text-primary">
              YES LABEL
            </span>
            <span className="hidden h-6 w-px bg-[#d8cdb8] sm:block" />
            <div>
              <h1 className="text-xl font-bold text-primary md:text-2xl">
                직조라벨 셀프 디자인
              </h1>
              <p className="text-sm text-muted-foreground">
                현재 크기: {mmLabel(draft.size.widthMm, draft.size.heightMm)}
              </p>
            </div>
          </div>

          <div className="flex flex-wrap gap-2">
            <Button
              type="button"
              onClick={resetDraft}
              variant="outline"
              className="rounded-none bg-white"
            >
              <RotateCcw className="h-4 w-4" />
              초기화
            </Button>
            <Button
              type="button"
              onClick={saveDraft}
              variant="outline"
              className="rounded-none bg-white"
            >
              <Save className="h-4 w-4" />
              미리보기 저장
            </Button>
            <Button
              type="button"
              onClick={goToQuote}
              className="rounded-none bg-primary text-primary-foreground hover:bg-primary/90"
            >
              <Send className="h-4 w-4" />
              이 시안으로 견적문의하기
            </Button>
          </div>
        </div>
        {notice && (
          <p className="mt-3 border border-[#d8cdb8] bg-[#f6f1e8] px-3 py-2 text-sm font-semibold text-primary">
            <Check className="mr-2 inline h-4 w-4 text-secondary" />
            {notice}
          </p>
        )}
      </div>

      <div className="grid gap-5 lg:grid-cols-[260px_minmax(0,1fr)_320px]">
        <div className="hidden lg:block">{labelTypePanel}</div>
        {preview}
        <div className="hidden space-y-5 lg:block">
          {textPanel}
          {colorPanel}
          {sizePanel}
          {quotePanel}
        </div>
      </div>

      <div className="mt-5 lg:hidden">
        <div className="grid grid-cols-5 border border-[#d8cdb8] bg-[#fbfaf5]">
          {mobileTabs.map((tab) => {
            const Icon = tab.icon;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => setMobileTab(tab.id)}
                className={cn(
                  "flex min-h-14 flex-col items-center justify-center gap-1 border-r border-[#d8cdb8] text-xs font-semibold last:border-r-0",
                  mobileTab === tab.id
                    ? "bg-primary text-primary-foreground"
                    : "text-muted-foreground",
                )}
              >
                <Icon className="h-4 w-4" />
                {tab.label}
              </button>
            );
          })}
        </div>
        <div className="mt-3">
          {mobileTab === "template" && labelTypePanel}
          {mobileTab === "text" && textPanel}
          {mobileTab === "color" && colorPanel}
          {mobileTab === "size" && sizePanel}
          {mobileTab === "quote" && quotePanel}
        </div>
      </div>
    </section>
  );
}
