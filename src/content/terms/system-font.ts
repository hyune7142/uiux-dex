import type { Term } from "../schema";

const term: Term = {
  slug: "system-font",
  nameKo: "시스템 글꼴",
  nameEn: "System font",
  category: "style",
  subcategory: "typography",
  aliases: ["시스템 글꼴", "시스템 폰트", "기본 글꼴", "운영체제 글꼴", "네이티브 글꼴", "system font", "system fonts", "system-ui", "native font", "SF Pro", "Segoe UI"],
  tagline: "기기에 이미 깔린 운영체제의 기본 글꼴",
  summary:
    "기기 운영체제가 자기 화면에 쓰는 기본 글꼴 — 애플의 SF, 윈도우의 Segoe UI, 안드로이드의 Roboto 같은 것. 플루언트는 Segoe UI가 대표 서체지만 '플랫폼마다 익숙하고 접근성 있는 경험을 위해 기본으로 네이티브 시스템 글꼴을 쓴다'고 한다. 애플 HIG는 SF와 New York 두 서체 가족을 제공하고, 시스템 글꼴은 Dynamic Type과 '굵은 글자' 같은 접근성 기능을 자동으로 따르며, 앱에 시스템 글꼴을 넣어 배포하지 말고 API로 가져다 쓰라고 한다. 웹에서는 CSS 일반 글꼴 이름 system-ui가 '그 플랫폼의 기본 UI 글꼴'을 가져온다(MDN).",
  usage: [
    "글꼴 파일을 내려받지 않아 빠르고, 그 운영체제의 모양과 맞는다(CSS-Tricks 'System Font Stack').",
    "web.dev: system-ui를 쓰면 글꼴 파일 없이 가변 글꼴의 이점을 얻을 수도 있다 — 시스템 글꼴 중 가변 글꼴이 늘고 있다.",
    "MDN 주의: system-ui는 UI 요소를 네이티브 앱처럼 보이게 하려는 것이지 긴 문단 조판용이 아니며, 윈도우의 기본 CJK 글꼴처럼 라틴 문자를 잘 그리지 못하는 경우가 있고 lang 속성이 글꼴 선택에 반영되지 않을 수 있다.",
    "운영체제마다 글꼴이 달라 화면이 기기마다 조금씩 다르게 보인다 — 이 사전은 그래서 Pretendard 하나로 통일했다(이 사전의 설명).",
  ],
  confusables: [
    { slug: "font-stack", diff: "시스템 글꼴은 운영체제의 기본 글꼴 하나이고, 폰트 스택은 쓸 글꼴을 우선순위대로 적은 목록이다. 운영체제마다 시스템 글꼴 이름을 차례로 적은 것이 '시스템 글꼴 스택'이다(CSS-Tricks)." },
    { slug: "variable-font", diff: "가변 글꼴은 굵기 등을 파일 하나에서 연속으로 고르는 형식이고, 시스템 글꼴은 기기에 깔린 기본 글꼴이다. 요즘 시스템 글꼴 중 가변 글꼴이 많다(web.dev, 애플 HIG의 SF)." },
  ],
  prompts: {
    ko: "관리자 화면 글꼴을 시스템 글꼴로 바꿔 줘: font-family: system-ui, -apple-system, \"Segoe UI\", Roboto, sans-serif. 웹 글꼴 파일은 불러오지 말고, 긴 안내문 영역만 따로 지정할지 알려 줘.",
    en: "Switch the admin UI to the system font: font-family: system-ui, -apple-system, \"Segoe UI\", Roboto, sans-serif. Don't load web font files, and tell me whether the long help-text area should get a separate font.",
    wrong: [
      { text: "모든 기기에서 똑같이 보이게 시스템 글꼴로", why: "시스템 글꼴은 운영체제마다 달라 기기마다 다르게 보인다. 똑같아야 하면 웹 글꼴을 묶어 쓴다." },
    ],
  },
  anatomy: {
    markup: ["font-family: system-ui, sans-serif; — 일반 글꼴 이름 system-ui(MDN). 애플 앱은 시스템 글꼴을 앱에 넣지 말고 API로 쓴다(HIG)."],
    aria: ["애플 HIG: 시스템 글꼴은 Dynamic Type과 굵은 글자 같은 접근성 기능에 자동으로 반응한다 — 사용자 지정 글꼴을 쓰면 같은 동작을 직접 갖춰야 한다."],
    keyboard: ["글꼴이라 키보드 동작은 바뀌지 않는다."],
  },
  sources: [
    { title: "Fluent 2 — Typography (Native type on every platform)", url: "https://fluent2.microsoft.design/typography" },
    { title: "Apple HIG — Typography (Using system fonts)", url: "https://developer.apple.com/design/human-interface-guidelines/typography" },
    { title: "MDN — font-family (system-ui)", url: "https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/font-family" },
    { title: "CSS-Tricks — System Font Stack", url: "https://css-tricks.com/snippets/css/system-font-stack/" },
    { title: "web.dev — Learn Responsive Design: Typography", url: "https://web.dev/learn/design/typography" },
  ],
};

export default term;
