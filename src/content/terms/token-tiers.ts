import type { Term } from "../schema";

const term: Term = {
  slug: "token-tiers",
  nameKo: "토큰 계층",
  nameEn: "Token tiers",
  category: "style",
  subcategory: "tokens-theme",
  aliases: ["토큰 계층", "토큰 단계", "전역 토큰", "별칭 토큰", "시스템 토큰", "컴포넌트 토큰", "token tiers", "token layers", "global tokens", "alias tokens", "reference tokens", "system tokens", "component tokens"],
  tagline: "원시 값 → 쓰임 → 부품으로 토큰을 층층이",
  summary:
    "디자인 토큰을 원시 값을 담는 층과 쓰임(뜻)을 붙이는 층으로 나눠, 위 층이 아래 층을 가리키게 한 구조. 머티리얼 3는 세 갈래를 둔다: reference 토큰(쓸 수 있는 모든 값), system 토큰(테마나 맥락에 맞게 디자인 언어를 체계화하는 결정 — '테마가 일어나는 곳'으로, 라이트·다크에 따라 다른 reference 토큰을 가리킨다), component 토큰(버튼 아이콘 색처럼 컴포넌트 요소에 배정된 속성). 플루언트는 두 층을 쓴다: 전역(global) 토큰은 맥락과 상관없이 hex 같은 원시 값을 저장하고, 별칭(alias) 토큰은 그 값에 뜻을 더한다. 층의 수와 이름이 출처마다 다르다 — 아래 표.",
  table: {
    head: ["층", "머티리얼 3", "플루언트"],
    rows: [
      ["원시 값", "reference (md.ref…) — 모든 값", "global — 맥락 없는 원시 값(hex 등)"],
      ["쓰임·뜻", "system (md.sys…) — 테마가 일어나는 곳", "alias — 값에 뜻을 더함"],
      ["부품", "component (md.comp…) — 컴포넌트 요소별 (머티리얼 3 표시: in development)", "(층 없음)"],
    ],
  },
  usage: [
    "머티리얼 3: system 토큰은 되도록 고정 값이 아니라 reference 토큰을, component 토큰은 hex 같은 고정 값 대신 system이나 reference 토큰을 가리킨다.",
    "다크 모드는 쓰임 층이 가리키는 원시 값만 바꿔 만든다(머티리얼 3: system 토큰이 테마에 따라 다른 reference를 가리킨다).",
    "머티리얼 3: 세 층이 있으면 결정을 전체에 바꾸거나 컴포넌트 하나에만 바꿀 수 있다.",
  ],
  confusables: [
    { slug: "design-tokens", diff: "디자인 토큰은 이름 붙인 값 각각이고, 토큰 계층은 그 토큰들을 층으로 나눠 서로 가리키게 한 구조다." },
    { slug: "color-palette", diff: "색 팔레트는 원시 색 값의 모음으로 토큰 계층의 맨 아래(reference·global)에 해당하고, 쓰임 층이 그 색을 골라 가리킨다(이 사전의 설명)." },
  ],
  prompts: {
    ko: "토큰을 세 층으로 나눠 줘: 원시(--ref-blue-600: #2563eb), 쓰임(--sys-color-primary: var(--ref-blue-600)), 컴포넌트(--button-bg: var(--sys-color-primary)). 컴포넌트 CSS는 컴포넌트 토큰만 쓰고, 다크 모드에서는 쓰임 층만 다른 원시 값을 가리키게 해 줘.",
    en: "Split tokens into three tiers: reference (--ref-blue-600: #2563eb), system (--sys-color-primary: var(--ref-blue-600)), component (--button-bg: var(--sys-color-primary)). Component CSS uses only component tokens; dark mode only repoints the system tier.",
    wrong: [
      { text: "버튼 배경에 --ref-blue-600 바로 써 줘", why: "원시 값을 직접 쓰면 테마를 바꿀 때 컴포넌트마다 고쳐야 한다 — 머티리얼 3: 테마는 system 층에서 일어난다." },
    ],
  },
  anatomy: {
    markup: ["CSS 변수 체인: --button-bg → --sys-color-primary → --ref-blue-600 (이 사전의 설명). DTCG 초안의 별칭(alias)·중괄호 참조 문법이 이런 참조다."],
    aria: ["층을 나눠도 최종 값의 대비가 기준을 넘는지는 테마마다 확인한다(이 사전의 설명)."],
    keyboard: ["값 구조라 키보드 동작은 바뀌지 않는다."],
  },
  sources: [
    { title: "Material Design 3 — Design tokens overview (Classes of tokens)", url: "https://m3.material.io/foundations/design-tokens/overview" },
    { title: "Fluent 2 — Design tokens (Global tokens, Alias tokens)", url: "https://fluent2.microsoft.design/design-tokens" },
    { title: "Design Tokens Community Group — Design Tokens Format Module 2025.10 (Alias)", url: "https://www.designtokens.org/TR/2025.10/format/" },
  ],
};

export default term;
