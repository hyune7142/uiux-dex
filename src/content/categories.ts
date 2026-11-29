import type { Category } from "./schema";

// 분류 체계 (docs/02-prd.md). 순서가 곧 목록 화면의 순서다.
export const categories: Category[] = [
  {
    slug: "components",
    nameKo: "컴포넌트",
    nameEn: "Components",
    subcategories: [
      { slug: "input", nameKo: "입력", nameEn: "Input" },
      { slug: "action", nameKo: "버튼·실행", nameEn: "Action" },
      { slug: "navigation", nameKo: "탐색", nameEn: "Navigation" },
      { slug: "feedback", nameKo: "피드백", nameEn: "Feedback" },
      { slug: "overlay", nameKo: "겹침 창", nameEn: "Overlay" },
      // 여러 콘텐츠를 보여 주는 위젯(캐러셀 등)
      { slug: "content", nameKo: "콘텐츠", nameEn: "Content" },
      // 데이터를 그리는 차트의 모양(막대·선·원·산점도 등). 카본 Chart types·클라우드스케이프 Charts처럼 컴포넌트 아래에 둔다(T-18)
      { slug: "data-viz", nameKo: "차트 종류", nameEn: "Chart types" },
      // 차트 안의 부품과 읽히게 하는 장치(축·격자선·범례·툴팁·기준선·대체 설명 등). 카본 Chart design 갈래(T-18)
      { slug: "chart-parts", nameKo: "차트 구성", nameEn: "Chart parts" },
      // 특정 위젯이 아니라 여러 컴포넌트에 공통으로 붙는 상호작용 상태(호버·눌림·비활성·읽기 전용·선택됨·로딩 등)
      { slug: "states", nameKo: "상태", nameEn: "States" },
    ],
  },
  {
    slug: "layout-patterns",
    nameKo: "레이아웃·패턴",
    nameEn: "Layout & Patterns",
    subcategories: [
      { slug: "section", nameKo: "페이지 구역", nameEn: "Section" },
      { slug: "arrangement", nameKo: "배치", nameEn: "Arrangement" },
      { slug: "flow", nameKo: "흐름", nameEn: "Flow" },
      // 구역·배치가 아니라 화면 한 장 전체가 맡는 역할(빈 상태·온보딩·스플래시·대시보드)
      { slug: "screen-type", nameKo: "화면 유형", nameEn: "Screen types" },
      // 보이는 구역·배치가 아니라 화면 틀의 규칙·단위(안전 영역·컨테이너·가로세로 비율·RTL·폴드·스택·가상 목록)
      { slug: "layout-foundation", nameKo: "레이아웃 기초", nameEn: "Layout foundations" },
    ],
  },
  {
    slug: "motion",
    nameKo: "모션",
    nameEn: "Motion",
    subcategories: [
      { slug: "enter-exit", nameKo: "등장·퇴장", nameEn: "Enter / Exit" },
      { slug: "easing", nameKo: "이징", nameEn: "Easing" },
      // 요소가 아니라 글자·숫자 자체가 움직이는 효과(마키·카운트 업·타이핑)
      { slug: "text-effect", nameKo: "텍스트 효과", nameEn: "Text effects" },
      // 화면·내용이 다른 것으로 바뀔 때 둘을 잇는 움직임(크로스페이드·공유 요소 전환)
      { slug: "transition", nameKo: "화면 전환", nameEn: "Transitions" },
      // 시간이 아니라 스크롤 위치에 묶인 움직임(패럴랙스·스크롤 연동)
      { slug: "scroll", nameKo: "스크롤 효과", nameEn: "Scroll effects" },
      // 효과의 모양이 아니라 시간·짜임·스타일을 정하는 개념(지속 시간·키프레임·안무 등)
      { slug: "principles", nameKo: "모션 원칙·시간", nameEn: "Motion principles & timing" },
      // 화면에 있는 요소가 상태를 알리거나 주의를 끄는 반복·반응 움직임(펄스·스핀·마이크로인터랙션)
      { slug: "feedback-motion", nameKo: "피드백 움직임", nameEn: "Feedback motion" },
      // 효과의 모양이 아니라 만드는 방법·형식(FLIP 레이아웃 애니메이션·로티 등)
      { slug: "technique", nameKo: "모션 기법", nameEn: "Motion techniques" },
    ],
  },
  {
    slug: "ux-principles",
    nameKo: "UX 원리",
    nameEn: "UX Principles",
    subcategories: [
      // 판단·선택이 한쪽으로 치우치는 현상(앵커링·손실 회피·디폴트·희소성·사회적 증거·후광·설득 원리 등)
      { slug: "cognitive-bias", nameKo: "인지 편향", nameEn: "Cognitive bias" },
      // 설계에 바로 옮겨 쓰는 경험칙(힉·피츠·밀러·도허티·제이콥·테슬러·오컴·파레토·포스텔)
      { slug: "ux-law", nameKo: "UX 법칙", nameEn: "UX laws" },
      // 경험을 어떻게 기억하고 지각하느냐(피크엔드·폰 레스토프·자이가르닉·심미적 사용성)
      { slug: "memory-perception", nameKo: "기억·지각", nameEn: "Memory & perception" },
      // 낱낱이 아니라 묶음·전체로 보는 지각 원리(근접성·유사성·공통 영역·연결성 등)
      { slug: "gestalt", nameKo: "게슈탈트 원리", nameEn: "Gestalt principles" },
      // 무엇에 주의를 쏟고 무엇을 놓치느냐, 머리에 얼마나 짐을 지우느냐(인지 부하·작업 기억·변화 맹시·시각적 위계 등)
      { slug: "attention", nameKo: "주의·인지", nameEn: "Attention & cognition" },
      // 무엇을 할 수 있는지 알아보고 실수 없이 다루게 하는 원리(닐슨의 휴리스틱·어포던스·시그니파이어·발견 가능성·실수와 착오)
      { slug: "interaction", nameKo: "상호작용 원리", nameEn: "Interaction principles" },
      // 누구나 지각·조작·이해할 수 있게 하는 원리(POUR·터치 영역·명도 대비·색에만 의존하지 않기·초점 표시)
      { slug: "accessibility", nameKo: "접근성 원리", nameEn: "Accessibility principles" },
      // 사용자를 속이거나 몰아 회사에 이로운 선택을 하게 만드는 설계 — 피해야 할 것(해지 방해·사전 선택·숨은 비용·거절 망신 주기 등)
      { slug: "deceptive-pattern", nameKo: "다크 패턴", nameEn: "Deceptive patterns" },
    ],
  },
  {
    slug: "style",
    nameKo: "스타일·비주얼",
    nameEn: "Visual Style",
    subcategories: [
      // 화면 전체의 생김새를 부르는 이름(글래스모피즘·플랫 등)
      { slug: "visual-style", nameKo: "시각 스타일", nameEn: "Visual styles" },
      { slug: "color", nameKo: "색", nameEn: "Color" },
      { slug: "typography", nameKo: "타이포그래피", nameEn: "Typography" },
      { slug: "spacing", nameKo: "간격·구성", nameEn: "Spacing & composition" },
      // 그림자·높이·재질·모서리·테두리·효과로 면의 깊이와 모양을 나타내는 방법
      { slug: "depth-shape", nameKo: "깊이·모양", nameEn: "Depth & shape" },
      { slug: "iconography", nameKo: "아이콘·이미지", nameEn: "Icons & imagery" },
      { slug: "tokens-theme", nameKo: "토큰·테마", nameEn: "Tokens & theming" },
    ],
  },
];
