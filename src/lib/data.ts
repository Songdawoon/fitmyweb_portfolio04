/**
 * 밀리프 키친 콘텐츠 데이터
 * 기획안(PORT-004)의 카피를 원문으로 사용합니다.
 * 영양/가격 수치는 포트폴리오용 "예시" 데이터이며 실제 운영 정보가 아닙니다.
 */

export const nav = [
  { label: "식사 플랜", href: "#plans" },
  { label: "이번 주 메뉴", href: "#menu" },
  { label: "정기배송", href: "#subscription" },
  { label: "밀리프의 기준", href: "#standards" },
  { label: "오피스 주문", href: "#office" },
  { label: "브랜드", href: "#brand" },
];

export type Plan = {
  id: string;
  no: string;
  name: string;
  english: string;
  desc: string;
  goal: string;
  kcal: string;
  protein: string;
  img: string;
  tags: string[];
};

export const plans: Plan[] = [
  {
    id: "daily",
    no: "01",
    name: "데일리 밸런스",
    english: "Daily Balance",
    desc: "채소, 단백질과 탄수화물을 균형 있게 구성한 든든한 일상 식사입니다.",
    goal: "균형식",
    kcal: "480–560",
    protein: "28–34g",
    img: "/img/plan-daily.jpg",
    tags: ["곡물 · 단백질 · 채소", "든든한 한 끼"],
  },
  {
    id: "light",
    no: "02",
    name: "라이트 컨트롤",
    english: "Light Control",
    desc: "열량과 식사량을 관리하면서도 포만감을 유지할 수 있도록 구성합니다.",
    goal: "식단 관리",
    kcal: "320–410",
    protein: "22–28g",
    img: "/img/plan-light.jpg",
    tags: ["저열량", "포만감 유지"],
  },
  {
    id: "protein",
    no: "03",
    name: "프로틴 플러스",
    english: "Protein Plus",
    desc: "운동과 활동량이 많은 고객을 위해 단백질 식재료와 영양 구성을 강화합니다.",
    goal: "단백질 강화",
    kcal: "540–640",
    protein: "38–46g",
    img: "/img/plan-protein.jpg",
    tags: ["고단백", "활동량 많은 분"],
  },
  {
    id: "brunch",
    no: "04",
    name: "브런치 루틴",
    english: "Brunch Routine",
    desc: "샐러드, 샌드위치와 음료를 조합해 아침이나 가벼운 점심으로 즐깁니다.",
    goal: "가벼운 식사",
    kcal: "380–480",
    protein: "18–24g",
    img: "/img/plan-brunch.jpg",
    tags: ["아침 · 가벼운 점심", "샌드위치 조합"],
  },
  {
    id: "office",
    no: "05",
    name: "오피스 런치",
    english: "Office Lunch",
    desc: "회사, 스튜디오와 교육기관을 위한 인원별 정기배송·단체식 플랜입니다.",
    goal: "오피스 식사",
    kcal: "인원별 구성",
    protein: "구성 선택",
    img: "/img/plan-office.jpg",
    tags: ["단체 · 정기", "인원별 견적"],
  },
];

export type MenuItem = {
  id: string;
  name: string;
  category: string;
  ingredients: string;
  weight: string;
  kcal: number;
  protein: number;
  allergens: string[];
  storage: string;
  price: number; // 예시 가격 (원)
  goals: string[];
  spicy: number; // 0-2
  vegan: boolean;
  img: string;
};

export const categories = [
  "전체",
  "샐러드",
  "샌드위치·랩",
  "밸런스 도시락",
  "수프·사이드",
  "음료·간식",
];

