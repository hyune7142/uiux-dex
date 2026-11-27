import type { Term } from "../schema";

const term: Term = {
  slug: "skeleton",
  nameKo: "스켈레톤",
  nameEn: "Skeleton screen",
  category: "components",
  subcategory: "feedback",
  aliases: ["스켈레톤 UI", "스켈레톤 화면", "뼈대 화면", "로딩 플레이스홀더", "회색 틀", "skeleton", "skeleton screen", "skeleton loader", "shimmer", "content placeholder", "wave", "웨이브"],
  tagline: "불러올 내용의 모양을 회색 틀로 먼저 보여 주는 화면",
  summary:
    "내용을 불러오는 동안 글줄·사진·카드가 들어갈 자리를 회색 틀로 먼저 그려 두는 화면. 어떤 모양이 올지 미리 알려 기다림이 짧게 느껴지고, 내용이 와도 자리가 흔들리지 않는다.",
  usage: [
    "피드·상품 목록·프로필처럼 화면 전체 내용을 처음 불러올 때, 대략 10초 안의 기다림(Nielsen Norman Group).",
    "버튼 하나의 처리처럼 작은 기다림엔 스피너, 10초를 넘는 긴 작업엔 진행 막대가 낫다.",
    "틀의 크기·배치를 실제 내용과 같게 해야 내용이 들어올 때 화면이 덜컥 밀리지 않는다.",
    "움직임: 플루언트는 웨이브(wave, 기본 — 가장 매끄러운 전환)와 펄스 두 가지를 두고, 여러 스켈레톤의 움직임을 맞추라고 한다. 애틀래시안은 같은 움직임을 쉬머(isShimmering)라 부른다.",
  ],
  confusables: [
    { slug: "pulse", diff: "펄스는 투명도가 천천히 오르내리는 움직임이다. 스켈레톤 틀에 흔히 걸지만(테일윈드 CSS·머티리얼 디자인 3), 스켈레톤은 부품이고 펄스는 움직임이다." },
    { slug: "spinner", diff: "스피너는 모양 없이 도는 원 하나이고, 스켈레톤은 올 내용의 모양을 미리 그린다." },
    { slug: "progress-bar", diff: "진행 막대는 몇 % 됐는지 알려 주고, 스켈레톤은 얼마나 남았는지는 알려 주지 않는다." },
    { slug: "placeholder", diff: "입력칸의 플레이스홀더는 빈 칸 안의 예시 글자다. 스켈레톤은 '로딩 플레이스홀더'라고도 불리지만 내용 자리의 회색 틀이다." },
    { slug: "doherty-threshold", diff: "도허티 임계는 응답 자체를 약 0.4초 안쪽으로 줄이자는 기준이고, 스켈레톤은 그보다 늦을 때 기다림을 덜 지루하게 하는 자리 표시다." },
    { slug: "empty-state", diff: "빈 상태는 불러오기가 끝났는데 내용이 없을 때 이유와 다음 행동을 알린다. 스켈레톤은 내용이 곧 온다는 표시라, 결과가 0개면 빈 상태로 바꿔야 한다." },
    { slug: "splash-screen", diff: "스플래시 화면은 앱이 뜨기 전 화면 전체를 덮는 로고 화면이다. 스켈레톤은 첫 화면이 뜬 뒤 그 안의 내용 자리에 보인다." },
    { slug: "loading-state", diff: "로딩 상태는 누른 동작이 진행 중인 컴포넌트의 상태이고, 스켈레톤은 불러올 내용의 자리를 회색 틀로 먼저 보이는 화면이다." },
  ],
  prompts: {
    ko: "상품 목록을 불러오는 동안 스켈레톤 화면을 보여 줘. 실제 카드와 같은 크기로 사진 자리 회색 사각형 + 글줄 두 개, 은은하게 깜빡이는 효과(움직임 줄이기 설정이면 멈춤). 목록에 aria-busy=\"true\"를 두고 role=\"status\"로 '상품을 불러오는 중'을 알린 뒤, 다 오면 틀을 실제 카드로 바꿔 줘.",
    en: "Show a skeleton screen while the product list loads: grey boxes the same size as real cards — an image block and two text lines — with a subtle pulse that stops under prefers-reduced-motion. Set aria-busy=\"true\" on the list and announce 'Loading products' via role=\"status\", then swap the placeholders for the real cards.",
    wrong: [
      { text: "로딩 스피너 넣어 줘", slug: "spinner", why: "가운데 도는 원 하나가 나와 무엇이 올지 알 수 없고, 다 오면 화면이 한꺼번에 바뀐다." },
      { text: "로딩 플레이스홀더 넣어 줘", slug: "placeholder", why: "입력칸의 placeholder 속성으로 알아들을 수 있다. 내용 자리 회색 틀이면 '스켈레톤 화면'." },
    ],
  },
  anatomy: {
    markup: ["회색 블록(div)들로 실제 내용의 배치를 흉내 낸다. 장식이라 aria-hidden=\"true\".", "깜빡임은 opacity 또는 배경 위치 애니메이션. 움직임 줄이기면 끈다."],
    aria: ["불러오는 영역에 aria-busy=\"true\", 끝나면 false.", "화면 낭독기에는 회색 틀 대신 role=\"status\"로 '불러오는 중'을 알린다."],
    keyboard: ["키 조작은 없다. 회색 틀에는 초점이 가지 않게(링크·버튼 금지) 하고, 내용이 오면 그때 초점 받을 요소가 생긴다."],
  },
  sources: [
    { title: "Nielsen Norman Group — Skeleton Screens 101", url: "https://www.nngroup.com/articles/skeleton-screens/" },
    { title: "MDN — aria-busy", url: "https://developer.mozilla.org/en-US/docs/Web/Accessibility/ARIA/Reference/Attributes/aria-busy" },
    { title: "MDN — prefers-reduced-motion", url: "https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/At-rules/@media/prefers-reduced-motion" },
    { title: "Fluent 2 — Skeleton (Usage)", url: "https://fluent2.microsoft.design/components/web/react/core/skeleton/usage" },
    { title: "Atlassian Design — Skeleton (Examples)", url: "https://atlassian.design/components/skeleton/examples" },
  ],
};

export default term;
