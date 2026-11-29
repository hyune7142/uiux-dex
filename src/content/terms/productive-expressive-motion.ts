import type { Term } from "../schema";

const term: Term = {
  slug: "productive-expressive-motion",
  nameKo: "생산적·표현적 모션",
  nameEn: "Productive / Expressive motion",
  category: "motion",
  subcategory: "principles",
  aliases: ["생산적 모션", "표현적 모션", "모션 스타일", "모션 스킴", "productive motion", "expressive motion", "motion style", "motion scheme", "expressive motion scheme"],
  tagline: "차분하게 일을 돕는 움직임과 눈에 띄게 표현하는 움직임",
  summary:
    "움직임의 성격을 두 갈래로 나눠 고르는 체계. 카본은 두 스타일을 둔다 — 생산적(productive) 모션은 효율·반응성을 주며 눈에 띄지 않게 비켜 있어, 사용자가 일에 집중할 때(버튼 상태, 드롭다운, 더 보기, 데이터 표) 쓴다. 표현적(expressive) 모션은 열정적이고 눈에 잘 띄는 움직임으로, 새 쪽 열기·주요 버튼 누르기·시스템 알림처럼 중요한 순간에 쓴다. 머티리얼 3의 모션 물리 체계는 expressive와 standard 두 '모션 스킴'을 둔다. 어느 쪽을 기본으로 삼을지는 체계마다 다르다(아래 표).",
  table: {
    head: ["체계", "차분한 쪽", "표현적인 쪽", "기본으로 권하는 쪽(원문)"],
    rows: [
      ["카본", "productive", "expressive", "생산적. 표현적은 가끔, 중요한 순간에만"],
      ["머티리얼 3", "standard(튕김 적음)", "expressive(끝 값을 넘쳐 튕김)", "표현적이 대부분의 상황. standard는 실용 위주 제품"],
    ],
  },
  usage: [
    "카본: 생산적 모션은 표현적 모션보다 훨씬 빠르다. 곡선도 따로 있다 — 표준 이징 생산적 cubic-bezier(0.2, 0, 0.38, 0.9), 표현적 cubic-bezier(0.4, 0.14, 0.3, 1).",
    "애틀래시안: 하루 수십 번 보는 움직임은 150ms 미만으로 차분하게, 한 세션에 한 번 보는 순간에는 표현할 여지가 있다. 표현적이고 개성 있는 움직임은 온보딩 같은 브랜드 순간에 아끼고, 일상 UI 움직임은 효율적으로 둔다.",
    "애틀래시안의 bold·practical은 이 두 갈래와 다른, 곡선의 이름이다 — practical 곡선은 bold 곡선의 극적인 성격 없이 자연스럽게 감속하는 곡선(\"natural deceleration without the dramatic character of bold curves\")이고, bold 곡선은 Dropdown·Flag 등장(easing.out.bold)과 Modal 등장(easing.inout.bold)에도 쓴다. bold 곡선 = 브랜드 순간용이 아니다.",
    "카본과 머티리얼 3는 기본값이 반대다. 어느 체계를 따르는지 먼저 정하고 말한다.",
  ],
  confusables: [
    { slug: "duration", diff: "지속 시간은 움직임 하나의 길이(ms)이고, 생산적·표현적 모션은 시간·곡선·크기를 함께 정하는 '성격' 선택이다. 카본에서는 스타일이 시간도 바꾼다(생산적이 훨씬 빠름)." },
    { slug: "animation-principles", diff: "애니메이션 12원칙은 만화 애니메이션에서 온 움직임의 낱말 모음이고, 생산적·표현적 모션은 디자인 시스템이 움직임의 성격을 고르는 체계다. 과장·스쿼시 앤 스트레치 같은 원칙은 주로 표현적 쪽에서 쓴다 — 이 사전의 설명." },
    { slug: "exaggeration", diff: "과장은 움직임을 현실보다 크게 하는 원칙으로, 표현적 모션 안에서 크기·세기를 키우는 손잡이다. 생산적 모션에서는 거의 쓰지 않는다 — 이 사전의 설명." },
  ],
  prompts: {
    ko: "업무 화면의 드롭다운·표 정렬은 카본 생산적 모션(곡선 cubic-bezier(0.2, 0, 0.38, 0.9), 150ms 안팎)으로, 첫 방문 환영 화면만 표현적 모션(cubic-bezier(0.4, 0.14, 0.3, 1), 400ms)으로 해 줘. 움직임 줄이기 설정이면 둘 다 움직임 없이.",
    en: "Use Carbon productive motion for dropdowns and table sorting (cubic-bezier(0.2, 0, 0.38, 0.9), around 150ms) and expressive motion only for the first-visit welcome screen (cubic-bezier(0.4, 0.14, 0.3, 1), 400ms). With prefers-reduced-motion, use no motion for both.",
    wrong: [
      { text: "전부 화려하게(표현적으로)", why: "카본은 표현적 모션을 가끔·중요한 순간에만 쓰라고 한다. 자주 보는 움직임까지 길고 눈에 띄면 일을 방해한다." },
      { text: "expressive 스킴으로", why: "머티리얼 3의 모션 스킴(스프링, 튕김 있음)인지 카본의 표현적 곡선인지 모호하다. 체계 이름을 함께 말한다." },
    ],
  },
  anatomy: {
    markup: [
      "CSS: 스타일별 곡선·시간을 변수로 두고 골라 쓴다 — 예: --ease-productive: cubic-bezier(0.2, 0, 0.38, 0.9); --ease-expressive: cubic-bezier(0.4, 0.14, 0.3, 1).",
      "머티리얼 3(젯팩 컴포즈): MotionScheme으로 expressive·standard를 고르고, 요소마다 바꿔 쓸 수도 있다.",
    ],
    aria: ["스타일 자체에는 ARIA가 없다. 애틀래시안은 움직임 줄이기 설정이면 움직임을 끄고 즉시 바꾼다고 한다."],
    keyboard: ["키 조작은 없다. 이 사전의 체험은 '모션 스타일' 선택 상자로 고르면 카본 원문 곡선으로 재생한다 — 시간(생산적 240ms·표현적 400ms)은 카본 토큰 값 가운데 이 사전이 고른 것이다."],
  },
  sources: [
    { title: "Carbon Design System — Motion overview", url: "https://carbondesignsystem.com/building-blocks/foundations/motion/overview/" },
    { title: "Material Design 3 — Motion physics system: How it works", url: "https://m3.material.io/styles/motion/overview/how-it-works" },
    { title: "Atlassian Design — Motion", url: "https://atlassian.design/foundations/motion" },
    { title: "Atlassian Design — Applying motion", url: "https://atlassian.design/foundations/motion/applying-motion" },
  ],
};

export default term;
