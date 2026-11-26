import type { Term } from "../schema";

const term: Term = {
  slug: "design-tokens",
  nameKo: "디자인 토큰",
  nameEn: "Design tokens",
  category: "style",
  subcategory: "tokens-theme",
  aliases: ["디자인 토큰", "토큰", "스타일 토큰", "디자인 변수", "design tokens", "design token", "tokens", "style tokens", "DTCG"],
  tagline: "디자인 값에 이름을 붙여 한곳에 저장한다",
  summary:
    "색·간격·글자 크기 같은 디자인 값에 쓰임을 알 수 있는 이름을 붙여 저장한 것. 머티리얼 3는 '디자인 토큰은 디자인 시스템의 시각 스타일을 이루는 작고 다시 쓸 수 있는 디자인 결정이며, 고정된 값을 스스로 설명하는 이름으로 바꾼다'고 하고, 토큰은 코드 같은 이름(md.ref.palette.secondary90)과 값(#E8DEF8)으로 이루어진다고 쓴다. 애틀래시안은 '작고 반복되는 디자인 결정을 나타내는 이름과 값의 짝'이라 하고, 플루언트는 '픽셀과 hex 코드를 하드코딩하지 않고 색·글자·간격·높이 같은 스타일을 정하는 저장된 값'이라 한다. 디자인 토큰 커뮤니티 그룹(W3C 커뮤니티 그룹)의 형식 문서(2025.10, 최종 커뮤니티 그룹 보고서)는 토큰을 '사람이 읽을 이름과 연결된 정보, 최소한 이름/값 짝'이라 정의한다 — 단, W3C 표준은 아니라고 밝힌다.",
  usage: [
    "같은 결정을 디자인 도구와 코드에서 같은 이름으로 쓴다 — 머티리얼 3: 디자이너와 개발자가 '같은 말'을 쓰게 한다.",
    "값이 바뀌어도 이름과 쓰임은 그대로다(머티리얼 3) — 다크 모드·고대비·브랜드 테마를 토큰 값만 바꿔 만든다(애틀래시안·플루언트).",
    "USWDS 비유: 토큰은 모든 주파수가 아니라 고른 몇 개만 있는 자동차 라디오 프리셋 같은 제한된 선택지다.",
  ],
  confusables: [
    { slug: "token-tiers", diff: "디자인 토큰은 이름 붙인 값 하나하나이고, 토큰 계층은 그것을 원시 값(플루언트 global·머티리얼 3 reference), 쓰임(alias·system), 부품(머티리얼 3 component)으로 나눈 층 구조다." },
    { slug: "theme", diff: "테마는 토큰 값의 묶음 하나(라이트·다크 등)이고, 디자인 토큰은 그 값들에 붙인 이름이다 — 같은 토큰 이름에 테마마다 다른 값이 들어간다(애틀래시안)." },
    { slug: "color-role", diff: "색 역할은 색을 쓰임으로 부르는 체계이고, 디자인 토큰은 색뿐 아니라 간격·글자·높이까지 이름 붙여 저장하는 방법이다 — 머티리얼 3는 색 역할을 토큰으로 구현한다." },
  ],
  prompts: {
    ko: "흩어진 hex·px 값을 디자인 토큰으로 정리해 줘: color.text.primary, color.background.surface, space.200(16px), radius.medium(6px), font.body 같은 이름으로 tokens.json에 모으고, CSS 변수로 내보내 컴포넌트가 변수만 쓰게.",
    en: "Consolidate scattered hex and px values into design tokens — names like color.text.primary, color.background.surface, space.200 (16px), radius.medium (6px), font.body — in tokens.json, exported as CSS variables so components use only the variables.",
    wrong: [
      { text: "--blue: #0066cc 같은 변수로 정리해 줘", slug: "color-role", why: "값 이름(파랑)이라 다크 모드에서 파랑이 아닌 값을 넣으면 거짓말이 된다. 쓰임 이름(color.link)으로 — 머티리얼 3: 토큰은 어떻게·어디에 쓰는지로 이름 붙인다." },
    ],
  },
  anatomy: {
    markup: ["DTCG 형식 예: { \"color-text-primary\": { \"$type\": \"color\", \"$value\": \"#000000\" } } — 별칭(다른 토큰을 가리키는 값)·합성 토큰(글꼴+크기+행간 묶음)을 둔다(DTCG 초안)."],
    aria: ["토큰으로 대비를 한곳에서 관리하면 테마마다 대비를 확인하기 쉽다(이 사전의 설명 — 플루언트: 토큰이 충분한 색 대비를 보장하게 만들었다)."],
    keyboard: ["값 저장 방법이라 키보드 동작은 바뀌지 않는다."],
  },
  sources: [
    { title: "Material Design 3 — Design tokens overview", url: "https://m3.material.io/foundations/design-tokens/overview" },
    { title: "Atlassian Design — Design tokens explained", url: "https://atlassian.design/foundations/tokens/design-tokens" },
    { title: "Fluent 2 — Design tokens", url: "https://fluent2.microsoft.design/design-tokens" },
    { title: "Design Tokens Community Group — Design Tokens Format Module 2025.10 (Final Community Group Report)", url: "https://www.designtokens.org/TR/2025.10/format/" },
    { title: "USWDS — Design tokens", url: "https://designsystem.digital.gov/design-tokens/" },
    { title: "CSS-Tricks — What Are Design Tokens?", url: "https://css-tricks.com/what-are-design-tokens/" },
  ],
};

export default term;
