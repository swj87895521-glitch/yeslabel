import { db } from "@workspace/db";
import {
  productCategoriesTable,
  productsTable,
  portfolioItemsTable,
  faqsTable,
} from "@workspace/db/schema";

async function seed() {
  console.log("Seeding database...");

  const categories = await db
    .insert(productCategoriesTable)
    .values([
      { name: "케어라벨", slug: "care-label", description: "세탁 방법 및 소재 안내 라벨", sortOrder: 1 },
      { name: "브랜드라벨", slug: "brand-label", description: "브랜드 로고 및 정보 라벨", sortOrder: 2 },
      { name: "사이즈라벨", slug: "size-label", description: "사이즈 표기 라벨", sortOrder: 3 },
      { name: "직조라벨", slug: "woven-label", description: "직조 방식으로 제작한 고급 라벨", sortOrder: 4 },
      { name: "인쇄라벨", slug: "printed-label", description: "다양한 인쇄 방식 라벨", sortOrder: 5 },
      { name: "행택", slug: "hangtag", description: "가격표 및 브랜드 행택", sortOrder: 6 },
      { name: "가죽라벨", slug: "leather-label", description: "천연/합성 가죽 라벨", sortOrder: 7 },
      { name: "실리콘·고무라벨", slug: "silicon-label", description: "실리콘 및 고무 소재 라벨", sortOrder: 8 },
      { name: "와펜·패치", slug: "wappen-patch", description: "자수 와펜 및 패치", sortOrder: 9 },
    ])
    .onConflictDoNothing()
    .returning();

  console.log(`Inserted ${categories.length} categories`);

  const catMap: Record<string, string> = {};
  for (const c of categories) {
    catMap[c.slug] = c.id;
  }

  const existingCats = await db.select().from(productCategoriesTable);
  for (const c of existingCats) {
    catMap[c.slug] = c.id;
  }

  const products = await db
    .insert(productsTable)
    .values([
      {
        categoryId: catMap["care-label"],
        name: "케어라벨 (세탁표시라벨)",
        slug: "care-label",
        shortDescription: "의류 세탁 방법, 소재 구성, 원산지를 표기하는 필수 라벨입니다.",
        description: "대한민국 섬유제품 표시기준에 따라 세탁 방법, 소재 조성, 제조국, 제조자 정보를 표기하는 필수 라벨입니다. 폴리에스테르, 면, 나이론 소재로 제작 가능하며 열전사·잉크젯·직조 방식 중 선택할 수 있습니다.",
        mainImageUrl: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=600&q=80",
        usePositions: ["목 안쪽", "옆선 안쪽", "허리밴드 안쪽"],
        materialOptions: ["폴리에스테르 새틴", "면 테이프", "나이론 태피타", "열전사 케어라벨"],
        productionOptions: ["열전사 인쇄", "잉크젯 인쇄", "직조 방식"],
        minQuantityText: "최소 100장",
        isFeatured: true,
        isActive: true,
        sortOrder: 1,
      },
      {
        categoryId: catMap["woven-label"],
        name: "직조라벨 (우븐라벨)",
        slug: "woven-label",
        shortDescription: "실로 직접 짜서 만드는 고급스러운 느낌의 브랜드 라벨입니다.",
        description: "자카드 직기를 이용해 로고, 텍스트, 패턴을 직접 직조하여 만드는 라벨입니다. 내구성이 뛰어나고 고급스러운 질감으로 프리미엄 의류 브랜드에서 주로 사용됩니다. 색상 수 제한 없이 다양한 디자인 표현이 가능합니다.",
        mainImageUrl: "https://images.unsplash.com/photo-1489987707025-afc232f7ea0f?w=600&q=80",
        usePositions: ["목 안쪽", "가슴 포켓", "소매", "허리밴드"],
        materialOptions: ["폴리에스테르 실", "면 실", "레이온 실", "메탈릭 실"],
        productionOptions: ["자카드 직조", "커트 앤 폴드", "커트 앤 실", "센터폴드"],
        minQuantityText: "최소 200장",
        isFeatured: true,
        isActive: true,
        sortOrder: 2,
      },
      {
        categoryId: catMap["brand-label"],
        name: "브랜드라벨",
        slug: "brand-label",
        shortDescription: "브랜드 로고와 정체성을 담은 핵심 라벨입니다.",
        description: "브랜드의 첫 인상을 결정하는 메인 라벨입니다. 원단 소재, 인쇄 방식, 마감 처리 등 다양한 옵션으로 브랜드 아이덴티티를 완벽하게 표현할 수 있습니다.",
        mainImageUrl: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=600&q=80",
        usePositions: ["목 안쪽", "가슴 포켓 위", "소매"],
        materialOptions: ["폴리에스테르 새틴", "면 트윌", "가죽", "인조가죽"],
        productionOptions: ["직조", "열전사", "실크스크린", "디지털 프린트"],
        minQuantityText: "최소 100장",
        isFeatured: true,
        isActive: true,
        sortOrder: 3,
      },
      {
        categoryId: catMap["hangtag"],
        name: "행택 (가격표·태그)",
        slug: "hangtag",
        shortDescription: "제품에 매달아 브랜드와 가격 정보를 전달하는 행택입니다.",
        description: "두꺼운 아트지, 크라프트지, 특수지 등 다양한 용지와 특수 코팅 옵션으로 브랜드 분위기에 맞는 행택을 제작합니다. 금박·은박 가공, 엠보싱, 홀 펀치 등 후가공도 가능합니다.",
        mainImageUrl: "https://images.unsplash.com/photo-1567401893414-76b7b1e5a7a5?w=600&q=80",
        usePositions: ["제품 고리", "지퍼 고리", "버튼"],
        materialOptions: ["아트지", "크라프트지", "메탈릭지", "투명 PVC"],
        productionOptions: ["오프셋 인쇄", "디지털 인쇄", "금박/은박", "엠보싱"],
        minQuantityText: "최소 100장",
        isFeatured: true,
        isActive: true,
        sortOrder: 4,
      },
      {
        categoryId: catMap["leather-label"],
        name: "가죽라벨",
        slug: "leather-label",
        shortDescription: "천연가죽 또는 합성가죽으로 제작하는 프리미엄 라벨입니다.",
        description: "소가죽, 양가죽, PU 합성가죽 등 다양한 소재로 제작 가능한 고급 라벨입니다. 레이저 각인, 엠보싱, 디보싱, 포일 스탬핑 등의 방법으로 브랜드 로고를 표현합니다.",
        mainImageUrl: "https://images.unsplash.com/photo-1548036328-c9fa89d128fa?w=600&q=80",
        usePositions: ["청바지 허리밴드 뒷면", "가방 외부", "재킷 소매", "벨트"],
        materialOptions: ["소가죽", "양가죽", "PU 합성가죽", "마이크로파이버"],
        productionOptions: ["레이저 각인", "디보싱", "엠보싱", "포일 스탬핑"],
        minQuantityText: "최소 50장",
        isFeatured: false,
        isActive: true,
        sortOrder: 5,
      },
      {
        categoryId: catMap["silicon-label"],
        name: "실리콘·고무라벨",
        slug: "silicon-rubber-label",
        shortDescription: "방수·내구성이 뛰어난 실리콘 및 고무 소재 라벨입니다.",
        description: "스포츠웨어, 아웃도어 의류에 적합한 실리콘 및 고무 소재 라벨입니다. 방수 기능이 있으며 세탁에 강하고 유연성이 뛰어납니다. 입체적인 3D 효과 표현이 가능합니다.",
        mainImageUrl: "https://images.unsplash.com/photo-1556906781-9a412961a28c?w=600&q=80",
        usePositions: ["소매", "가슴", "등", "모자"],
        materialOptions: ["고급 실리콘", "PVC 고무", "TPU"],
        productionOptions: ["몰드 제작", "3D 입체형", "패치형", "전사형"],
        minQuantityText: "최소 100장",
        isFeatured: false,
        isActive: true,
        sortOrder: 6,
      },
      {
        categoryId: catMap["wappen-patch"],
        name: "와펜·패치 (자수)",
        slug: "wappen-patch",
        shortDescription: "자수로 제작하는 고급스러운 와펜 및 패치입니다.",
        description: "다양한 형태와 크기로 제작 가능한 자수 와펜 및 패치입니다. 열접착식, 봉제식, 아이렛 방식 중 선택 가능하며 복잡한 디자인도 정교하게 표현할 수 있습니다.",
        mainImageUrl: "https://images.unsplash.com/photo-1591047139829-d91aecb6caea?w=600&q=80",
        usePositions: ["가슴 포켓", "소매", "등 중앙", "모자"],
        materialOptions: ["폴리에스테르 자수실", "울 자수실", "메탈릭 실"],
        productionOptions: ["열접착 와펜", "봉제 와펜", "아이렛 와펜", "체인스티치"],
        minQuantityText: "최소 50개",
        isFeatured: true,
        isActive: true,
        sortOrder: 7,
      },
      {
        categoryId: catMap["printed-label"],
        name: "인쇄라벨",
        slug: "printed-label",
        shortDescription: "다양한 인쇄 방식으로 선명하게 제작하는 라벨입니다.",
        description: "디지털 프린팅, 실크스크린, 오프셋 등 다양한 인쇄 방법으로 제작됩니다. 복잡한 그라데이션이나 사진 이미지도 선명하게 표현 가능하며 소량 주문도 가능합니다.",
        mainImageUrl: "https://images.unsplash.com/photo-1503342217505-b0a15ec3261c?w=600&q=80",
        usePositions: ["목 안쪽", "옆선", "허리밴드"],
        materialOptions: ["폴리에스테르 새틴", "나이론 태피타", "면 트윌"],
        productionOptions: ["디지털 인쇄", "실크스크린", "그라비아 인쇄"],
        minQuantityText: "최소 100장",
        isFeatured: false,
        isActive: true,
        sortOrder: 8,
      },
    ])
    .onConflictDoNothing()
    .returning();

  console.log(`Inserted ${products.length} products`);

  const portfolio = await db
    .insert(portfolioItemsTable)
    .values([
      {
        title: "프리미엄 데님 브랜드 직조라벨",
        labelType: "직조라벨",
        productType: "청바지",
        productionMethod: "자카드 직조",
        usePosition: "허리밴드 뒷면",
        imageUrl: "https://images.unsplash.com/photo-1582552938357-32b906df40cb?w=600&q=80",
        description: "국내 프리미엄 데님 브랜드의 허리밴드 직조라벨 제작 사례입니다. 100% 면 소재에 브랜드 로고를 정교하게 직조했습니다.",
        detailDescription: "색상 6가지, 직조 밀도 120T로 제작된 고급 직조라벨입니다. 허리밴드에 자연스럽게 봉제되도록 두께와 마감을 최적화했습니다.",
        tags: ["직조라벨", "데님", "청바지", "프리미엄"],
        isFeatured: true,
        isActive: true,
        sortOrder: 1,
      },
      {
        title: "스트리트웨어 실리콘 패치",
        labelType: "실리콘·고무라벨",
        productType: "후드티",
        productionMethod: "실리콘 몰딩",
        usePosition: "가슴 좌측",
        imageUrl: "https://images.unsplash.com/photo-1556906781-9a412961a28c?w=600&q=80",
        description: "국내 스트리트웨어 브랜드의 3D 실리콘 로고 패치 제작 사례입니다.",
        detailDescription: "PVC 재질 대신 친환경 실리콘 소재를 사용했으며, 열접착 방식으로 적용됩니다.",
        tags: ["실리콘", "스트리트웨어", "후드티", "3D패치"],
        isFeatured: true,
        isActive: true,
        sortOrder: 2,
      },
      {
        title: "아웃도어 브랜드 케어라벨 패키지",
        labelType: "케어라벨",
        productType: "아웃도어 재킷",
        productionMethod: "열전사 인쇄",
        usePosition: "옆선 안쪽",
        imageUrl: "https://images.unsplash.com/photo-1541963463532-d68292c34b19?w=600&q=80",
        description: "국내 아웃도어 브랜드의 케어라벨 패키지 제작 사례입니다. 세탁 심볼과 소재 정보를 깔끔하게 표현했습니다.",
        tags: ["케어라벨", "아웃도어", "열전사"],
        isFeatured: false,
        isActive: true,
        sortOrder: 3,
      },
      {
        title: "패션 브랜드 가죽 패치 라벨",
        labelType: "가죽라벨",
        productType: "가방",
        productionMethod: "레이저 각인",
        usePosition: "외부 하단",
        imageUrl: "https://images.unsplash.com/photo-1548036328-c9fa89d128fa?w=600&q=80",
        description: "프리미엄 패션 브랜드의 PU 가죽 라벨 제작 사례입니다. 레이저 각인으로 정밀한 로고를 표현했습니다.",
        tags: ["가죽라벨", "가방", "레이저각인", "프리미엄"],
        isFeatured: true,
        isActive: true,
        sortOrder: 4,
      },
      {
        title: "유니폼 브랜드 자수 와펜",
        labelType: "와펜·패치",
        productType: "유니폼",
        productionMethod: "자수 와펜",
        usePosition: "소매 좌측",
        imageUrl: "https://images.unsplash.com/photo-1591047139829-d91aecb6caea?w=600&q=80",
        description: "기업 유니폼용 자수 와펜 제작 사례입니다. 회사 CI를 충실히 재현했습니다.",
        tags: ["와펜", "자수", "유니폼", "기업"],
        isFeatured: false,
        isActive: true,
        sortOrder: 5,
      },
      {
        title: "디자이너 브랜드 우든 행택",
        labelType: "행택",
        productType: "여성 의류",
        productionMethod: "오프셋 인쇄 + 금박",
        usePosition: "제품 고리",
        imageUrl: "https://images.unsplash.com/photo-1567401893414-76b7b1e5a7a5?w=600&q=80",
        description: "신진 디자이너 브랜드의 프리미엄 행택 제작 사례입니다. 크라프트지에 금박 가공을 더해 고급스러운 느낌을 살렸습니다.",
        tags: ["행택", "금박", "여성의류", "디자이너"],
        isFeatured: true,
        isActive: true,
        sortOrder: 6,
      },
    ])
    .onConflictDoNothing()
    .returning();

  console.log(`Inserted ${portfolio.length} portfolio items`);

  const faqs = await db
    .insert(faqsTable)
    .values([
      {
        category: "주문·제작",
        question: "최소 주문 수량이 얼마인가요?",
        answer: "라벨 종류에 따라 다르며, 일반적으로 케어라벨·브랜드라벨은 100장, 직조라벨은 200장, 가죽라벨·와펜은 50개부터 주문 가능합니다. 소량 주문 시 상담을 통해 협의해 드립니다.",
        sortOrder: 1,
        isActive: true,
      },
      {
        category: "주문·제작",
        question: "제작 기간은 얼마나 걸리나요?",
        answer: "일반 케어라벨은 약 5~7 영업일, 직조라벨은 7~10 영업일, 가죽라벨은 10~14 영업일이 소요됩니다. 샘플 제작 후 양산 진행 시 기간이 추가됩니다. 긴급 제작 문의 시 별도 협의 드립니다.",
        sortOrder: 2,
        isActive: true,
      },
      {
        category: "주문·제작",
        question: "샘플 제작이 가능한가요?",
        answer: "네, 양산 전 샘플 제작이 가능합니다. 샘플 비용은 라벨 종류와 수량에 따라 다르며, 양산 주문 시 샘플 비용은 전액 차감해 드립니다.",
        sortOrder: 3,
        isActive: true,
      },
      {
        category: "디자인·파일",
        question: "어떤 형식의 파일을 제출해야 하나요?",
        answer: "AI(Adobe Illustrator), PDF 벡터 파일을 권장합니다. 이미지 파일의 경우 300dpi 이상의 고해상도 PNG 또는 TIFF 파일을 제출해 주시면 됩니다. 디자인 파일이 없으실 경우 디자인 작업 의뢰도 가능합니다.",
        sortOrder: 4,
        isActive: true,
      },
      {
        category: "디자인·파일",
        question: "디자인이 없어도 주문이 가능한가요?",
        answer: "네, 가능합니다. 브랜드 로고와 원하시는 내용을 알려주시면 기본 디자인 작업을 도와드립니다. 별도 디자인비가 발생할 수 있으며, 견적 문의 시 함께 상담해 드립니다.",
        sortOrder: 5,
        isActive: true,
      },
      {
        category: "결제·배송",
        question: "결제 방법은 어떻게 되나요?",
        answer: "계좌이체, 세금계산서 발행 후 결제 등 다양한 방법이 가능합니다. 신규 거래처의 경우 선결제를 원칙으로 하며, 정기 거래처는 후불 결제가 가능합니다.",
        sortOrder: 6,
        isActive: true,
      },
      {
        category: "결제·배송",
        question: "배송은 어떻게 진행되나요?",
        answer: "전국 택배 배송이 가능하며, 대량 주문의 경우 화물 배송도 가능합니다. 서울·경기 지역은 퀵 배송도 가능합니다. 배송비는 주문 금액에 따라 다르며, 일정 금액 이상 주문 시 무료 배송됩니다.",
        sortOrder: 7,
        isActive: true,
      },
      {
        category: "기타",
        question: "B2B 전용 거래처 등록이 가능한가요?",
        answer: "네, 정기적으로 거래를 원하시는 업체는 거래처 등록 후 할인가로 구매하실 수 있습니다. 월간 주문량에 따라 등급별 할인 혜택이 적용됩니다. 거래처 등록 문의는 전화 또는 이메일로 연락 주세요.",
        sortOrder: 8,
        isActive: true,
      },
    ])
    .onConflictDoNothing()
    .returning();

  console.log(`Inserted ${faqs.length} FAQs`);
  console.log("Seeding complete!");
  process.exit(0);
}

seed().catch((err) => {
  console.error("Seed failed:", err);
  process.exit(1);
});
