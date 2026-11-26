import type { Term } from "../schema";

const term: Term = {
  slug: "font-stack",
  nameKo: "폰트 스택",
  nameEn: "Font stack / Font fallback",
  category: "style",
  subcategory: "typography",
  aliases: ["폰트 스택", "글꼴 스택", "대체 글꼴", "글꼴 우선순위 목록", "폴백 폰트", "font stack", "font fallback", "fallback font", "font-family list"],
  tagline: "글꼴이 없을 때를 대비한 우선순위 목록",
  summary:
    "쓰고 싶은 글꼴이 없거나 어떤 글자를 지원하지 않을 때를 대비해 글꼴 이름을 우선순위대로 적은 목록. MDN 학습 문서는 '원하는 글꼴이 쓸 수 있다고 장담할 수 없으니(웹 글꼴도 실패할 수 있다) 브라우저가 고를 수 있게 여러 글꼴을 주는 것'을 폰트 스택이라 하고, 브라우저는 목록 처음부터 그 글꼴이 있는지 보고 있으면 쓴다고 설명한다. font-family는 '하나 이상의 글꼴 이름·일반 글꼴 이름의 우선순위 목록'이며, 맨 끝에 일반 글꼴 이름(serif·sans-serif 등)을 꼭 넣어 받아 줄 글꼴이 있게 하라고 한다(MDN). 머티리얼 3는 '지금 글꼴이 그 글자를 지원하지 않을 때 비슷한 글꼴로 대신하는 것'을 글꼴 대체(font fallback)라 하고 Roboto Flex → Roboto → Noto Sans 같은 순서를 예로 든다.",
  usage: [
    "웹 글꼴 → 비슷한 시스템 글꼴 → 일반 글꼴 이름 순서로 적는다(MDN).",
    "한글 웹 글꼴 뒤에는 한글을 가진 시스템 글꼴(예: Apple SD Gothic Neo, Malgun Gothic)을 두면 한글이 엉뚱한 글꼴로 섞이지 않는다(이 사전의 설명).",
    "머티리얼 3: 한 글꼴이 모든 문자(언어)를 지원하지 않을 때 대체 글꼴이 그 글자를 그린다 — 여러 문자 체계용 Noto Sans.",
  ],
  confusables: [
    { slug: "system-font", diff: "시스템 글꼴은 운영체제의 기본 글꼴 하나이고, 폰트 스택은 여러 글꼴의 우선순위 목록이다. 운영체제별 시스템 글꼴을 차례로 적은 목록이 '시스템 글꼴 스택'이다(CSS-Tricks)." },
  ],
  prompts: {
    ko: "font-family를 폰트 스택으로 정리해 줘: \"Pretendard Variable\", Pretendard, -apple-system, \"Apple SD Gothic Neo\", \"Malgun Gothic\", system-ui, sans-serif. 웹 글꼴이 늦게 오거나 실패해도 한글이 시스템 고딕으로 보이게.",
    en: "Set font-family as a font stack: \"Pretendard Variable\", Pretendard, -apple-system, \"Apple SD Gothic Neo\", \"Malgun Gothic\", system-ui, sans-serif, so Korean falls back to a system sans if the web font is slow or fails.",
    wrong: [
      { text: "font-family: Pretendard 하나만", why: "웹 글꼴이 실패하면 브라우저 기본 글꼴(흔히 세리프)로 보인다. MDN: 끝에 일반 글꼴 이름을 꼭 넣는다." },
    ],
  },
  anatomy: {
    markup: ["font-family: \"웹 글꼴\", \"시스템 글꼴\", 일반이름; — 쉼표로 나누고, 이름에 빈칸이 있으면 따옴표(MDN)."],
    aria: ["대체 글꼴은 글자 폭이 달라 줄 바꿈이 바뀔 수 있다 — 비슷한 크기의 글꼴을 고른다(이 사전의 설명)."],
    keyboard: ["글꼴 목록이라 키보드 동작은 바뀌지 않는다."],
  },
  sources: [
    { title: "MDN — Fundamental text and font styling (Font stacks)", url: "https://developer.mozilla.org/en-US/docs/Learn_web_development/Core/Text_styling/Fundamentals" },
    { title: "MDN — font-family", url: "https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/font-family" },
    { title: "Material Design 3 — Fonts (Fallback protection)", url: "https://m3.material.io/styles/typography/fonts" },
    { title: "CSS-Tricks — System Font Stack", url: "https://css-tricks.com/snippets/css/system-font-stack/" },
  ],
};

export default term;
