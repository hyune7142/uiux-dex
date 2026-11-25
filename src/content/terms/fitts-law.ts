import type { Term } from "../schema";

const term: Term = {
  slug: "fitts-law",
  nameKo: "피츠의 법칙",
  nameEn: "Fitts's law",
  category: "ux-principles",
  subcategory: "ux-law",
  aliases: ["피츠의 법칙", "피츠 법칙", "Fitts's law", "Fitts law", "fitts", "누를 곳이 크고 가까울수록 빨리 누른다", "목표 크기와 거리 법칙"],
  tagline: "누를 곳이 크고 가까울수록 빨리 누른다",
  summary:
    "목표까지 손이나 포인터를 옮겨 누르는 시간은 거리가 멀수록 늘고 목표가 클수록 줄어든다는 법칙. 피츠(Paul M. Fitts, 1954)가 막대 사이를 번갈아 치는 실험으로 정리했다. 식은 이동 시간 = a + b·log2(2D / W)(D = 거리, W = 목표 폭)로, 거리를 2배로 늘리거나 크기를 절반으로 줄이면 시간이 한 칸씩 늘어난다.",
  usage: [
    "자주 누르는 버튼은 크게, 손이 있는 곳 가까이 둔다. 버튼 글자만이 아니라 여백까지 눌리게 해 누를 수 있는 면을 넓힌다(Nielsen Norman Group).",
    "화면 가장자리·모서리는 포인터가 그 너머로 넘어가지 않아 사실상 끝없이 큰 목표가 된다 — 운영 체제가 메뉴 막대·시작 단추를 모서리에 두는 이유다. 휴대폰에서는 엄지가 닿는 아래쪽이 가까운 곳이다.",
    "누를 곳의 최소 크기: WCAG 2.2는 24×24 CSS px(2.5.8, AA), 44×44(2.5.5, AAA)를 권하고 애플 HIG는 44×44pt를 권한다. 삭제처럼 되돌리기 어려운 버튼은 일부러 멀리·작게 두어 실수를 막기도 한다.",
  ],
  confusables: [
    { slug: "hicks-law", diff: "힉의 법칙은 무엇을 누를지 정하는 시간이고, 피츠의 법칙은 정한 뒤 그곳까지 옮겨 누르는 시간이다." },
    { slug: "doherty-threshold", diff: "도허티 임계는 누른 뒤 시스템이 응답하는 시간이고, 피츠의 법칙은 사람이 누르기까지 걸리는 이동 시간이다." },
    { slug: "floating-action-button", diff: "플로팅 버튼은 엄지가 닿는 아래쪽에 크게 떠 있는 버튼이다 — 피츠의 법칙을 화면에 적용한 대표적인 모양이고, 피츠의 법칙은 그 배치를 설명하는 원리다." },
    { slug: "target-size", diff: "최소 터치 영역은 누르는 대상 크기의 아래 기준을 정한 접근성 요구다(WCAG 2.5.8 24×24 CSS px 등). NN/g는 작은 터치 대상이 느린 이유로 피츠의 법칙을 든다." },
  ],
  prompts: {
    ko: "결제 화면에 피츠의 법칙을 적용해 줘. '결제하기' 버튼은 휴대폰에서 화면 아래 엄지 닿는 곳에 폭 전체로 두고 높이 48px 이상으로. 누를 수 있는 모든 것은 24×24px 이상, 서로 붙은 작은 아이콘 버튼은 사이 간격을 8px 이상 둬.",
    en: "Apply Fitts's law to the checkout screen: on mobile put the 'Pay' button full-width at the bottom within thumb reach, at least 48px tall. Make every tappable target at least 24×24px and leave at least 8px between adjacent small icon buttons.",
    wrong: [
      { text: "보기를 줄여서 빨리 고르게 해 줘", slug: "hicks-law", why: "보기 수는 무엇을 고를지 정하는 시간(힉)이다. 누르기까지의 시간은 크기·거리(피츠)가 좌우한다." },
      { text: "버튼 누르면 반응을 빨리 해 줘", slug: "doherty-threshold", why: "누른 뒤 응답 속도는 도허티 임계 쪽 이야기다." },
    ],
  },
  anatomy: {
    markup: [
      "UI 구성 요소가 아니라 설계 원리다. 화면에서는 누를 곳의 크기(min-width·min-height·padding), 위치(position: fixed 아래쪽, 가장자리), 간격(gap)으로 나타난다.",
      "아이콘이 작아도 누르는 면은 키운다 — 버튼에 padding을 주거나 ::after로 투명한 누름 영역을 넓힌다.",
    ],
    aria: [
      "WCAG 2.5.8(누를 곳 최소 크기, AA): 24×24 CSS px 이상이거나 주변에 충분한 간격이 있어야 한다.",
      "손 떨림·운동 장애가 있는 사람에게 작은 목표는 '느린' 정도가 아니라 '못 누르는' 문제다.",
    ],
    keyboard: ["피츠의 법칙은 포인터·손가락 조작의 법칙이다. 키보드는 거리 대신 Tab 횟수가 걸리므로 자주 쓰는 동작을 Tab 순서 앞쪽에 두고, 초점 테두리를 뚜렷하게 보인다."],
  },
  sources: [
    { title: "Nielsen Norman Group — Fitts's Law and Its Applications in UX", url: "https://www.nngroup.com/articles/fitts-law/" },
    { title: "Laws of UX — Fitts's Law", url: "https://lawsofux.com/fittss-law/" },
    { title: "W3C — Understanding SC 2.5.8: Target Size (Minimum)", url: "https://www.w3.org/WAI/WCAG22/Understanding/target-size-minimum.html" },
  ],
};

export default term;
