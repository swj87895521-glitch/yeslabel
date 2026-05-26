import { useEffect, useState } from "react";
import { Link, useLocation } from "wouter";
import { useCreateInquiry } from "@workspace/api-client-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Checkbox } from "@/components/ui/checkbox";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { useToast } from "@/hooks/use-toast";
import { ArrowLeft, ArrowRight, Check, UploadCloud } from "lucide-react";

const LABEL_TYPES = [
  { id: "woven-label", name: "직조라벨" },
  { id: "care-label", name: "케어라벨" },
  { id: "printed-label", name: "인쇄라벨" },
  { id: "hangtag", name: "행택" },
];

const PRODUCT_TYPES = [
  { id: "t-shirt", name: "티셔츠" },
  { id: "shirt", name: "셔츠" },
  { id: "hoodie", name: "후드/맨투맨" },
  { id: "pants", name: "팬츠" },
  { id: "outer", name: "아우터" },
  { id: "kids", name: "아동복" },
  { id: "sports", name: "스포츠웨어" },
  { id: "bags", name: "가방/잡화" },
  { id: "uniform", name: "유니폼" },
  { id: "other", name: "기타" },
];

type SelfDesignDraft = {
  labelType: "woven-label";
  templateId: string;
  size: {
    widthMm: number;
    heightMm: number;
  };
  textLayers: {
    id: string;
    value: string;
    fontFamily: string;
    fontSize: number;
    fontWeight: "regular" | "medium" | "bold";
    color: string;
    x: number;
    y: number;
    align: "left" | "center" | "right";
  }[];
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

const selfDesignDraftKey = "yeslabel.selfDesignDraft.v1";

const templateNameMap: Record<string, string> = {
  "basic-brand": "기본 브랜드형",
  "brand-subcopy": "브랜드 + 서브문구형",
  "classic-border": "테두리 클래식형",
  "icon-brand": "아이콘 + 브랜드형",
  "size-included": "사이즈 포함형",
};

const colorNameMap: Record<string, string> = {
  "#10233b": "네이비",
  "#171717": "블랙",
  "#efe6d4": "아이보리",
  "#f2eadc": "아이보리",
  "#7a5635": "브라운",
  "#b98a43": "골드",
  "#747474": "그레이",
  "#ffffff": "화이트",
  "#fbfaf5": "화이트",
  "#d8c5a8": "베이지",
  "#b8b4aa": "그레이",
};

function getColorName(color: string) {
  return colorNameMap[color.toLowerCase()] ?? color;
}

function formatSelfDesignDraft(draft: SelfDesignDraft) {
  const textSummary = draft.textLayers
    .map((layer) => `${layer.id}: ${layer.value}`)
    .join(" / ");

  return [
    "[셀프 디자인 시안]",
    "라벨 종류: 직조라벨",
    `템플릿: ${templateNameMap[draft.templateId] ?? draft.templateId}`,
    `크기: ${draft.size.widthMm}mm x ${draft.size.heightMm}mm`,
    `문구: ${textSummary}`,
    `실 색상: ${getColorName(draft.style.threadColor)}`,
    `원단 색상: ${getColorName(draft.style.fabricColor)}`,
    `접지 방식: ${draft.productionOptions.foldType}`,
    `예상 수량: ${draft.productionOptions.quantity}`,
  ].join("\n");
}

function mapFoldTypeToOrderValue(foldType: string) {
  if (foldType === "접지 없음") return "none";
  if (foldType === "센터접기") return "center";
  if (foldType === "루프접기") return "loop";
  if (foldType === "양끝접기") return "straight";
  if (foldType === "맨하탄접기") return "mitre";
  return "need_consulting";
}

export default function CustomOrder() {
  const [step, setStep] = useState(1);
  const [selfDesignSummary, setSelfDesignSummary] = useState("");
  const [, setLocation] = useLocation();
  const { toast } = useToast();
  const createInquiry = useCreateInquiry();

  const [formData, setFormData] = useState({
    labelTypes: [] as string[],
    productTypes: [] as string[],
    sizeText: "",
    quantityText: "",
    material: "",
    colorCount: "",
    foldingMethod: "",
    sewingPosition: "",
    dueDate: "",
    designFileStatus: "need_consulting" as "has_file" | "no_file" | "need_consulting",
    companyName: "",
    brandName: "",
    managerName: "",
    phone: "",
    email: "",
    message: "",
    privacyAgreed: false,
  });

  useEffect(() => {
    const shouldLoadSelfDesignDraft = window.location.search.includes(
      "source=self-design",
    );

    if (!shouldLoadSelfDesignDraft) {
      return;
    }

    const savedDraft = window.localStorage.getItem(selfDesignDraftKey);

    if (!savedDraft) {
      return;
    }

    try {
      const draft = JSON.parse(savedDraft) as SelfDesignDraft;
      const draftSummary = formatSelfDesignDraft(draft);

      setSelfDesignSummary(draftSummary);
      setFormData((current) => ({
        ...current,
        labelTypes: ["woven-label"],
        sizeText: `${draft.size.widthMm}mm x ${draft.size.heightMm}mm`,
        quantityText: draft.productionOptions.quantity,
        material: "need_consulting",
        colorCount: "need_consulting",
        foldingMethod: mapFoldTypeToOrderValue(draft.productionOptions.foldType),
        designFileStatus: "need_consulting",
        message: current.message
          ? `${current.message}\n\n${draftSummary}`
          : draftSummary,
      }));
      setStep(3);
    } catch {
      window.localStorage.removeItem(selfDesignDraftKey);
    }
  }, []);

  const toggleArrayItem = (field: "labelTypes" | "productTypes", id: string) => {
    setFormData((prev) => {
      const current = prev[field];
      if (current.includes(id)) {
        return { ...prev, [field]: current.filter((item) => item !== id) };
      } else {
        return { ...prev, [field]: [...current, id] };
      }
    });
  };

  const handleNext = () => {
    // Validation
    if (step === 1 && formData.labelTypes.length === 0) {
      toast({ title: "라벨 종류를 선택해주세요.", variant: "destructive" });
      return;
    }
    if (step === 2 && formData.productTypes.length === 0) {
      toast({ title: "사용 제품을 선택해주세요.", variant: "destructive" });
      return;
    }
    if (step === 3 && !formData.quantityText) {
      toast({ title: "예상 수량을 입력해주세요.", variant: "destructive" });
      return;
    }
    
    setStep(step + 1);
    window.scrollTo(0, 0);
  };

  const handlePrev = () => {
    setStep(step - 1);
    window.scrollTo(0, 0);
  };

  const handleSubmit = () => {
    if (!formData.companyName || !formData.managerName || !formData.phone || !formData.email) {
      toast({ title: "필수 고객 정보를 모두 입력해주세요.", variant: "destructive" });
      return;
    }
    if (!formData.privacyAgreed) {
      toast({ title: "개인정보 수집 및 이용에 동의해주세요.", variant: "destructive" });
      return;
    }

    createInquiry.mutate(
      { data: formData },
      {
        onSuccess: (data) => {
          setLocation(`/custom-order/complete?id=${data?.data?.inquiryNumber}`);
        },
        onError: () => {
          toast({ title: "오류가 발생했습니다.", description: "다시 시도해주세요.", variant: "destructive" });
        }
      }
    );
  };

  const progress = (step / 6) * 100;

  return (
    <div className="w-full bg-muted/30 min-h-screen">
      <div className="bg-primary py-12 md:py-16 text-primary-foreground">
        <div className="container mx-auto px-4 md:px-8 text-center">
          <h1 className="text-3xl md:text-4xl font-serif font-bold mb-4">맞춤 견적 문의</h1>
          <p className="text-primary-foreground/80 max-w-2xl mx-auto">
            원하시는 사양을 선택해주시면, 전문가가 최적의 솔루션과 견적을 안내해 드립니다.
          </p>
        </div>
      </div>

      <div className="container mx-auto px-4 md:px-8 py-8 md:py-12">
        <div className="max-w-3xl mx-auto">
          {/* Progress bar */}
          <div className="mb-12">
            <div className="flex justify-between text-sm font-medium mb-2 text-muted-foreground">
              <span>Step {step} of 6</span>
              <span>{Math.round(progress)}%</span>
            </div>
            <div className="w-full bg-border h-2">
              <div 
                className="bg-secondary h-2 transition-all duration-500 ease-in-out" 
                style={{ width: `${progress}%` }}
              />
            </div>
          </div>

          {selfDesignSummary && (
            <div className="mb-8 border border-[#d8cdb8] bg-[#fbfaf5] p-5 shadow-sm">
              <p className="text-xs font-semibold uppercase tracking-[0.16em] text-secondary">
                Self Design Draft
              </p>
              <h2 className="mt-2 text-xl font-bold text-primary">
                셀프 디자인 시안이 연결되었습니다.
              </h2>
              <pre className="mt-4 whitespace-pre-wrap break-words border border-[#d8cdb8] bg-[#f6f1e8] p-4 text-sm leading-relaxed text-primary">
                {selfDesignSummary}
              </pre>
            </div>
          )}

          <div className="bg-card border border-border shadow-sm p-6 md:p-12 mb-8">
            {/* Step 1: Label Types */}
            {step === 1 && (
              <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
                <div className="text-center mb-8">
                  <h2 className="text-2xl font-serif font-bold text-primary mb-2">제작하실 라벨 종류를 선택해주세요</h2>
                  <p className="text-muted-foreground">중복 선택이 가능합니다.</p>
                </div>
                <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                  {LABEL_TYPES.map((type) => {
                    const isSelected = formData.labelTypes.includes(type.id);
                    return (
                      <div 
                        key={type.id}
                        onClick={() => toggleArrayItem("labelTypes", type.id)}
                        className={`cursor-pointer border p-4 text-center transition-all ${
                          isSelected 
                            ? "border-secondary bg-secondary/5 text-secondary font-bold" 
                            : "border-border hover:border-primary/30"
                        }`}
                      >
                        {type.name}
                      </div>
                    );
                  })}
                </div>
              </div>
            )}

            {/* Step 2: Product Types */}
            {step === 2 && (
              <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
                <div className="text-center mb-8">
                  <h2 className="text-2xl font-serif font-bold text-primary mb-2">어떤 제품에 부착하시나요?</h2>
                  <p className="text-muted-foreground">중복 선택이 가능합니다.</p>
                </div>
                <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                  {PRODUCT_TYPES.map((type) => {
                    const isSelected = formData.productTypes.includes(type.id);
                    return (
                      <div 
                        key={type.id}
                        onClick={() => toggleArrayItem("productTypes", type.id)}
                        className={`cursor-pointer border p-4 text-center transition-all ${
                          isSelected 
                            ? "border-secondary bg-secondary/5 text-secondary font-bold" 
                            : "border-border hover:border-primary/30"
                        }`}
                      >
                        {type.name}
                      </div>
                    );
                  })}
                </div>
              </div>
            )}

            {/* Step 3: Specifications */}
            {step === 3 && (
              <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
                <div className="text-center mb-8">
                  <h2 className="text-2xl font-serif font-bold text-primary mb-2">제작 조건을 입력해주세요</h2>
                  <p className="text-muted-foreground">모르시는 항목은 비워두셔도 상담 시 안내해드립니다.</p>
                </div>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <Label>예상 수량 <span className="text-destructive">*</span></Label>
                    <Input 
                      placeholder="예: 1,000개" 
                      value={formData.quantityText}
                      onChange={(e) => setFormData({...formData, quantityText: e.target.value})}
                      className="rounded-none"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label>예상 사이즈</Label>
                    <Input 
                      placeholder="가로 x 세로 (mm)" 
                      value={formData.sizeText}
                      onChange={(e) => setFormData({...formData, sizeText: e.target.value})}
                      className="rounded-none"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label>희망 소재</Label>
                    <Select value={formData.material} onValueChange={(val) => setFormData({...formData, material: val})}>
                      <SelectTrigger className="rounded-none border-border">
                        <SelectValue placeholder="소재 선택" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="cotton">면 (Cotton)</SelectItem>
                        <SelectItem value="polyester">폴리에스터 (Polyester)</SelectItem>
                        <SelectItem value="nylon">나일론 (Nylon)</SelectItem>
                        <SelectItem value="satin">공단 (Satin)</SelectItem>
                        <SelectItem value="leather">가죽 (Leather)</SelectItem>
                        <SelectItem value="need_consulting">상담 후 결정</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="space-y-2">
                    <Label>인쇄/직조 컬러 수</Label>
                    <Select value={formData.colorCount} onValueChange={(val) => setFormData({...formData, colorCount: val})}>
                      <SelectTrigger className="rounded-none border-border">
                        <SelectValue placeholder="컬러 수 선택" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="1">1도 (단색)</SelectItem>
                        <SelectItem value="2">2도</SelectItem>
                        <SelectItem value="3">3도</SelectItem>
                        <SelectItem value="4">4도 이상 (풀컬러)</SelectItem>
                        <SelectItem value="need_consulting">상담 후 결정</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="space-y-2">
                    <Label>접지 방식</Label>
                    <Select value={formData.foldingMethod} onValueChange={(val) => setFormData({...formData, foldingMethod: val})}>
                      <SelectTrigger className="rounded-none border-border">
                        <SelectValue placeholder="접지 방식 선택" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="straight">양끝접기 (Straight Cut)</SelectItem>
                        <SelectItem value="center">반접기 (Center Fold)</SelectItem>
                        <SelectItem value="loop">루프접기 (Loop Fold)</SelectItem>
                        <SelectItem value="mitre">삼각접기 (Mitre Fold)</SelectItem>
                        <SelectItem value="none">접지없음 (No Fold)</SelectItem>
                        <SelectItem value="need_consulting">상담 후 결정</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="space-y-2">
                    <Label>희망 납기일</Label>
                    <Input 
                      type="date"
                      value={formData.dueDate}
                      onChange={(e) => setFormData({...formData, dueDate: e.target.value})}
                      className="rounded-none"
                    />
                  </div>
                </div>
              </div>
            )}

            {/* Step 4: File Upload */}
            {step === 4 && (
              <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
                <div className="text-center mb-8">
                  <h2 className="text-2xl font-serif font-bold text-primary mb-2">디자인 파일이 있으신가요?</h2>
                  <p className="text-muted-foreground">로고나 시안 파일이 있다면 업로드해주세요.</p>
                </div>
                
                <RadioGroup 
                  value={formData.designFileStatus} 
                  onValueChange={(val: any) => setFormData({...formData, designFileStatus: val})}
                  className="space-y-4"
                >
                  <div className="flex items-center space-x-2 border p-4 cursor-pointer hover:bg-muted/50">
                    <RadioGroupItem value="has_file" id="r1" />
                    <Label htmlFor="r1" className="flex-1 cursor-pointer font-medium text-base">네, 파일이 준비되어 있습니다.</Label>
                  </div>
                  {formData.designFileStatus === "has_file" && (
                    <div className="pl-8 pb-4">
                      <div className="border-2 border-dashed border-border p-8 text-center bg-muted/20">
                        <UploadCloud className="w-10 h-10 text-muted-foreground mx-auto mb-4" />
                        <p className="text-sm font-medium mb-1">클릭하여 파일을 선택하거나 이곳으로 드래그하세요.</p>
                        <p className="text-xs text-muted-foreground mb-4">AI, PDF, EPS, JPG, PNG 파일 (최대 10MB)</p>
                        <Button variant="outline" size="sm" className="rounded-none">파일 선택</Button>
                        <p className="text-xs text-muted-foreground mt-4 mt-2">
                          * MVP 데모 버전에서는 실제 파일 업로드가 동작하지 않습니다.
                        </p>
                      </div>
                    </div>
                  )}
                  <div className="flex items-center space-x-2 border p-4 cursor-pointer hover:bg-muted/50">
                    <RadioGroupItem value="need_consulting" id="r2" />
                    <Label htmlFor="r2" className="flex-1 cursor-pointer font-medium text-base">아니오, 디자인 상담이 필요합니다.</Label>
                  </div>
                  <div className="flex items-center space-x-2 border p-4 cursor-pointer hover:bg-muted/50">
                    <RadioGroupItem value="no_file" id="r3" />
                    <Label htmlFor="r3" className="flex-1 cursor-pointer font-medium text-base">추후에 전달하겠습니다.</Label>
                  </div>
                </RadioGroup>
              </div>
            )}

            {/* Step 5: Contact Info */}
            {step === 5 && (
              <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
                <div className="text-center mb-8">
                  <h2 className="text-2xl font-serif font-bold text-primary mb-2">고객 정보를 입력해주세요</h2>
                  <p className="text-muted-foreground">정확한 견적 안내를 위해 연락처를 확인해주세요.</p>
                </div>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <Label>회사/브랜드명 <span className="text-destructive">*</span></Label>
                    <Input 
                      placeholder="예스물산" 
                      value={formData.companyName}
                      onChange={(e) => setFormData({...formData, companyName: e.target.value})}
                      className="rounded-none"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label>담당자명 <span className="text-destructive">*</span></Label>
                    <Input 
                      placeholder="홍길동" 
                      value={formData.managerName}
                      onChange={(e) => setFormData({...formData, managerName: e.target.value})}
                      className="rounded-none"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label>연락처 <span className="text-destructive">*</span></Label>
                    <Input 
                      placeholder="010-0000-0000" 
                      value={formData.phone}
                      onChange={(e) => setFormData({...formData, phone: e.target.value})}
                      className="rounded-none"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label>이메일 <span className="text-destructive">*</span></Label>
                    <Input 
                      type="email"
                      placeholder="example@email.com" 
                      value={formData.email}
                      onChange={(e) => setFormData({...formData, email: e.target.value})}
                      className="rounded-none"
                    />
                  </div>
                  <div className="space-y-2 md:col-span-2">
                    <Label>기타 문의사항</Label>
                    <Textarea 
                      placeholder="추가로 전달하실 내용을 적어주세요." 
                      value={formData.message}
                      onChange={(e) => setFormData({...formData, message: e.target.value})}
                      className="min-h-[100px] rounded-none"
                    />
                  </div>
                </div>

                <div className="pt-6 border-t border-border flex items-start space-x-2">
                  <Checkbox 
                    id="privacy" 
                    checked={formData.privacyAgreed}
                    onCheckedChange={(checked: boolean) => setFormData({...formData, privacyAgreed: checked})}
                  />
                  <div className="grid gap-1.5 leading-none -mt-1">
                    <label
                      htmlFor="privacy"
                      className="text-sm font-medium leading-none cursor-pointer"
                    >
                      개인정보 수집 및 이용 동의 <span className="text-destructive">*</span>
                    </label>
                    <p className="text-sm text-muted-foreground">
                      견적 상담 및 안내를 위해 연락처 정보를 수집합니다.
                    </p>
                  </div>
                </div>
              </div>
            )}

            {/* Step 6: Review */}
            {step === 6 && (
              <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
                <div className="text-center mb-8">
                  <h2 className="text-2xl font-serif font-bold text-primary mb-2">입력하신 내용을 확인해주세요</h2>
                  <p className="text-muted-foreground">수정이 필요한 항목은 이전 단계로 돌아가서 변경할 수 있습니다.</p>
                </div>
                
                <div className="bg-muted/30 p-6 md:p-8 border border-border">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-6">
                    <div>
                      <h3 className="font-bold text-primary mb-4 border-b pb-2">제작 정보</h3>
                      <dl className="space-y-3 text-sm">
                        <div className="grid grid-cols-3">
                          <dt className="text-muted-foreground">라벨 종류</dt>
                          <dd className="col-span-2 font-medium">{formData.labelTypes.join(", ")}</dd>
                        </div>
                        <div className="grid grid-cols-3">
                          <dt className="text-muted-foreground">사용 제품</dt>
                          <dd className="col-span-2 font-medium">{formData.productTypes.join(", ")}</dd>
                        </div>
                        <div className="grid grid-cols-3">
                          <dt className="text-muted-foreground">예상 수량</dt>
                          <dd className="col-span-2 font-medium">{formData.quantityText}</dd>
                        </div>
                        <div className="grid grid-cols-3">
                          <dt className="text-muted-foreground">디자인 파일</dt>
                          <dd className="col-span-2 font-medium">
                            {formData.designFileStatus === "has_file" ? "보유" : 
                             formData.designFileStatus === "need_consulting" ? "상담 필요" : "추후 전달"}
                          </dd>
                        </div>
                      </dl>
                    </div>
                    <div>
                      <h3 className="font-bold text-primary mb-4 border-b pb-2">고객 정보</h3>
                      <dl className="space-y-3 text-sm">
                        <div className="grid grid-cols-3">
                          <dt className="text-muted-foreground">회사명</dt>
                          <dd className="col-span-2 font-medium">{formData.companyName}</dd>
                        </div>
                        <div className="grid grid-cols-3">
                          <dt className="text-muted-foreground">담당자</dt>
                          <dd className="col-span-2 font-medium">{formData.managerName}</dd>
                        </div>
                        <div className="grid grid-cols-3">
                          <dt className="text-muted-foreground">연락처</dt>
                          <dd className="col-span-2 font-medium">{formData.phone}</dd>
                        </div>
                        <div className="grid grid-cols-3">
                          <dt className="text-muted-foreground">이메일</dt>
                          <dd className="col-span-2 font-medium">{formData.email}</dd>
                        </div>
                      </dl>
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>

          <div className="flex justify-between items-center">
            {step > 1 ? (
              <Button onClick={handlePrev} variant="outline" className="rounded-none h-12 px-6 bg-background">
                <ArrowLeft className="w-4 h-4 mr-2" /> 이전 단계
              </Button>
            ) : (
              <div></div>
            )}
            
            {step < 6 ? (
              <Button onClick={handleNext} className="rounded-none h-12 px-8 bg-primary text-primary-foreground hover:bg-primary/90">
                다음 단계 <ArrowRight className="w-4 h-4 ml-2" />
              </Button>
            ) : (
              <Button 
                onClick={handleSubmit} 
                className="rounded-none h-12 px-10 bg-secondary text-secondary-foreground hover:bg-secondary/90 text-lg font-bold"
                disabled={createInquiry.isPending}
              >
                {createInquiry.isPending ? "제출 중..." : "견적 문의 제출하기"}
                {!createInquiry.isPending && <Check className="w-5 h-5 ml-2" />}
              </Button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