export const menu: MenuItem[] = [
  {
    id: "m1",
    name: "그레인 가든 볼",
    category: "샐러드",
    ingredients: "믹스 그린, 구운 병아리콩, 퀴노아, 로스트 단호박, 아보카도",
    weight: "420g",
    kcal: 510,
    protein: 24,
    allergens: [],
    storage: "냉장 · 제조일 포함 3일",
    price: 10900,
    goals: ["균형식", "단백질 강화"],
    spicy: 0,
    vegan: true,
    img: "/img/cat-salad.jpg",
  },
  {
    id: "m2",
    name: "그릴드 치킨 시저",
    category: "샐러드",
    ingredients: "로메인, 그릴 닭가슴살, 통밀 크루통, 파르메산, 시저 드레싱",
    weight: "390g",
    kcal: 440,
    protein: 35,
    allergens: ["난류", "우유", "밀"],
    storage: "냉장 · 제조일 포함 3일",
    price: 11500,
    goals: ["단백질 강화", "식단 관리"],
    spicy: 0,
    vegan: false,
    img: "/img/menu-caesar.jpg",
  },
  {
    id: "m3",
    name: "할라피뇨 로스트 랩",
    category: "샌드위치·랩",
    ingredients: "통밀 또띠아, 로스트 채소, 할라피뇨, 후무스, 잎채소",
    weight: "310g",
    kcal: 470,
    protein: 18,
    allergens: ["밀", "대두"],
    storage: "냉장 · 제조일 포함 2일",
    price: 8900,
    goals: ["가벼운 식사"],
    spicy: 2,
    vegan: true,
    img: "/img/cat-sandwich.jpg",
  },
  {
    id: "m4",
    name: "에그 & 아보 샌드위치",
    category: "샌드위치·랩",
    ingredients: "통밀 캉파뉴, 에그 스프레드, 아보카도, 루꼴라",
    weight: "280g",
    kcal: 420,
    protein: 20,
    allergens: ["난류", "밀", "우유"],
    storage: "냉장 · 제조일 포함 2일",
    price: 9200,
    goals: ["가벼운 식사", "균형식"],
    spicy: 0,
    vegan: false,
    img: "/img/menu-eggavo.jpg",
  },
  {
    id: "m5",
    name: "밸런스 프로틴 도시락",
    category: "밸런스 도시락",
    ingredients: "현미밥, 그릴 닭가슴살, 데친 브로콜리, 구운 채소",
    weight: "480g",
    kcal: 560,
    protein: 42,
    allergens: ["대두"],
    storage: "냉장 · 제조일 포함 3일",
    price: 12900,
    goals: ["단백질 강화", "균형식"],
    spicy: 0,
    vegan: false,
    img: "/img/cat-lunchbox.jpg",
  },
  {
    id: "m6",
    name: "두부 채소 도시락",
    category: "밸런스 도시락",
    ingredients: "현미밥, 구운 두부, 시금치나물, 로스트 채소",
    weight: "450g",
    kcal: 480,
    protein: 26,
    allergens: ["대두"],
    storage: "냉장 · 제조일 포함 3일",
    price: 11900,
    goals: ["균형식", "식단 관리"],
    spicy: 1,
    vegan: true,
    img: "/img/menu-tofu.jpg",
  },
  {
    id: "m7",
    name: "로스트 펌킨 수프",
    category: "수프·사이드",
    ingredients: "단호박, 양파, 코코넛밀크, 견과 토핑",
    weight: "300ml",
    kcal: 210,
    protein: 6,
    allergens: ["견과류"],
    storage: "냉장 · 제조일 포함 4일",
    price: 6500,
    goals: ["가벼운 식사"],
    spicy: 0,
    vegan: true,
    img: "/img/cat-soup.jpg",
  },
  {
    id: "m8",
    name: "그린 콜드프레스 주스",
    category: "음료·간식",
    ingredients: "케일, 사과, 셀러리, 레몬",
    weight: "350ml",
    kcal: 130,
    protein: 3,
    allergens: [],
    storage: "냉장 · 제조일 포함 3일",
    price: 5900,
    goals: ["가벼운 식사"],
    spicy: 0,
    vegan: true,
    img: "/img/cat-drink.jpg",
  },
];

