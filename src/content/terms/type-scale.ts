import type { Term } from "../schema";

const term: Term = {
  slug: "type-scale",
  nameKo: "타입 스케일",
  nameEn: "Type scale",
  category: "style",
  subcategory: "typography",
  aliases: ["타입 스케일", "타이포 스케일", "글자 크기 단계", "글자 크기 체계", "모듈러 스케일", "타입 램프", "type scale", "typographic scale", "type ramp", "modular scale", "font size scale"],
  tagline: "제품 전체에서 쓰는 글자 크기 단계표",
  summary:
    "제품 전체에서 쓰기로 정해 둔 글자 크기(와 행간)의 단계. 머티리얼 3는 '일관성을 위해 제품 전반에 쓰는 글자 스타일의 모음'이라 하고, Display Large부터 Label Small까지 기본 15단계와 굵기를 올린 강조 15단계를 둔다 — 한 제품이 모든 단계를 쓰지는 않는다. GOV.UK는 '모든 글자 스타일을 받치는 글자 크기와 행간의 모음'이라 하고, 새 스타일이 필요하면 스케일의 한 점에 맞추라고 한다. 단계를 정하는 방법은 출처마다 다르다: 카본은 12px에서 시작하는 식 하나로, A List Apart의 모듈러 스케일은 비율(예: 황금비 1.618)을 곱하고 나눠 만든다.",
  kinds: {
    parent: "단계를 만드는 방법",
    children: [
      { name: "표로 정한 단계 (램프)", note: "디자인 시스템이 단계마다 크기·행간을 적어 둔다 — 머티리얼 3, 플루언트 'type ramp', GOV.UK" },
      { name: "식으로 만든 단계", note: "카본: Xn = Xn-1 + {INT[(n-2)/4] + 1} × 2, y₀ = 12px → 12·14·16·18·20·24·28·32…" },
      { name: "비율로 만든 단계 (모듈러 스케일)", note: "A List Apart: '서로 뜻있게 관련된 수의 수열' — 기준 수에 비율을 곱하고 나눈다(10 × 1.618 = 16.18 …)" },
    ],
  },
  table: {
    head: ["출처", "단계", "예"],
    rows: [
      ["머티리얼 3", "기본 15 + 강조 15 (Display·Headline·Title·Body·Label × L·M·S)", "강조 단계는 굵기를 올린 것"],
      ["플루언트 2 (웹)", "Caption 2 10/14px … Body 1 14/20px … Display 68/92px", "크기/행간을 짝으로"],
      ["GOV.UK (큰 화면)", "80 · 48 · 36 · 27 · 24 · 19 · 16px", "행간은 모두 5px의 배수 — 작은 화면에선 큰 단계가 줄어든다(48 → 32px)"],
      ["카본", "12 · 14 · 16 · 18 · 20 · 24 · 28 · 32 · 36 · 42 · 48 · 54 · 60 · 68 · 76 · 84 · 92px", "식 하나로 계산"],
    ],
  },
  usage: [
    "새 글자 크기를 그때그때 만들지 말고 스케일의 단계에서 고른다(GOV.UK: 새 스타일도 스케일의 한 점에 맞춘다).",
    "GOV.UK는 화면 크기에 따라 스케일이 바뀐다 — 태블릿 중단점(640px)보다 넓으면 큰 화면 스케일.",
    "web.dev: 디자인 시스템에 타이포그래피 스케일을 넣어 두면 위계를 잡기 좋다.",
  ],
  confusables: [
    { slug: "text-style", diff: "타입 스케일은 크기 단계(숫자의 줄)이고, 텍스트 스타일은 그 한 단계에 굵기·행간·쓰임(제목·본문)까지 묶어 이름 붙인 것이다. 머티리얼 3에서는 스케일이 곧 스타일들의 모음이라 둘이 겹친다." },
    { slug: "visual-hierarchy", diff: "시각적 위계는 무엇을 먼저 보게 할지 정하는 원리이고, 타입 스케일은 그중 글자 크기 차이를 미리 정해 둔 단계표다(머티리얼 3: 역할과 크기가 분명한 위계를 만든다)." },
    { slug: "rem-font-size", diff: "rem은 타입 스케일의 단계를 적는 상대 단위다 — GOV.UK는 스케일을 px로 보여 주지만 CSS는 rem·em으로 낸다." },
    { slug: "spacing-scale", diff: "간격 스케일은 빈 공간 크기의 단계이고 타입 스케일은 글자 크기의 단계다 — 카본은 간격 스케일이 타입 스케일과 짝을 이룬다고 한다." },
    { slug: "golden-ratio", diff: "황금비(약 1.618)는 타입 스케일 단계를 만드는 비율 후보 하나다(A List Apart 모듈러 스케일)." },
  ],
  prompts: {
    ko: "본문 16px을 기준으로 비율 1.25의 타입 스케일을 만들어 줘(위로 20·25·31·39·49px, 아래로 13px). 각 단계에 행간도 짝지어 주고(본문 1.5, 큰 제목 1.2), 화면의 모든 글자 크기를 이 단계에서만 골라 줘.",
    en: "Build a type scale from a 16px base with a 1.25 ratio (20, 25, 31, 39, 49px up; 13px down). Pair each step with a line height (1.5 for body, 1.2 for large headings) and pick every font size on the screen only from these steps.",
    wrong: [
      { text: "제목은 크게, 본문은 작게", why: "몇 단계인지·얼마나 차이 나는지가 없어 화면마다 크기가 제각각이 된다. 기준 크기와 비율(또는 단계표)을 말한다." },
      { text: "텍스트 스타일 만들어 줘", slug: "text-style", why: "크기 단계뿐 아니라 굵기·행간·이름(제목·본문)까지 묶인 스타일이 나온다. 크기 체계만 원하면 '타입 스케일'." },
    ],
  },
  anatomy: {
    markup: ["CSS 변수로 단계를 둔다: --step-0: 1rem; --step-1: 1.25rem; … (이 사전의 설명). GOV.UK는 CSS를 rem·em 같은 상대 단위로 내보내 확대해도 잘 커지게 한다."],
    aria: ["크기가 커 보인다고 제목이 되지는 않는다 — 제목은 h1~h6로 마크업하고 단계는 모양만 정한다(이 사전의 설명, 애틀래시안: 올바른 제목 수준을 써라)."],
    keyboard: ["글자 크기 체계라 키보드 동작은 바뀌지 않는다."],
  },
  sources: [
    { title: "Material Design 3 — Type scale & tokens", url: "https://m3.material.io/styles/typography/type-scale-tokens" },
    { title: "GOV.UK Design System — Type scale", url: "https://design-system.service.gov.uk/styles/type-scale/" },
    { title: "Carbon Design System — Typography overview (Scale)", url: "https://carbondesignsystem.com/building-blocks/foundations/typography/overview/" },
    { title: "Fluent 2 — Typography (Type ramp)", url: "https://fluent2.microsoft.design/typography" },
    { title: "A List Apart — More Meaningful Typography (modular scale)", url: "https://alistapart.com/article/more-meaningful-typography/" },
    { title: "web.dev — Learn Responsive Design: Typography", url: "https://web.dev/learn/design/typography" },
    { title: "Carbon Design System — Spacing overview", url: "https://carbondesignsystem.com/building-blocks/foundations/spacing/overview/" },
  ],
};

export default term;
