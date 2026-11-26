import type { Term } from "../schema";

const term: Term = {
  slug: "glassmorphism",
  nameKo: "글래스모피즘",
  nameEn: "Glassmorphism",
  category: "style",
  subcategory: "visual-style",
  aliases: ["글래스모피즘", "유리 효과", "반투명 유리", "젖빛 유리", "glassmorphism", "glassmorphic", "frosted glass", "Acrylic", "Liquid Glass", "backdrop blur"],
  tagline: "뒤가 흐리게 비치는 반투명 유리 같은 면",
  summary:
    "뒤 배경이 흐릿하게 비치는 반투명한 판으로 깊이를 만드는 시각 스타일. NN/g는 '서로 다른 투명도로 앞쪽과 뒤쪽 요소 사이에 깊이와 대비를 만들고 젖빛 유리(frosted glass)를 흉내 내는 시각 디자인 스타일'이라 하고, 그 반투명을 만드는 두 가지가 불투명도(opacity)와 배경 흐림(background blur)이라고 한다. IxDF도 '반투명한 판 뒤의 배경을 흐리게 하는 젖빛 유리 효과'로 설명하며, 2020년 macOS Big Sur 이후 널리 퍼졌다고 쓴다. 디자인 시스템은 이 이름 대신 재질(material)로 부른다 — 플루언트의 Acrylic은 '젖빛 유리 효과를 재현하는 반투명 재질'이다. 웹에서는 반투명 바탕에 CSS backdrop-filter: blur()를 준다(IxDF, MDN).",
  table: {
    head: ["조절하는 것", "올리면", "출처"],
    rows: [
      ["불투명도(바탕의 채움)", "뒤가 덜 보인다", "NN/g: 불투명할수록 뒤 내용이 덜 보인다"],
      ["배경 흐림", "뒤가 더 뭉개져 알아보기 어렵다", "NN/g: 흰색 30% 불투명·25px 흐림은 가장자리가 어느 정도 보이고, 100px로 올리면 뒤 요소가 섞여 버린다"],
      ["옅은 테두리·그라디언트", "두께와 빛 반사처럼 보인다", "NN/g: 단색 배경 위에서 깊이를 더할 때"],
    ],
  },
  usage: [
    "NN/g는 애플·마이크로소프트 디자인 시스템에서 눈에 띄고, 복잡한 배경 위에서 인터페이스의 특정 부분을 강조하거나 담는 데 쓴다고 한다. 플루언트는 Acrylic을 팝오버·메뉴처럼 잠깐 떴다가 밖을 누르면 닫히는 면에 쓰라고 한다.",
    "글자 대비를 꼭 확인한다 — 반투명이라 글자가 여러 색 위에 걸쳐 읽기 어려울 수 있다(NN/g). 배경이 복잡할수록(영상·사진·움직임) 흐림을 더 세게 준다(NN/g 'More Blur Is Better').",
    "IxDF는 옅은 테두리와 은은한 그림자를 더하면 깊이가 살아나되, 투명·흐림 효과를 덮지 않게 하라고 한다.",
    "애플 HIG는 밝은 배경 위의 투명한 Liquid Glass(clear)에는 35% 불투명도의 어두운 막(dimming layer)을 깔지 고려하라고 한다.",
  ],
  confusables: [
    { slug: "neumorphism", diff: "글래스모피즘은 뒤가 비치는 반투명 판(투명도 + 배경 흐림)이다. 뉴모피즘은 배경과 같은 색의 판이 밝은 그림자·어두운 그림자로 배경에서 튀어나오거나 눌려 들어간 듯 보이는 스타일로, 뒤가 비치지 않는다(IxDF·CSS-Tricks)." },
    { slug: "backdrop", diff: "백드롭은 모달 뒤 나머지 화면을 덮는 막이다. 글래스모피즘은 판 자체가 뒤를 흐리게 비추는 스타일이다. 둘 다 'backdrop'이라는 말이 붙지만(::backdrop 가상 요소, backdrop-filter 속성) 다른 것이다 — ::backdrop은 최상위 층(top layer)에 뜬 요소 바로 아래 그려지는 뷰포트 크기의 상자다(MDN). 막을 흐리게 하고 싶으면 dialog::backdrop에 backdrop-filter를 줄 수도 있다(이 사전의 설명)." },
    { slug: "material", diff: "재질은 디자인 시스템이 면의 질감을 부르는 상위 이름이다(불투명한 Solid·Mica, 반투명한 Acrylic, Liquid Glass 등). 글래스모피즘은 그중 뒤가 흐리게 비치는 반투명 재질을 스타일 이름으로 부르는 말이다(NN/g: 디자인 시스템이 쓰는 이름은 material)." },
    { slug: "css-filter", diff: "CSS filter는 요소 자신(글자·그림)을 흐리거나 색을 바꾼다. 글래스모피즘에 쓰는 것은 요소 뒤의 영역에 효과를 주는 backdrop-filter다(MDN)." },
    { slug: "blend-mode", diff: "블렌드 모드는 흐리지 않고 위아래 색을 셈(곱하기·스크린 등)으로 섞는다. 글래스모피즘은 반투명 바탕 + 배경 흐림으로 뒤가 비치게 한다." },
    { slug: "opacity", diff: "불투명도는 뒤가 얼마나 가려지는지 하나의 값이고, 글래스모피즘은 그것에 배경 흐림을 더한 스타일이다 — 불투명도만 낮추면 뒤가 또렷이 비친다(NN/g)." },
    { slug: "gradient", diff: "그라디언트는 색이 이어지는 이미지다. NN/g는 유리 판이 그라디언트·복잡한 배경 앞에서 깊이가 살아나고, 판에 선·그라디언트를 더해 깊이와 대비를 줄 수도 있다고 한다." },
  ],
  prompts: {
    ko: "사진 배경 위 '오늘의 날씨' 카드를 글래스모피즘으로 만들어 줘. 바탕은 흰색 20% 불투명(라이트)·검정 30%(다크), backdrop-filter: blur(16px), 1px 반투명 흰 테두리, 글자는 바탕과 4.5:1 이상 나오게 확인하고, backdrop-filter를 지원하지 않으면 불투명한 바탕으로 대신해 줘.",
    en: "Make the 'Today's weather' card over a photo glassmorphic: a 20% white (light) / 30% black (dark) fill, backdrop-filter: blur(16px), a 1px translucent white border, text at 4.5:1 or more against what shows through, and an opaque fill when backdrop-filter is unsupported.",
    wrong: [
      { text: "카드를 반투명하게 해 줘", why: "투명도만 낮추면 뒤 배경이 또렷이 비쳐 글자를 읽기 어렵다. 젖빛 유리처럼 보이려면 배경 흐림(backdrop-filter: blur)까지 말한다(NN/g: 불투명도와 배경 흐림 두 가지)." },
      { text: "카드에 filter: blur 줘서 유리처럼", slug: "css-filter", why: "filter는 카드 자신(글자까지)을 흐리게 한다. 뒤를 흐리게 하는 것은 backdrop-filter다." },
      { text: "뉴모피즘으로 유리 카드 만들어 줘", slug: "neumorphism", why: "뉴모피즘은 배경과 같은 색 판에 두 그림자를 주는 다른 스타일이다." },
    ],
  },
  anatomy: {
    markup: [
      "반투명 바탕(rgba·color-mix 등 알파가 있는 색) + backdrop-filter: blur(…)(IxDF). backdrop-filter는 요소 뒤 영역에 효과를 주므로 요소나 그 바탕이 투명·반투명이어야 보인다(MDN).",
      "이 사전의 설명: 지원하지 않는 환경을 위해 @supports not (backdrop-filter: blur(1px))에서 불투명한 바탕으로 바꿔 둔다.",
    ],
    aria: [
      "글자와 아이콘이 비쳐 보이는 배경 위에서도 대비 기준을 넘는지 확인한다(NN/g·IxDF). 애플 HIG는 시스템의 '투명도 줄이기'·'대비 높이기' 설정에 따라 Liquid Glass 모양이 달라질 수 있다고 한다.",
      "웹에서는 prefers-reduced-transparency 미디어 쿼리로 기기의 '투명·반투명 효과 줄이기' 설정을 알아낼 수 있다 — 일부 사용자의 대비와 읽기를 돕는다(MDN, 실험 단계·지원 제한).",
    ],
    keyboard: ["스타일이라 키보드 동작은 바뀌지 않는다. 반투명 판 위의 초점 윤곽도 배경과 3:1 이상 보이게 한다(이 사전의 설명)."],
  },
  sources: [
    { title: "NN/g — Glassmorphism: Definition and Best Practices", url: "https://www.nngroup.com/articles/glassmorphism/" },
    { title: "IxDF — What Is Glassmorphism?", url: "https://ixdf.org/literature/topics/glassmorphism" },
    { title: "Fluent 2 — Material (Acrylic)", url: "https://fluent2.microsoft.design/material" },
    { title: "Apple HIG — Materials (Liquid Glass)", url: "https://developer.apple.com/design/human-interface-guidelines/materials" },
    { title: "MDN — ::backdrop", url: "https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Selectors/::backdrop" },
    { title: "MDN — backdrop-filter", url: "https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/backdrop-filter" },
    { title: "MDN — prefers-reduced-transparency", url: "https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/At-rules/@media/prefers-reduced-transparency" },
  ],
};

export default term;
