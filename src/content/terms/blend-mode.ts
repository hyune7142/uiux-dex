import type { Term } from "../schema";

const term: Term = {
  slug: "blend-mode",
  nameKo: "블렌드 모드",
  nameEn: "Blend mode",
  category: "style",
  subcategory: "depth-shape",
  aliases: ["블렌드 모드", "혼합 모드", "섞기 모드", "레이어 혼합", "곱하기", "스크린", "오버레이", "blend mode", "blending mode", "mix-blend-mode", "background-blend-mode", "multiply"],
  tagline: "위 색과 아래 색을 어떤 셈으로 섞을지",
  summary:
    "위에 놓인 요소의 색과 그 뒤 색을 어떤 방식으로 섞을지 정하는 것. web.dev는 블렌드 모드가 '포토샵 같은 디자인 도구에서 흔히 쓰이며' 둘 이상의 층 색을 섞어 합성 효과를 만든다고 하고, CSS로는 요소 전체를 섞는 mix-blend-mode와 요소의 배경끼리 섞는 background-blend-mode가 있다고 한다. MDN은 mix-blend-mode가 '요소의 내용이 그 뒤(같은 쌓임 맥락 안에서 요소 뒤에 그려진 것)와 어떻게 섞일지' 정한다고 하고, CSS-Tricks는 블렌드 모드를 normal이 아닌 값으로 주면 새 쌓임 맥락이 생긴다고 덧붙인다.",
  table: {
    head: ["모드", "결과 (web.dev)"],
    rows: [
      ["normal", "기본 — 섞지 않는다"],
      ["multiply", "투명 필름을 여러 장 겹친 것처럼 — 흰색은 투명, 검정은 검정, 대개 더 어두워진다"],
      ["screen", "multiply의 반대 — 대개 더 밝아진다"],
      ["overlay", "multiply와 screen을 합친 것 — 어두운 바탕은 더 어둡게, 밝은 바탕은 더 밝게, 50% 회색은 그대로"],
      ["darken / lighten", "두 색을 채널마다 비교해 더 어두운(밝은) 쪽을 고른다"],
      ["difference", "사진 음화처럼 — 같은 색은 검정, 차이는 뒤집힌다"],
      ["luminosity", "위 층의 밝기 + 뒤 층의 색상·채도 (color의 반대)"],
    ],
  },
  usage: [
    "사진에 색 층을 겹쳐 두 가지 색조(duotone) 이미지를 만든다(web.dev).",
    "흰 바탕이 있는 그림을 multiply로 섞어 바탕이 투명한 것처럼 보이게 한다(web.dev).",
    "큰 제목 글자가 뒤 배경과 섞이게 한다(CSS-Tricks).",
    "MDN 목록의 값: normal, multiply, screen, overlay, darken, lighten, color-dodge, color-burn, hard-light, soft-light, difference, exclusion, hue, saturation, color, luminosity 등.",
  ],
  confusables: [
    { slug: "css-filter", diff: "CSS filter는 요소 혼자의 색·흐림을 바꾼다(흑백·밝기·흐림). 블렌드 모드는 요소의 색과 뒤 색 둘 사이의 셈이라 뒤에 무엇이 있느냐에 따라 결과가 달라진다." },
    { slug: "glassmorphism", diff: "글래스모피즘은 반투명 + 배경 흐림으로 뒤가 비치게 한다. 블렌드 모드는 흐리지 않고 위아래 색을 셈으로 섞는다. 애플 HIG는 Liquid Glass 아래 내용의 구조를 전하는 표준 재질·효과로 흐림(blur)·비브런시(vibrancy)·블렌딩 모드(blending modes)를 나란히 든다." },
  ],
  prompts: {
    ko: "히어로 사진 위에 브랜드 파랑 층을 mix-blend-mode: multiply로 겹쳐 듀오톤처럼 만들어 줘. 제목 글자는 섞지 말고(normal) 흰색으로 두고, 섞인 결과 위에서도 4.5:1 대비가 나오는지 확인해 줘.",
    en: "Overlay a brand-blue layer on the hero photo with mix-blend-mode: multiply for a duotone look. Keep the headline unblended (normal) and white, and check it still has 4.5:1 contrast over the blended result.",
    wrong: [
      { text: "사진을 filter로 파랗게 섞어 줘", slug: "css-filter", why: "filter는 사진 혼자 색을 바꾼다(hue-rotate 등). 다른 색 층과 '섞는' 것은 블렌드 모드다." },
      { text: "제목 글자도 같이 multiply로", why: "글자도 뒤와 섞여 색이 바뀌고 대비를 예측하기 어렵다. 섞을 층과 글자 층을 나눈다(이 사전의 설명)." },
    ],
  },
  anatomy: {
    markup: [
      "mix-blend-mode: multiply; — 요소 전체(가상 요소 포함)를 뒤와 섞는다. background-blend-mode — 요소의 여러 배경끼리 섞는다(web.dev).",
      "섞이는 범위는 같은 쌓임 맥락까지다(MDN). isolation: isolate를 주면 새 쌓임 맥락이 생겨 그 바깥 뒤 층과는 섞이지 않는다(web.dev).",
    ],
    aria: ["섞인 결과의 색은 뒤에 따라 달라지므로 그 위 글자 대비는 실제 화면에서 확인한다(이 사전의 설명)."],
    keyboard: ["스타일이라 키보드 동작은 바뀌지 않는다."],
  },
  sources: [
    { title: "MDN — mix-blend-mode", url: "https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/mix-blend-mode" },
    { title: "web.dev — Learn CSS: Blend modes", url: "https://web.dev/learn/css/blend-modes" },
    { title: "CSS-Tricks — mix-blend-mode", url: "https://css-tricks.com/almanac/properties/m/mix-blend-mode/" },
    { title: "Apple HIG — Materials", url: "https://developer.apple.com/design/human-interface-guidelines/materials" },
  ],
};

export default term;