export const subscriptionSteps = [
  {
    step: "STEP 01",
    title: "식사 목표 선택",
    desc: "균형식, 식단 관리, 단백질 강화와 오피스 식사 중 목적을 선택합니다.",
  },
  {
    step: "STEP 02",
    title: "주당 횟수 선택",
    desc: "주 2회 · 주 3회 · 주 5회 등 생활패턴에 맞게 선택합니다.",
  },
  {
    step: "STEP 03",
    title: "메뉴 구성",
    desc: "추천 메뉴를 그대로 받거나 직접 메뉴를 선택합니다.",
  },
  {
    step: "STEP 04",
    title: "배송일 확인",
    desc: "지역별 주문 마감, 배송 가능 요일과 도착 예정일을 확인합니다.",
  },
  {
    step: "STEP 05",
    title: "구독 관리",
    desc: "다음 회차 메뉴 변경, 배송 건너뛰기, 주소 변경과 일시정지를 마이페이지에서 처리합니다.",
  },
  {
    step: "STEP 06",
    title: "알림",
    desc: "주문 마감 전, 배송 시작과 다음 식단 선택 시점을 메시지로 안내합니다.",
  },
];

export const standards = [
  {
    no: "01",
    title: "포만감 있는 구성",
    desc: "채소만 많은 식사가 아니라 한 끼로 충분한 중량과 단백질, 식감을 고려합니다.",
  },
  {
    no: "02",
    title: "신선도 관리",
    desc: "입고, 전처리, 조리, 포장과 출고 시간을 관리하고 보관·섭취기한을 명확하게 표시합니다.",
  },
  {
    no: "03",
    title: "영양정보 공개",
    desc: "열량, 단백질, 탄수화물, 지방, 나트륨과 주요 알레르기 정보를 메뉴별로 제공합니다.",
  },
  {
    no: "04",
    title: "실제 재료 중심",
    desc: "과도한 소스에 의존하기보다 다양한 채소, 곡물과 단백질 식재료의 조합을 강조합니다.",
  },
  {
    no: "05",
    title: "지속 가능한 선택",
    desc: "다회용 또는 재활용 가능한 포장, 포장재 회수와 식품 폐기 감소 등 실제 운영 가능한 범위를 안내합니다.",
  },
];

export const painPoints = [
  "가벼운 샐러드는 금방 배가 고픕니다.",
  "매일 비슷한 메뉴를 먹으면 쉽게 질립니다.",
  "주문일과 배송일이 복잡하면 구독을 계속하기 어렵습니다.",
  "칼로리만 낮고 단백질과 영양 균형은 부족할 수 있습니다.",
  "회사 점심과 회의 식사를 매번 따로 준비하기 어렵습니다.",
];

export const faqs = [
  {
    q: "샐러드 한 개로 식사가 충분한가요?",
    a: "메뉴마다 중량과 단백질 구성이 다르므로 식사 목적에 맞는 플랜을 선택할 수 있게 안내합니다. 실제 메뉴 정보에는 중량과 영양정보를 표시합니다.",
  },
  {
    q: "매주 메뉴를 직접 선택할 수 있나요?",
    a: "추천 구성과 직접 선택 방식 중 운영 가능한 방식을 명확하게 안내하고, 마감 전까지 변경할 수 있게 구성합니다.",
  },
  {
    q: "배송을 한 주 건너뛸 수 있나요?",
    a: "마이페이지에서 다음 결제·주문 마감 전 배송 건너뛰기나 일시정지가 가능하도록 설계합니다.",
  },
  {
    q: "알레르기 재료를 제외할 수 있나요?",
    a: "메뉴별 알레르기 정보를 명확히 표시하되, 동일 조리시설의 교차접촉 가능성과 개별 변경 가능 여부를 실제 운영 기준으로 안내합니다.",
  },
  {
    q: "배송받은 음식은 언제까지 먹어야 하나요?",
    a: "제품 라벨과 상세페이지에 제조일, 소비기한 또는 권장 섭취일과 보관방법을 표시합니다.",
  },
  {
    q: "회사 단체주문도 가능한가요?",
    a: "인원, 예산, 희망 날짜와 배송지역을 입력하면 적합한 메뉴와 견적을 제안합니다.",
  },
];

