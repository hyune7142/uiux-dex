import type { Term } from "../schema";

const term: Term = {
  slug: "high-contrast-mode",
  nameKo: "고대비 모드",
  nameEn: "High contrast mode",
  category: "style",
  subcategory: "color",
  aliases: ["고대비 모드", "고대비", "대비 높이기", "대비 증가", "강제 색 모드", "대비 테마", "high contrast mode", "high-contrast mode", "increase contrast", "increased contrast", "prefers-contrast", "forced-colors", "forced colors mode", "Windows High Contrast"],
  tagline: "사용자가 켜면 화면 대비가 더 높아지는 설정",
  summary:
    "사용자가 기기 설정으로 켜서 화면의 색 차이를 크게 하는 모드. 애플 HIG는 '대비 높이기(Increase Contrast) 설정을 켜면 색 차이가 훨씬 뚜렷해진다'고 하고, 직접 만든 색에는 라이트·다크 각각에 '훨씬 큰 시각적 차이를 주는' 고대비 변형을 함께 두라고 한다. 기본 대비가 최소 기준에 못 미치는 앱이라면 적어도 이 설정이 켜졌을 때 더 높은 대비의 색 구성을 제공하라고 쓴다. 웹에서는 두 가지로 알아낸다: MDN의 prefers-contrast는 '사용자가 웹 내용을 더 낮거나 높은 대비로 보여 달라고 요청했는지 감지'하고, forced-colors는 '사용자가 고른 제한된 색 팔레트를 페이지에 강제하는 강제 색 모드' — 예로 윈도우 고대비 모드 — 가 켜졌는지 감지한다.",
  kinds: {
    parent: "웹에서 감지하는 두 가지 (MDN)",
    children: [
      { name: "대비 높이기 — prefers-contrast: more", note: "사용자가 더 높은 대비를 원한다는 신호(MDN). 페이지 색을 브라우저가 바꾸지는 않아 직접 대비를 높여 준다는 것은 이 사전의 설명" },
      { name: "강제 색 — forced-colors: active", note: "브라우저가 색·배경·테두리 등을 사용자 팔레트(시스템 색)로 덮어쓴다. box-shadow·text-shadow는 없어진다" },
    ],
  },
  usage: [
    "애플 HIG: 직접 정한 색마다 라이트·다크와 각각의 고대비 변형을 둔다. 시스템 색은 이미 이런 변형을 갖고 있다.",
    "MDN 예: prefers-contrast: more일 때 점선 외곽선을 실선으로 바꾼다.",
    "강제 색 모드에서는 그림자·배경 그림(url이 아닌 것)·글자 그림자가 사라진다(MDN) — 그림자나 배경색만으로 경계·상태를 보이던 곳이 안 보이지 않는지 확인한다.",
    "카본: 다크 테마에서 배경보다 어두운 컴포넌트를 쓰지 말라 — 고대비 모드일 때만 예외.",
  ],
  confusables: [
    { slug: "color-contrast", diff: "명도 대비는 모든 사용자에게 지켜야 할 최소 비율(4.5:1 등)이다. 고대비 모드는 그보다 더 높은 대비가 필요한 사용자가 기기에서 켜는 설정이다 — 기본 화면이 기준을 넘어도 고대비 모드는 따로 챙긴다." },
    { slug: "inverse-color", diff: "인버스 색은 디자이너가 툴팁 같은 일부 요소에만 넣는 반대 밝기(카본의 '고대비 순간')이고, 고대비 모드는 사용자가 켜는 화면 전체 설정이다." },
    { slug: "theme", diff: "테마는 고대비·라이트·다크 같은 값 묶음을 바꿔 끼우는 방법이다 — 애틀래시안·플루언트는 고대비를 테마의 하나로 둔다." },
    { slug: "dark-mode", diff: "다크 모드는 바탕을 어둡게 바꾸는 것이고 대비를 높이는 것과 다르다 — 애플 HIG는 라이트·다크 각각에 고대비 변형을 따로 두라고 한다." },
  ],
  prompts: {
    ko: "고대비 모드를 지원해 줘: @media (prefers-contrast: more)에서 보조 글자를 본문 색으로 진하게, 회색 테두리를 2px 진한 선으로 바꾸고, @media (forced-colors: active)에서는 그림자로만 구분하던 카드에 1px solid CanvasText 테두리를 넣어 줘.",
    en: "Support high contrast: in @media (prefers-contrast: more) darken secondary text to the body color and turn gray borders into 2px solid strong lines; in @media (forced-colors: active) add a 1px solid CanvasText border to cards that were only separated by shadows.",
    wrong: [
      { text: "다크 모드 넣어 줘", why: "다크 모드는 어두운 색 구성으로 바꾸는 것이고 대비를 높이는 것과 다르다. 애플 HIG는 라이트·다크 각각에 고대비 변형을 따로 두라고 한다." },
      { text: "고대비 모드면 box-shadow를 더 진하게", why: "강제 색 모드에서는 box-shadow가 'none'으로 바뀐다(MDN). 경계는 테두리로 그린다." },
    ],
  },
  anatomy: {
    markup: [
      "@media (prefers-contrast: more) { … } — 값: no-preference·more·less·custom(MDN).",
      "@media (forced-colors: active) { … } — Canvas·CanvasText·ButtonText 같은 CSS 시스템 색 키워드를 쓴다(MDN).",
    ],
    aria: [
      "MDN: 강제 색은 ARIA 역할이 아니라 원래 요소의 의미로 정해진다 — div에 role=\"button\"을 줘도 ButtonText로 칠해지지 않는다. 진짜 <button>을 쓴다.",
      "강제 색 모드에서 그림자·배경 그림이 사라지므로 초점·고름 표시는 outline·border로 그린다(이 사전의 설명).",
    ],
    keyboard: ["초점 표시가 고대비·강제 색 모드에서도 보이는지 확인한다(이 사전의 설명)."],
  },
  sources: [
    { title: "Apple HIG — Color (Increase Contrast)", url: "https://developer.apple.com/design/human-interface-guidelines/color" },
    { title: "Apple HIG — Accessibility (color and contrast)", url: "https://developer.apple.com/design/human-interface-guidelines/accessibility" },
    { title: "MDN — prefers-contrast", url: "https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/At-rules/@media/prefers-contrast" },
    { title: "MDN — forced-colors", url: "https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/At-rules/@media/forced-colors" },
    { title: "Carbon Design System — Color overview", url: "https://carbondesignsystem.com/building-blocks/foundations/color/overview/" },
  ],
};

export default term;
