import type { Term } from "../schema";

const term: Term = {
  slug: "dark-mode",
  nameKo: "다크 모드",
  nameEn: "Dark mode",
  category: "style",
  subcategory: "tokens-theme",
  aliases: ["다크 모드", "어두운 테마", "야간 모드", "다크 테마", "라이트 모드", "dark mode", "dark theme", "light mode", "prefers-color-scheme", "color-scheme", "contrast polarity"],
  tagline: "어두운 바탕에 밝은 글자로 바꾸는 색 구성",
  summary:
    "앱·웹의 색 구성을 밝은 바탕에서 어두운 바탕(밝은 글자)으로 바꾸는 것. IxDF는 '애플리케이션이나 웹사이트의 색 구성을 밝은 것에서 어두운 것으로 바꾸는 기능'이라 하고, 애플 HIG는 '어두운 팔레트로 어두운 환경에서 편하게 보게 하는 시스템 전체의 모습 설정'이라 한다. NN/g는 '대비 극성'으로 설명한다 — 밝은 바탕의 어두운 글자는 양(positive) 극성(라이트 모드), 어두운 바탕의 밝은 글자는 음(negative) 극성(다크 모드) — 정상 시력에서는 라이트 모드의 시각 수행이 더 좋은 경향이고 백내장 등 일부는 다크 모드가 더 나을 수 있다고 한다. 웹에서는 prefers-color-scheme으로 사용자가 운영체제·브라우저에서 고른 밝은·어두운 테마를 알아내고(MDN), color-scheme 속성으로 스크롤바·폼 컨트롤 같은 브라우저 UI 색까지 맞춘다(MDN).",
  usage: [
    "애플 HIG: 다크 모드 색은 라이트 색을 꼭 뒤집은 것이 아니다. 대비는 최소 4.5:1, 직접 만든 색은 특히 작은 글자에서 7:1을 목표로.",
    "애플 HIG: 앱 전용 모습 설정을 따로 두지 말라 — 사람들이 설정을 두 곳에서 바꿔야 하고, 시스템 설정에 반응하지 않으면 앱이 고장 났다고 생각할 수 있다. CSS-Tricks는 웹에서 시스템 설정을 덮어쓰는 바꾸기 단추를 만드는 법을 다룬다 — 출처마다 다르다.",
    "다크에서는 높은 면일수록 밝게(애틀래시안 엘리베이션·카본 층 모델) — 엘리베이션·표면 항목.",
    "web.dev: meta theme-color로 브라우저 UI 색도 맞출 수 있다.",
  ],
  confusables: [
    { slug: "theme", diff: "테마는 값 묶음을 바꾸는 방법 전체이고, 다크 모드는 그중 어두운 색 구성 하나다(애틀래시안: 다크 모드는 테마의 예)." },
    { slug: "high-contrast-mode", diff: "다크 모드는 바탕을 어둡게 바꾸는 것이고 대비를 높이는 것과는 다르다 — 애플 HIG는 라이트·다크 각각에 고대비 변형을 따로 두라고 한다." },
    { slug: "inverse-color", diff: "인버스 색은 툴팁처럼 일부 요소만 주변과 반대 밝기로 두는 것이고, 다크 모드는 화면 전체의 색 구성을 바꾸는 것이다." },
  ],
  prompts: {
    ko: "다크 모드를 지원해 줘: 기본은 @media (prefers-color-scheme: dark)를 따르고, :root에 color-scheme: light dark를 둬서 스크롤바·폼 컨트롤도 맞게. 색은 토큰 값만 바꾸고(라이트를 뒤집지 말고 따로 고르기), 글자 대비는 다크에서도 4.5:1 이상. 바꾸기 단추를 둔다면 고른 값을 기억하되 '시스템 따르기'를 기본으로.",
    en: "Support dark mode: follow @media (prefers-color-scheme: dark) by default, set color-scheme: light dark on :root so scrollbars and form controls match, swap only token values (choose dark colors rather than inverting), keep text at 4.5:1 in dark. If you add a toggle, remember the choice but default to 'follow system'.",
    wrong: [
      { text: "다크 모드는 filter: invert(1)로", slug: "css-filter", why: "사진·그림자까지 뒤집혀 이상해진다. 애플 HIG: 다크 색은 라이트 색을 뒤집은 것이 아니다 — 값을 따로 고른다." },
    ],
  },
  anatomy: {
    markup: [
      "@media (prefers-color-scheme: dark) { :root { --bg: #111; --ink: #f5f5f7; } } — MDN: light는 밝은 테마를 원하거나 따로 고르지 않음, dark는 어두운 테마를 원함.",
      ":root { color-scheme: light dark; } — MDN: 캔버스·스크롤바·폼 컨트롤 같은 브라우저 UI 기본 색을 바꾸고, 나머지 요소는 prefers-color-scheme으로 직접 맞춘다.",
    ],
    aria: ["NN/g: 정상 시력에서는 라이트 모드가 더 나은 경향이고 일부 시각 장애에서는 다크가 나을 수 있다 — 한쪽을 강요하지 않고 사용자 설정을 따른다(이 사전의 설명)."],
    keyboard: ["모드 바꾸기 단추는 키보드로 누를 수 있게, 지금 모드를 이름으로 알린다(이 사전의 설명). 이 사전의 머리줄 단추가 그 예다."],
  },
  sources: [
    { title: "IxDF — Dark Mode", url: "https://ixdf.org/literature/topics/dark-mode" },
    { title: "Apple HIG — Dark Mode", url: "https://developer.apple.com/design/human-interface-guidelines/dark-mode" },
    { title: "NN/g — Dark Mode vs. Light Mode: Which Is Better?", url: "https://www.nngroup.com/articles/dark-mode/" },
    { title: "MDN — prefers-color-scheme", url: "https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/At-rules/@media/prefers-color-scheme" },
    { title: "MDN — color-scheme", url: "https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/color-scheme" },
    { title: "web.dev — Learn Responsive Design: Theming", url: "https://web.dev/learn/design/theming" },
    { title: "CSS-Tricks — A Complete Guide to Dark Mode on the Web", url: "https://css-tricks.com/a-complete-guide-to-dark-mode-on-the-web/" },
    { title: "Apple HIG — Color (increased contrast variants)", url: "https://developer.apple.com/design/human-interface-guidelines/color" },
  ],
};

export default term;
