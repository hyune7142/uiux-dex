import type { Term } from "../schema";

const term: Term = {
  slug: "standard-easing",
  nameKo: "표준 이징",
  nameEn: "Standard easing",
  category: "motion",
  subcategory: "easing",
  aliases: ["스탠다드 이징", "표준 곡선", "standard easing", "standard curve", "FastOutSlowInInterpolator", "md.sys.motion.easing.standard", "motion(standard, productive)", "motion(standard, expressive)"],
  tagline: "디자인 시스템이 가장 흔한 움직임에 정해 둔 기본 곡선",
  summary:
    "디자인 시스템이 '가장 흔히 쓰는 곡선'으로 이름 붙여 둔 이징. CSS 키워드가 아니라 체계마다 값이 다르다. 머티리얼 디자인 2는 가속보다 감속에 시간을 더 써 움직임의 끝에 은근히 주의를 모으는 곡선, 가장 흔한 이징이라고 하며 정지에서 시작해 정지로 끝나는 요소에 쓴다. 카본은 움직임 처음부터 끝까지 화면에 보이는 요소(타일 펼치기, 표 줄 정렬)에 쓴다. 들어오는 요소·나가는 요소에는 각 체계가 따로 정한 곡선(머티리얼 decelerated·accelerated, 카본 entrance·exit)을 쓴다.",
  table: {
    head: ["체계", "이름", "CSS 값(원문)", "쓰는 곳(원문 요약)"],
    rows: [
      ["머티리얼 2", "Standard easing", "cubic-bezier(0.4, 0.0, 0.2, 1)", "정지에서 시작해 정지로 끝나는 요소, 가장 흔한 이징"],
      ["머티리얼 3", "Standard", "cubic-bezier(0.2, 0.0, 0, 1.0)", "단순·작은·유틸리티 전환(가장 흔한 것은 Emphasized 세트)"],
      ["카본(생산적)", "Standard easing", "cubic-bezier(0.2, 0, 0.38, 0.9)", "처음부터 끝까지 보이는 요소"],
      ["카본(표현적)", "Standard easing", "cubic-bezier(0.4, 0.14, 0.3, 1)", "처음부터 끝까지 보이는 요소"],
    ],
  },
  usage: [
    "화면 안에서 자리·크기만 바뀌는 요소 — 카드 펼치기, 표 줄 정렬처럼 들어오지도 나가지도 않는 움직임.",
    "카본의 예외: 옆 패널처럼 화면을 떠나지만 곁에 머물다 다시 불려 올 요소는 나가는 곡선(exit) 대신 표준 이징을 쓴다 — 나가며 느려져 '바로 밖에 멈춰 있다'는 느낌을 준다.",
    "머티리얼 3는 2025년 표현적(Expressive) 업데이트에서 스프링 기반 '모션 물리 체계'로 옮겼고, 이징·지속 시간 체계는 전환에 여전히 쓰이지만 더는 관리하지 않는다고 적었다.",
    "요청할 때는 '표준 이징'만 말하지 말고 어느 체계의 것인지와 값을 함께 준다 — 같은 이름이라도 값이 다르다.",
  ],
  confusables: [
    { slug: "ease-out", diff: "ease-out은 CSS 키워드(cubic-bezier(0, 0, 0.58, 1))로 첫 조절점이 (0, 0)이라 바로 빠르게 출발한다. 위 표준 이징 값들은 첫 조절점 x가 0보다 커서 출발 순간이 ease-out만큼 가파르지는 않다 — 이 사전의 설명(조절점 값으로 읽음). 머티리얼 2는 표준 곡선이 빠르게 가속한다고 설명하니, '천천히 출발'이라는 뜻은 아니다." },
  ],
  prompts: {
    ko: "설정 카드가 펼쳐질 때 높이 대신 transform으로 300ms 동안 커지게 하고, 이징은 머티리얼 2 표준 이징 cubic-bezier(0.4, 0, 0.2, 1)로 해 줘. 움직임 줄이기 설정이면 바로 펼쳐 줘.",
    en: "When the settings card expands, scale it with transform over 300ms using Material 2 standard easing, cubic-bezier(0.4, 0, 0.2, 1). With prefers-reduced-motion, expand it instantly.",
    wrong: [
      { text: "표준 이징으로 해 줘", why: "체계마다 값이 달라 무엇이 나올지 모른다(머티리얼 2·3, 카본 모두 다름). 체계 이름과 cubic-bezier 값을 함께 말한다." },
      { text: "메뉴가 들어올 때 표준 이징으로", slug: "ease-out", why: "머티리얼 2는 들어오는 요소에 감속(decelerated) 곡선을, 카본은 entrance 곡선을 따로 둔다. 들어오는 움직임은 ease-out처럼 빠르게 출발해 천천히 멈추는 곡선을 말한다." },
    ],
  },
  anatomy: {
    markup: [
      "CSS: transition-timing-function: cubic-bezier(0.4, 0, 0.2, 1) 처럼 값을 직접 적거나 CSS 변수로 둔다.",
      "안드로이드(머티리얼 2): FastOutSlowInInterpolator. 머티리얼 3 토큰: md.sys.motion.easing.standard.",
    ],
    aria: ["곡선 자체에는 ARIA가 없다."],
    keyboard: ["키 조작은 없다. 이 사전의 체험은 선택 상자로 체계별 표준 이징을 골라 같은 거리·같은 시간에서 곡선만 비교한다."],
  },
  sources: [
    { title: "Material Design 2 — Speed (Easing)", url: "https://m2.material.io/design/motion/speed.html" },
    { title: "Material Design 3 — Easing and duration: Tokens & specs", url: "https://m3.material.io/styles/motion/easing-and-duration/tokens-specs" },
    { title: "Material Design 3 — Motion physics system: How it works", url: "https://m3.material.io/styles/motion/overview/how-it-works" },
    { title: "Carbon Design System — Motion overview", url: "https://carbondesignsystem.com/building-blocks/foundations/motion/overview/" },
  ],
};

export default term;
