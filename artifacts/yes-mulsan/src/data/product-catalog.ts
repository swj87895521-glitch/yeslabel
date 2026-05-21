export type CatalogProduct = {
  id: string;
  slug: string;
  categoryId: string;
  categoryName: string;
  englishName: string;
  name: string;
  description: string;
  shortDescription: string;
  imageUrl?: string;
  tags: string[];
  options: string[];
  mainUse: string;
  recommendedFor: string;
  featureSummary: string;
};

export const productCatalog: CatalogProduct[] = [
  {
    id: "woven-label",
    slug: "woven-label",
    categoryId: "woven-label",
    categoryName: "직조라벨",
    englishName: "Woven Labels",
    name: "직조라벨",
    description:
      "실로 로고와 문구를 표현하는 고급 의류 라벨입니다. 브랜드 목라벨, 소매 포인트, 밑단 라벨에 적합합니다.",
    shortDescription: "실로 로고와 문구를 표현하는 고급 의류 라벨입니다.",
    imageUrl: `${import.meta.env.BASE_URL}images/book-samples/woven-cream.svg`,
    tags: ["브랜드라벨", "고급감", "내구성"],
    options: ["고밀도 직조", "양끝접기", "센터접기", "루프접기"],
    mainUse: "목라벨, 소매 포인트, 밑단 라벨",
    recommendedFor: "브랜드 라벨을 고급스럽게 완성하려는 의류 브랜드",
    featureSummary: "실의 조직감과 컬러 대비가 살아 있어 오래 사용할 수 있습니다.",
  },
  {
    id: "care-label",
    slug: "care-label",
    categoryId: "care-label",
    categoryName: "케어라벨",
    englishName: "Care Labels",
    name: "케어라벨",
    description:
      "세탁방법, 혼용률, 제조국 정보를 담는 의류 필수 라벨입니다. 의류 안쪽에 부착해 제품 정보를 전달합니다.",
    shortDescription: "세탁방법, 혼용률, 제조국 정보를 담는 의류 필수 라벨입니다.",
    imageUrl: `${import.meta.env.BASE_URL}images/book-samples/care-long.svg`,
    tags: ["세탁표기", "혼용률", "정보라벨"],
    options: ["공단", "나일론", "양면 인쇄", "롤 라벨"],
    mainUse: "의류 안쪽 세탁 및 혼용률 표기",
    recommendedFor: "판매용 의류를 제작하는 브랜드와 제조사",
    featureSummary: "필수 정보를 깔끔하게 담아 제품 신뢰도를 높입니다.",
  },
  {
    id: "printed-label",
    slug: "printed-label",
    categoryId: "printed-label",
    categoryName: "인쇄라벨",
    englishName: "Printed Labels",
    name: "인쇄라벨",
    description:
      "공단, 면, 나일론 등 다양한 소재에 로고와 정보를 인쇄하는 라벨입니다. 브랜드라벨, 케어라벨, 사이즈라벨에 폭넓게 활용됩니다.",
    shortDescription: "다양한 소재에 로고와 정보를 인쇄하는 실용적인 라벨입니다.",
    imageUrl: `${import.meta.env.BASE_URL}images/book-samples/printed-satin.svg`,
    tags: ["실용형", "빠른 제작", "다양한 소재"],
    options: ["공단 인쇄", "면 인쇄", "나일론 인쇄", "단색/다색 인쇄"],
    mainUse: "브랜드라벨, 케어라벨, 사이즈라벨",
    recommendedFor: "빠르고 유연한 제작이 필요한 의류 브랜드",
    featureSummary: "소재 선택 폭이 넓고 다양한 정보 표현에 적합합니다.",
  },
  {
    id: "size-label",
    slug: "size-label",
    categoryId: "size-label",
    categoryName: "사이즈라벨",
    englishName: "Size Labels",
    name: "사이즈라벨",
    description:
      "S, M, L, XL, FREE 등 사이즈를 명확하게 표시하는 기본 라벨입니다. 브랜드라벨과 함께 사용하거나 단독 제작할 수 있습니다.",
    shortDescription: "S, M, L, XL, FREE 등 사이즈를 명확하게 표시합니다.",
    imageUrl: `${import.meta.env.BASE_URL}images/book-samples/size-set.svg`,
    tags: ["사이즈표기", "기본라벨", "세트제작"],
    options: ["직조", "인쇄", "센터접기", "단독형"],
    mainUse: "목라벨 옆, 의류 안쪽 사이즈 표기",
    recommendedFor: "다양한 사이즈를 전개하는 브랜드",
    featureSummary: "브랜드라벨과 세트로 구성하기 좋습니다.",
  },
  {
    id: "hang-tag",
    slug: "hang-tag",
    categoryId: "hang-tag",
    categoryName: "행택",
    englishName: "Hang Tags",
    name: "행택",
    description:
      "브랜드명, 상품명, 가격, 바코드, QR코드 등을 담는 의류 태그입니다. 제품의 첫인상과 브랜드 이미지를 완성합니다.",
    shortDescription: "제품의 첫인상과 브랜드 이미지를 완성하는 의류 태그입니다.",
    imageUrl: `${import.meta.env.BASE_URL}images/book-samples/hangtag-cream.svg`,
    tags: ["브랜드태그", "가격택", "QR"],
    options: ["고급지", "금박", "형압", "타공", "끈/핀"],
    mainUse: "상품 정보, 가격, 바코드, 브랜드 스토리",
    recommendedFor: "패키징 완성도를 높이고 싶은 브랜드",
    featureSummary: "종이, 후가공, 끈 구성으로 브랜드 인상을 강화합니다.",
  },
  {
    id: "tapes",
    slug: "tapes",
    categoryId: "tapes",
    categoryName: "테이프",
    englishName: "Tapes",
    name: "테이프",
    description:
      "로고와 패턴을 반복적으로 표현할 수 있는 의류·패키지용 부자재입니다. 내부 마감, 포장, 허리밴드, 가방 등에 활용됩니다.",
    shortDescription: "로고와 패턴을 반복적으로 표현하는 의류·패키지용 부자재입니다.",
    tags: ["로고테이프", "패턴", "마감재"],
    options: ["면 테이프", "헤링본", "자카드", "인쇄 테이프"],
    mainUse: "내부 마감, 포장, 허리밴드, 가방",
    recommendedFor: "반복 로고와 마감 디테일이 필요한 브랜드",
    featureSummary: "제품과 포장에 일관된 브랜드 패턴을 적용할 수 있습니다.",
  },
  {
    id: "wappen-patches",
    slug: "wappen-patches",
    categoryId: "wappen-patches",
    categoryName: "와펜/패치",
    englishName: "Wappen / Patches",
    name: "와펜/패치",
    description:
      "의류, 모자, 가방에 입체적인 브랜드 포인트를 더하는 부자재입니다. 자수, 실리콘, 고무, 가죽 등 다양한 방식으로 제작할 수 있습니다.",
    shortDescription: "의류, 모자, 가방에 입체적인 브랜드 포인트를 더합니다.",
    tags: ["유니폼", "자수", "포인트"],
    options: ["자수 와펜", "실리콘 패치", "고무 패치", "열접착", "벨크로"],
    mainUse: "유니폼, 모자, 가방, 아우터 포인트",
    recommendedFor: "입체적인 브랜드 포인트가 필요한 브랜드",
    featureSummary: "자수와 패치 소재로 강한 시각적 포인트를 만들 수 있습니다.",
  },
];

export const productCategories = [
  { id: "all", name: "전체보기" },
  ...productCatalog.map((product) => ({
    id: product.categoryId,
    name: product.categoryName,
  })),
];

export function getCatalogProduct(slug: string) {
  return productCatalog.find((product) => product.slug === slug);
}
