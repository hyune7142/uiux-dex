import type { Term } from "../schema";

const term: Term = {
  slug: "pulse",
  nameKo: "펄스",
  nameEn: "Pulse",
  category: "motion",
  subcategory: "feedback-motion",
  aliases: ["펄스 효과", "맥박 효과", "은은한 깜빡임", "pulse", "pulsing", "pulsate", "animate-pulse", "pulse animation"],
  tagline: "투명도가 천천히 오르내리며 '진행 중'을 알림",
  summary:
    "요소의 투명도가 천천히 낮아졌다 높아지기를 되풀이해 무언가 계속 진행 중임을 알리는 움직임. 애플 SF Symbols의 Pulse는 시간에 따라 기호의 투명도를 바꾸며, 조건이 채워질 때까지 계속 재생해 진행 중인 활동을 알리는 데 쓸 수 있다고 설명한다. 테일윈드 CSS의 animate-pulse는 요소가 은은하게 흐려졌다 선명해지게 하며(2초마다 투명도 50%까지), 스켈레톤 로더 같은 곳에 쓴다고 적는다. 머티리얼 디자인 3의 스켈레톤 로더도 끝을 모르는 진행을 은은한 맥동(pulsing)으로 보여 준다.",
  table: {
    head: ["출처", "이름", "모양"],
    rows: [
      ["애플 SF Symbols", "Pulse", "투명도만 바뀜(크기까지 바뀌는 것은 Breathe)"],
      ["테일윈드 CSS", "animate-pulse", "투명도 1 → 0.5 → 1, 2초, 무한 반복"],
      ["테일윈드 CSS", "animate-ping (비교)", "커지며 사라짐(scale 2, 투명도 0) — 알림 배지 같은 곳"],
    ],
  },
  usage: [
    "스켈레톤 화면의 회색 틀, 녹음·연결 중 표시처럼 끝을 모르는 '진행 중' 상태(애플·테일윈드·머티리얼 디자인 3).",
    "애플·테일윈드의 펄스는 투명도가 오르내리고, 테일윈드에서 커지며 사라지는 모양은 ping이라는 다른 이름이다. 쇼피파이 폴라리스의 모션 토큰에도 'pulse'라는 이름의 키프레임이 있다(토큰 원본 코드에서 이름만 확인). 이 사전의 설명: 프롬프트에는 이름과 함께 모양(투명도 1→0.5→1 등)을 적는다.",
    "닐슨 노먼 그룹: 맥동하는 스켈레톤은 시스템이 아직 일하고 있다는 신호지만, 이런 애니메이션은 거슬리거나 접근성 문제를 만들 수 있다.",
    "WCAG 2.2.2: 저절로 시작해 5초 넘게 계속 움직이고 다른 내용과 함께 보이면 멈추거나 숨길 수단이 있어야 한다(필수인 활동은 예외).",
  ],
  confusables: [
    { slug: "skeleton", diff: "스켈레톤은 불러올 내용의 모양을 그린 회색 틀(부품)이고, 펄스는 그 틀에 흔히 거는 '은은한 깜빡임' 움직임이다." },
    { slug: "badge", diff: "배지는 개수·상태를 붙여 보여 주는 작은 표시다. 배지 주위가 퍼지며 사라지는 효과는 테일윈드에서는 펄스가 아니라 ping이라 부르고 알림 배지 같은 곳에 쓴다고 적는다." },
  ],
  prompts: {
    ko: "상품 목록 스켈레톤의 회색 틀에 펄스를 걸어 줘. opacity 1→0.5→1, 2초, 무한 반복. 움직임 줄이기 설정이면 멈춘 채로 두고, 내용이 오면 바로 멈춰 줘.",
    en: "Add a pulse to the grey skeleton blocks of the product list: opacity 1→0.5→1 over 2s, repeating. Under prefers-reduced-motion keep them still, and stop as soon as the content arrives.",
    wrong: [
      { text: "배지가 반짝이게", why: "퍼지며 사라지는 링(ping)이나 번쩍임이 나올 수 있다. 투명도만 오르내리면 '펄스(opacity 1→0.5→1)'라고 모양을 말한다." },
      { text: "로딩 중 표시 넣어 줘", slug: "spinner", why: "도는 원(스피너)이 나온다. 자리에 둔 틀이 은은히 깜빡이게 하려면 '펄스'라고 말한다." },
    ],
  },
  anatomy: {
    markup: [
      "@keyframes pulse { 50% { opacity: .5 } } + animation: pulse 2s cubic-bezier(0.4, 0, 0.6, 1) infinite (테일윈드 CSS의 animate-pulse 값).",
      "투명도만 바꾸면 자리 이동이 없다.",
    ],
    aria: [
      "깜빡이는 틀은 장식이라 aria-hidden. 진행 중이라는 뜻은 글(role=\"status\"·aria-busy)로 알린다(이 사전의 설명).",
      "테일윈드는 움직임 줄이기 설정용으로 motion-safe·motion-reduce 변형을 둔다 — motion-safe:animate-pulse처럼 설정이 없을 때만 건다.",
    ],
    keyboard: ["키 조작은 없다. 이 사전의 체험은 계속 움직이므로 '멈춤' 버튼이 있고, 움직임 줄이기 설정이면 저절로 시작하지 않는다."],
  },
  sources: [
    { title: "Apple Human Interface Guidelines — SF Symbols (Animations)", url: "https://developer.apple.com/design/human-interface-guidelines/sf-symbols" },
    { title: "Tailwind CSS — animation", url: "https://tailwindcss.com/docs/animation" },
    { title: "Material Design 3 — Transition patterns (Skeleton loaders)", url: "https://m3.material.io/styles/motion/transitions/transition-patterns" },
    { title: "Nielsen Norman Group — Skeleton Screens 101", url: "https://www.nngroup.com/articles/skeleton-screens/" },
    { title: "Shopify Polaris — motion tokens (source)", url: "https://github.com/Shopify/polaris/blob/main/polaris-tokens/src/themes/base/motion.ts" },
    { title: "WCAG 2.2 — Understanding 2.2.2 Pause, Stop, Hide", url: "https://www.w3.org/WAI/WCAG22/Understanding/pause-stop-hide.html" },
  ],
};

export default term;