export const positioning = [
  "단순 샐러드 판매몰이 아닌 개인별 식사 루틴을 관리하는 정기배송 브랜드",
  "포만감, 영양정보와 메뉴 다양성을 함께 강조하는 든든한 건강식",
  "식사 목표, 주당 횟수와 배송일을 기준으로 플랜을 찾는 사용자 중심 구조",
  "메뉴별 중량, 열량, 단백질, 알레르기와 보관정보를 투명하게 제공",
  "구독 건너뛰기, 일정 변경과 메뉴 선택이 쉬운 마이페이지 중심 서비스",
  "개인 정기배송과 오피스·단체 주문을 함께 운영하는 B2C·B2B 전환 구조",
  "실제 구매 후기와 식단 콘텐츠를 통해 장기 구독 신뢰를 축적",
];

export const officeTargets = [
  "기업 정기점심",
  "회의·세미나",
  "촬영현장",
  "학원·교육",
  "행사·워크숍",
  "병원·센터",
];

export const officeOrderTypes = [
  "개별 포장 샐러드",
  "샌드위치 세트",
  "밸런스 도시락",
  "음료·간식",
  "대량 정기배송",
];

export const deliveryInfo = [
  {
    title: "배송지역 조회",
    desc: "주소 또는 우편번호를 입력하면 새벽배송, 일반배송과 배송 불가 지역을 확인합니다.",
  },
  {
    title: "주문 마감",
    desc: "배송일별 주문 마감시간과 공휴일·휴무 일정을 캘린더로 안내합니다.",
  },
  {
    title: "포장 방식",
    desc: "냉장 상태 유지 방식, 아이스팩과 포장재 처리방법을 설명합니다.",
  },
  {
    title: "수령 후 보관",
    desc: "제품별 냉장보관, 권장 섭취일과 소스·토핑 보관방법을 안내합니다.",
  },
  {
    title: "배송 이슈",
    desc: "지연, 파손, 오배송과 부재 시 처리절차를 FAQ와 1:1 문의에서 확인할 수 있게 합니다.",
  },
];

export const contentStories = [
  {
    tag: "이번 주 메뉴 스토리",
    title: "제철 뿌리채소로 완성한 가을 그레인 볼",
    desc: "제철 식재료, 메뉴 개발 의도와 맛의 특징을 소개합니다.",
  },
  {
    tag: "밀리프 가이드",
    title: "샐러드를 든든하게 먹는 다섯 가지 방법",
    desc: "냉장식품 보관, 직장인 점심 루틴과 식단 구성 팁을 제공합니다.",
  },
  {
    tag: "밀리프 가이드",
    title: "냉장 배송 식품, 오래 신선하게 보관하기",
    desc: "수령 후 보관과 권장 섭취 순서를 정리했습니다.",
  },
];

/** 식사 목표 진단 옵션 */
export const diagnosisQuestions = [
  {
    id: "goal",
    label: "식사 목적",
    options: [
      { value: "균형식", label: "균형 잡힌 일상 식사" },
      { value: "식단 관리", label: "열량·식사량 관리" },
      { value: "단백질 강화", label: "단백질 강화" },
      { value: "가벼운 식사", label: "가벼운 아침·점심" },
    ],
  },
  {
    id: "activity",
    label: "활동량",
    options: [
      { value: "낮음", label: "주로 앉아서 생활" },
      { value: "보통", label: "가벼운 운동 병행" },
      { value: "높음", label: "규칙적인 운동·활동" },
    ],
  },
  {
    id: "portion",
    label: "한 끼 선호량",
    options: [
      { value: "가볍게", label: "가볍게" },
      { value: "적당히", label: "적당히" },
      { value: "든든하게", label: "든든하게" },
    ],
  },
  {
    id: "frequency",
    label: "주당 필요 횟수",
    options: [
      { value: "2", label: "주 2회" },
      { value: "3", label: "주 3회" },
      { value: "5", label: "주 5회" },
    ],
  },
] as const;

export const inquiryCategories = [
  "개인 주문",
  "정기배송 변경",
  "배송",
  "메뉴·알레르기",
  "오피스 주문",
  "제휴·입점",
  "기타",
];
