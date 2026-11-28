import type { Term } from "../schema";

const term: Term = {
  slug: "text-style",
  nameKo: "텍스트 스타일",
  nameEn: "Text style / Type role",
  category: "style",
  subcategory: "typography",
  aliases: ["텍스트 스타일", "글자 스타일", "글자 역할", "타이포 역할", "타입 롤", "글꼴 스타일 묶음", "text style", "text styles", "type role", "type roles", "typography tokens", "type style", "Typography component"],
  tagline: "크기·굵기·행간을 묶어 쓰임으로 이름 붙인 것",
  summary:
    "글자 크기·굵기·행간 같은 값을 한 묶음으로 정하고 '제목', '본문'처럼 쓰임의 이름을 붙인 것. 애플 HIG는 '텍스트 스타일은 글자 크기마다 굵기·포인트 크기·행간 값의 조합을 정한다'고 하며, 예로 body 스타일은 여러 줄을 편하게 읽게 하고 headline 스타일은 제목을 주변 내용과 구분하게 한다고 쓴다. 머티리얼 3는 스타일을 쓰임을 나타내는 다섯 역할 — display·headline·title·label·body — 로 나누고 역할마다 large·medium·small 세 크기를 둔다. 애틀래시안은 텍스트 스타일과 타이포그래피 토큰이 글꼴·크기·행간 같은 값으로 이루어지며, 디자인에서는 텍스트 스타일, 코드에서는 토큰으로 쓴다고 한다.",
  table: {
    head: ["출처", "스타일(역할) 이름", "묶는 값"],
    rows: [
      ["애플 HIG", "body · headline 등 (본문 예로 든 두 가지)", "굵기 + 포인트 크기 + 행간, 시스템 스타일은 Dynamic Type을 따른다"],
      ["머티리얼 3", "display · headline · title · label · body × large·medium·small", "글꼴 · 행간 · 크기 · 자간(tracking) · 굵기 각각 토큰"],
      ["애틀래시안", "heading · body · code (+ metric)", "글꼴 · 크기 · 행간"],
      ["플루언트 2 (웹)", "Caption · Body · Subtitle · Title · Large Title · Display", "굵기 + 크기/행간"],
    ],
  },
  usage: [
    "글자를 놓을 때 크기·굵기를 따로 고르지 말고 쓰임에 맞는 스타일 하나를 고른다(애틀래시안: 디자인은 스타일, 코드는 토큰·컴포넌트).",
    "머티리얼 3: label은 버튼·탭 같은 컴포넌트 안의 작은 글자, body는 긴 글, display는 화면에서 가장 큰 짧은 글자처럼 역할 이름이 쓸 곳을 알려 준다.",
    "애플 HIG: bold 같은 특성(trait)으로 스타일 안에서 위계를 한 단계 더 만들고, 넓은 단이나 긴 글은 행간을 넓게(loose leading) 할 수 있다.",
  ],
  confusables: [
    { slug: "type-scale", diff: "타입 스케일은 크기 단계의 줄이고, 텍스트 스타일은 그 단계에 굵기·행간·이름까지 묶은 것이다." },
    { slug: "line-height", diff: "행간은 텍스트 스타일을 이루는 값 하나다. 애플 HIG의 텍스트 스타일은 굵기·크기·행간 세 값을 함께 정한다." },
    { slug: "prose", diff: "프로즈는 긴 글 안의 기본 HTML 요소에 글자 역할들을 자동으로 입히는 구역이고, 텍스트 스타일은 그 역할 하나하나의 묶음이다." },
  ],
  prompts: {
    ko: "텍스트 스타일 5가지를 CSS 클래스로 정리해 줘: display(40px/1.2/700), title(22px/1.3/600), body(16px/1.5/400), label(14px/1.4/500, 버튼·탭 글자), caption(12px/1.4/400). 화면의 글자는 이 클래스만 쓰고 크기·굵기를 따로 적지 마.",
    en: "Define five text styles as CSS classes: display (40px/1.2/700), title (22px/1.3/600), body (16px/1.5/400), label (14px/1.4/500, for buttons and tabs), caption (12px/1.4/400). Use only these classes for text — no ad-hoc sizes or weights.",
    wrong: [
      { text: "제목은 h1 크기로 해 줘", why: "브라우저 기본 h1 모양이 나와 다른 화면과 어긋난다. 제목 수준(h1)과 모양(텍스트 스타일 'title')을 나눠 말한다(이 사전의 설명)." },
      { text: "글자 크기 단계 만들어 줘", slug: "type-scale", why: "크기만 나오고 굵기·행간·쓰임 이름은 빠진다. 묶음이 필요하면 '텍스트 스타일'." },
    ],
  },
  anatomy: {
    markup: ["CSS: .text-body { font: 400 1rem/1.5 var(--font-sans); } 처럼 font 단축 속성이나 변수 묶음으로 둔다(이 사전의 설명). 애플은 시스템 텍스트 스타일을 쓰면 Dynamic Type 크기 조절을 따른다고 한다."],
    aria: ["모양(스타일)과 의미(제목 수준)는 따로다 — 제목은 h1~h6로 마크업한다(애틀래시안: 올바른 제목 수준을 써라)."],
    keyboard: ["글자 묶음이라 키보드 동작은 바뀌지 않는다."],
  },
  sources: [
    { title: "Apple HIG — Typography (text styles)", url: "https://developer.apple.com/design/human-interface-guidelines/typography" },
    { title: "Material Design 3 — Applying type (roles)", url: "https://m3.material.io/styles/typography/applying-type" },
    { title: "Atlassian Design — Typography (Text styles and tokens)", url: "https://atlassian.design/foundations/typography" },
    { title: "Fluent 2 — Typography (Type ramp)", url: "https://fluent2.microsoft.design/typography" },
  ],
};

export default term;
