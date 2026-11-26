import type { Term } from "../schema";

const term: Term = {
  slug: "variable-font",
  nameKo: "가변 글꼴",
  nameEn: "Variable font",
  category: "style",
  subcategory: "typography",
  aliases: ["가변 글꼴", "가변 폰트", "배리어블 폰트", "베리어블 폰트", "가변 축", "variable font", "variable fonts", "font-variation-settings", "variation axes", "wght", "wdth"],
  tagline: "굵기·폭을 파일 하나에서 연속으로 고르는 글꼴",
  summary:
    "굵기·폭·기울기 같은 변형을 파일 하나에 담아, 그 사이 값을 연속으로 고를 수 있는 글꼴. MDN은 '여러 변형을 글꼴 파일 하나에 담을 수 있게 한 OpenType 글꼴 명세의 진화'라 하고, 너비·굵기·스타일마다 파일을 따로 두지 않아도 된다고 쓴다. 애플 HIG는 '여러 글꼴 스타일을 한 파일에 합치고, 스타일 사이를 보간해 중간 스타일을 만든다'고 한다. 변형의 축은 등록된 다섯 — 굵기(wght)·폭(wdth)·기울기(slnt)·이탤릭(ital)·광학 크기(opsz) — 과 글꼴마다 정하는 사용자 축이 있다(MDN·web.dev). 이 사전도 Pretendard 가변 글꼴(굵기 축) 하나로 모든 굵기를 그린다.",
  kinds: {
    parent: "등록된 축 (MDN·web.dev)",
    children: [
      { name: "굵기 wght", note: "font-weight로 정한다" },
      { name: "폭 wdth", note: "font-stretch(font-width)로 정한다" },
      { name: "기울기 slnt · 이탤릭 ital", note: "font-style로 정한다" },
      { name: "광학 크기 opsz", note: "font-optical-sizing으로 켜고 끈다 — 광학 크기 항목" },
    ],
  },
  usage: [
    "한 서체의 굵기를 여러 개 쓸 때 — web.dev: 가변 글꼴 파일 하나는 보통 글꼴 파일 하나보다 크지만, 여러 개를 합친 것보다는 작을 것이라 굵기를 많이 쓰면 성능 이득이 크다.",
    "MDN: 가변 글꼴이 아니면 굵기·이탤릭을 브라우저가 흉내 내게(합성) 두기보다 그 파일을 따로 불러오는 편이 서체 디자인을 정확히 보여 주는데, 그러면 본문에만 regular·italic·bold·bold italic 네 파일이 필요하고 요청과 내려받을 양이 늘어난다.",
    "어떤 축과 값 범위가 있는지는 글꼴마다 다르다 — 글꼴 문서를 확인한다(web.dev). 머티리얼 3의 Roboto Flex는 굵기·폭·기울기·그레이드·광학 크기 등 여러 축을 갖는다.",
  ],
  confusables: [
    { slug: "font-weight", diff: "굵기는 획 두께라는 속성이고, 가변 글꼴은 그 굵기를 정해진 몇 단계가 아니라 연속 값(예: 437)으로 고르게 해 주는 글꼴 형식이다(MDN: 가변 글꼴은 대개 더 촘촘한 굵기를 지원)." },
    { slug: "optical-size", diff: "광학 크기는 가변 글꼴의 등록 축 하나(opsz)다. 가변 글꼴이라고 다 광학 크기 축이 있지는 않다 — 축은 글꼴 디자이너가 정한다(web.dev)." },
    { slug: "system-font", diff: "시스템 글꼴은 기기에 깔린 기본 글꼴이고, 요즘은 그중 가변 글꼴이 많다(web.dev, 애플 HIG의 SF)." },
  ],
  prompts: {
    ko: "Pretendard 가변 글꼴(woff2 하나)로 바꿔 줘. @font-face에 font-weight: 45 930 범위(파일의 굵기 축 범위)를 적고, 본문 400·버튼 550·제목 720처럼 필요한 굵기를 숫자로 써 줘. 굵기 파일을 여러 개 불러오지 마.",
    en: "Switch to the Pretendard variable font (a single woff2). Declare font-weight: 45 930 (the file's weight-axis range) in @font-face and use numeric weights such as 400 for body, 550 for buttons, 720 for headings — don't load multiple weight files.",
    wrong: [
      { text: "font-variation-settings: 'wght' 550", why: "MDN: 등록 축은 가능하면 font-weight 같은 원래 속성으로 정하고, font-variation-settings는 다른 방법이 없는 축에만 쓴다." },
      { text: "가변 글꼴이니까 광학 크기도 되지?", slug: "optical-size", why: "글꼴에 opsz 축이 있어야 한다. 예: Pretendard 가변 글꼴은 굵기 축만 있다(이 사전이 쓰는 파일 기준)." },
    ],
  },
  anatomy: {
    markup: [
      "@font-face { font-family: X; src: url(x.woff2) format(\"woff2\"); font-weight: 100 900; } — 범위를 적으면 그 사이 굵기를 쓸 수 있다(이 사전의 설명).",
      "font-variation-settings: \"wght\" 550, \"XTRA\" 400; — 축 이름은 대소문자를 가린다: 등록 축은 소문자, 사용자 축은 대문자(MDN).",
    ],
    aria: ["가변 글꼴이라도 접근성 기준은 결과 모양으로 본다 — 아주 가는 굵기는 읽기 어렵다(MDN font-weight)."],
    keyboard: ["글꼴 형식이라 키보드 동작은 바뀌지 않는다."],
  },
  sources: [
    { title: "MDN — Variable fonts guide", url: "https://developer.mozilla.org/en-US/docs/Web/CSS/Guides/Fonts/Variable_fonts" },
    { title: "web.dev — Introduction to variable fonts on the web", url: "https://web.dev/articles/variable-fonts" },
    { title: "web.dev — Learn Responsive Design: Typography (Variable fonts)", url: "https://web.dev/learn/design/typography" },
    { title: "Apple HIG — Typography", url: "https://developer.apple.com/design/human-interface-guidelines/typography" },
    { title: "Material Design 3 — Fonts (Roboto Flex)", url: "https://m3.material.io/styles/typography/fonts" },
    { title: "CSS-Tricks — Getting the Most Out of Variable Fonts on Google Fonts", url: "https://css-tricks.com/getting-the-most-out-of-variable-fonts-on-google-fonts/" },
  ],
};

export default term;
