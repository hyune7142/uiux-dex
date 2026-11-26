import type { Term } from "../schema";

const term: Term = {
  slug: "pour",
  nameKo: "접근성 4원칙 POUR",
  nameEn: "POUR: four principles of accessibility",
  category: "ux-principles",
  subcategory: "accessibility",
  aliases: ["접근성 4원칙", "POUR", "four principles of accessibility", "perceivable operable understandable robust"],
  tagline: "인지·조작·이해·견고 — WCAG의 뼈대",
  summary:
    "웹 콘텐츠 접근성 지침(WCAG)의 지침과 성공 기준을 묶는 네 원칙. 누구나 웹 콘텐츠를 쓰려면 콘텐츠가 인지 가능(Perceivable)·조작 가능(Operable)·이해 가능(Understandable)·견고(Robust)해야 하고, 하나라도 어기면 장애가 있는 사용자는 웹을 쓸 수 없다(W3C). 네 원칙 아래 지침 13개가 있다(WCAG 2.2). 머리글자를 따 POUR라고 부르면 외우기 쉽다(WebAIM).",
  table: {
    head: ["원칙", "W3C 정의", "W3C가 든 요구 묶음(일부)"],
    rows: [
      ["인지 가능 (Perceivable)", "정보와 UI 구성 요소를 사용자가 지각할 수 있는 방식으로 보여 줘야 한다", "그림·아이콘·버튼의 대체 텍스트, 자막, 여러 방식으로 보여 주기, 잘 보이고 들리게(대비 등)"],
      ["조작 가능 (Operable)", "UI 구성 요소와 내비게이션을 조작할 수 있어야 한다", "모든 기능을 키보드로, 충분한 시간, 발작을 일으키지 않기, 길 찾기, 키보드 밖 여러 입력 방식"],
      ["이해 가능 (Understandable)", "정보와 UI 조작을 이해할 수 있어야 한다", "읽기 쉬운 글(페이지 언어 밝히기 등), 예측 가능한 동작, 실수를 피하고 고치도록 돕기"],
      ["견고 (Robust)", "보조 기술을 포함한 여러 사용자 에이전트가 믿을 만하게 해석할 수 있어야 한다", "올바른 마크업, 표준이 아닌 컴포넌트에 이름·역할·값 주기"],
    ],
  },
  usage: [
    "WCAG 2.2에는 사용성 지침 가운데 장애가 있는 사람에게 특히 문제가 되는 것만 들어 있다(W3C).",
    "MDN은 네 원칙을 쉽게 풀어 쓴다: 하나 이상의 감각으로 지각할 수 있어야 하고, 마우스·키보드·음성 등 어떤 방식으로든 UI를 조작할 수 있어야 하며, 이해할 수 있어야 하고, 지금과 앞으로의 여러 브라우저에서 동작하도록 널리 쓰이는 웹 표준으로 만들어야 한다.",
    "WebAIM은 기법(technique)만 외우면 기술적으로는 맞아도 실제로는 쓰기 어려운 사이트가 될 수 있으니, 원칙(사람)을 중심에 두라고 쓴다.",
    "이 사전의 다른 접근성 원리 항목은 원칙별 성공 기준 하나씩이다 — 명도 대비·색에만 의존하지 않기(인지 가능), 초점 표시·최소 터치 영역(조작 가능).",
  ],
  confusables: [
    { slug: "landmarks", diff: "랜드마크 영역은 header·nav·main 같은 구역 표시로 길 찾기를 돕는 마크업 하나이고, POUR는 그런 요구 전체를 묶는 네 원칙이다(조작 가능 — 길 찾기, 견고 — 올바른 마크업)." },
    { slug: "reduced-motion", diff: "움직임 줄이기는 사용자의 움직임 설정을 존중하는 기법 하나이고, POUR는 네 원칙 전체다. W3C는 조작 가능 원칙 아래 '발작과 신체 반응을 일으키지 않기'를 둔다." },
    { slug: "color-contrast", diff: "명도 대비는 인지 가능 원칙 아래 성공 기준(1.4.3·1.4.11) 하나다." },
    { slug: "focus-visible", diff: "초점 표시는 조작 가능 원칙 아래 성공 기준(2.4.7) 하나다." },
  ],
  prompts: {
    ko: "이 회원 가입 화면을 POUR 네 원칙으로 점검해 줘. 원칙마다 지금 어긋난 곳(대체 텍스트·키보드 조작·오류 안내·이름/역할/값)을 WCAG 2.2 성공 기준 번호와 함께 표로 정리하고 고칠 방법을 적어 줘.",
    en: "Audit this sign-up screen against the four POUR principles. For each principle, list current failures (text alternatives, keyboard operation, error guidance, name/role/value) with WCAG 2.2 success-criterion numbers in a table, plus a fix for each.",
    wrong: [
      { text: "자동 검사 도구가 통과하면 접근성은 끝이야", why: "WebAIM은 기술 기준만 맞추면 '가능은 하지만 매우 어렵게' 쓰는 사이트가 될 수 있다고 쓴다. W3C도 성공 기준을 채워도 다양한 장애가 있는 사람이 늘 쓸 수 있는 것은 아니라며 사용성 시험을 권하고, 시험에 장애가 있는 사용자를 넣으라고 한다. 키보드·화면 낭독기로 직접 써 본다." },
      { text: "POUR는 장애인용 별도 화면을 만들라는 뜻이야", why: "W3C는 같은 웹 콘텐츠가 네 원칙을 지켜 누구나 쓸 수 있게 하라고 한다. 별도 화면은 원칙에 나오지 않는다." },
    ],
  },
  anatomy: {
    markup: ["UI 구성 요소가 아니라 원칙이다. 화면에서는 alt가 있는 그림, <button>·<a href> 같은 표준 요소, <html lang=\"ko\">, 라벨 붙은 입력 칸으로 나타난다."],
    aria: ["표준 요소로 만들 수 없는 컴포넌트에만 role·aria-* 로 이름·역할·값을 준다(견고)."],
    keyboard: ["마우스로 할 수 있는 모든 기능을 키보드로도 할 수 있고, 초점이 어디에도 갇히지 않는다(조작 가능, W3C)."],
  },
  sources: [
    { title: "W3C WAI — Accessibility Principles", url: "https://www.w3.org/WAI/fundamentals/accessibility-principles/" },
    { title: "W3C — Understanding WCAG 2.2: Understanding the Four Principles of Accessibility", url: "https://www.w3.org/WAI/WCAG22/Understanding/intro" },
    { title: "MDN — Understanding the Web Content Accessibility Guidelines (WCAG)", url: "https://developer.mozilla.org/en-US/docs/Web/Accessibility/Guides/Understanding_WCAG" },
    { title: "WebAIM — Constructing a POUR Website", url: "https://webaim.org/articles/pour/" },
  ],
};

export default term;
