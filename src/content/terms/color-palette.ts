import type { Term } from "../schema";

const term: Term = {
  slug: "color-palette",
  nameKo: "색 팔레트",
  nameEn: "Color palette",
  category: "style",
  subcategory: "color",
  aliases: ["색 팔레트", "컬러 팔레트", "색상 팔레트", "색 램프", "컬러 램프", "색 단계", "틴트", "셰이드", "color palette", "colour palette", "color ramp", "color scale", "tints and shades", "color family", "grade"],
  tagline: "이 제품에 쓰기로 고른 색과 그 단계들",
  summary:
    "프로젝트·브랜드에 쓰기로 골라 둔 색의 모음. NN/g는 '특정 프로젝트·브랜드·디자인을 위해 고른 색의 범위나 묶음'이라 하고, 각 색을 일부러 넣으며 전체가 제품의 미감을 보여 준다고 쓴다. 디자인 시스템에서는 색마다 밝기 단계를 둔다: GOV.UK 웹 팔레트는 색 묶음마다 '기본' 색, 틴트(더 밝은 변형), 셰이드(더 어두운 변형)를 두고, USWDS는 같은 색조의 색 무리(color family)를 그레이드(grade, 0=순백 ~ 100=순흑)로 나눈다. 애틀래시안은 중립색의 단계를 색 램프(color ramp)라 부르고(라이트용·다크용 램프), 플루언트는 neutral·shared·brand 세 팔레트를 둔다.",
  table: {
    head: ["몇 색으로 시작할까", "출처"],
    rows: [
      ["세 가지 색으로 제한 — 색이 적을수록 시각적 위계와 대비가 강해진다", "NN/g"],
      ["핵심 색 3~5개 — 주 동작용 주색, 강조용 보조색, 구조용 중립색 범위", "IxDF"],
    ],
  },
  usage: [
    "NN/g의 순서: 배색(색 조화)을 하나 고르고 색을 바꿔 보며 다듬는다 — 처음이면 단색 배색이 가장 쉽다. 브랜드 색 지침이 있으면 따른다.",
    "단계를 만들어 두면 같은 색의 연한 바탕·진한 글자 짝을 쉽게 고른다. USWDS는 그레이드가 색 무리 사이에서 같은 밝기가 되게 맞춰, 그레이드 차('매직 넘버') 50 이상이면 AA 대비가 된다고 쓴다.",
    "팔레트는 재료이고, 어디에 쓸지는 색 역할로 정한다(카본: 테마가 값을, 토큰이 역할을 정한다).",
    "차트에 쓰는 색은 데이터 성격에 따라 범주형·순차형·발산형으로 따로 고른다 — 차트 색 팔레트(T-18).",
  ],
  confusables: [
    { slug: "color-picker", diff: "색상 선택기는 사용자가 색을 고르는 입력 UI다(별칭 '팔레트'는 그 견본 칸을 가리킨다). 색 팔레트는 디자이너가 제품에 쓰기로 정한 색 모음이다." },
    { slug: "color-harmony", diff: "배색(색 조화)은 어떤 색들이 잘 어울리는지의 관계(보색·유사색 등)이고, 색 팔레트는 그 관계로 골라 실제로 쓰기로 정한 색 묶음이다 — NN/g는 배색을 '팔레트의 밑그림'이라 한다." },
    { slug: "color-role", diff: "색 팔레트는 고를 수 있는 색과 단계(재료)이고, 색 역할은 그중 무엇을 배경·글자·주 동작에 쓸지 정한 이름표다." },
    { slug: "hsl", diff: "HSL은 색 하나를 색조·채도·명도로 적는 방법이고, 색 팔레트는 색의 모음이다. 같은 색조에서 명도만 바꾸면 팔레트의 단계를 만들 수 있다(이 사전의 설명)." },
    { slug: "token-tiers", diff: "토큰 계층의 맨 아래(reference·global)가 원시 색 값 모음, 곧 팔레트에 해당하고 쓰임 층이 그 색을 가리킨다(이 사전의 설명)." },
    { slug: "chart-color-palette", diff: "차트 색 팔레트는 데이터 값과 범주를 나타내려고 범주형·순차형·발산형으로 고르는 색이다. 색 팔레트는 브랜드·화면 요소의 색 단계." },
  ],
  prompts: {
    ko: "색 팔레트를 만들어 줘: 주색(파랑) 하나와 중립 회색, 각각 50~900의 10단계. 각 단계에 hex를 적고, 흰 바탕 위에서 4.5:1을 넘는 첫 단계를 표시해 줘. 핵심 색은 3개를 넘기지 마.",
    en: "Build a color palette: one primary blue and a neutral gray, each with 10 steps (50–900) and hex values. Mark the first step that reaches 4.5:1 on white. Keep to three core colors at most.",
    wrong: [
      { text: "팔레트 넣어 줘", slug: "color-picker", why: "화면에 색을 고르는 견본 칸(색상 선택기)을 만들 수 있다. 제품의 색 체계를 원하면 '색 팔레트(색 램프)를 정해 줘'라고 말한다." },
      { text: "예쁜 색 여러 개 골라 줘", why: "색이 많을수록 위계가 흐려진다(NN/g: 세 가지로 제한). 몇 색인지와 단계를 말한다." },
    ],
  },
  anatomy: {
    markup: ["이 사전의 설명: 팔레트 값은 --blue-50 … --blue-900처럼 값의 이름으로 두고, 컴포넌트는 역할 변수(--color-primary)가 그 값을 가리키게 한다(플루언트: 전역 토큰은 맥락 없는 값, 별칭 토큰이 맥락을 준다)."],
    aria: ["팔레트를 정할 때 단계마다 흰색·검정 위 대비를 적어 두면 접근성 있는 짝을 고르기 쉽다(USWDS 매직 넘버: 그레이드 차 40+는 큰 글자 AA, 50+는 AA, 70+는 AAA)."],
    keyboard: ["색 체계라 키보드 동작은 바뀌지 않는다."],
  },
  sources: [
    { title: "NN/g — Using Color to Enhance Your Design", url: "https://www.nngroup.com/articles/color-enhance-design/" },
    { title: "IxDF — Color", url: "https://ixdf.org/literature/topics/color" },
    { title: "GOV.UK Design System — Colour (web palette)", url: "https://design-system.service.gov.uk/styles/colour/" },
    { title: "USWDS — Using color (color family, grade)", url: "https://designsystem.digital.gov/design-tokens/color/overview/" },
    { title: "Atlassian Design — Color (color ramp)", url: "https://atlassian.design/foundations/color" },
    { title: "Carbon Design System — Color overview (themes, tokens)", url: "https://carbondesignsystem.com/building-blocks/foundations/color/overview/" },
    { title: "Fluent 2 — Color (Fluent palettes)", url: "https://fluent2.microsoft.design/color" },
  ],
};

export default term;
