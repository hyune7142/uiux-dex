import type { Term } from "../schema";

const term: Term = {
  slug: "circular-progress",
  nameKo: "원형 진행 표시",
  nameEn: "Circular progress indicator",
  category: "components",
  subcategory: "feedback",
  aliases: ["원형 진행 표시기", "원형 프로그레스", "원 진행률", "도넛 진행률", "퍼센트 원", "진행 링", "circular progress", "circular progress indicator", "progress ring", "progress circle", "radial progress"],
  tagline: "고리가 채워지며 '몇 %' 됐는지 보여 주는 원",
  summary:
    "원 테두리(고리)가 시계 방향으로 채워지며 일이 얼마나 됐는지 보여 주는 진행 표시. 머티리얼 3은 진행 표시를 막대형·원형으로 나누고, 각각 '확정(determinate) — 얼마나 됐는지 앎'과 '불확정(indeterminate) — 끝을 모름'을 둔다. 스피너는 원형의 불확정 모양과 같다 — 그래서 이 사전에서 원형 진행 표시는 '채워지는 비율이 있는 원'을 말한다. 좁은 자리(버튼 안·카드 귀퉁이·업로드 썸네일 위)에 막대 대신 쓰고, 가운데에 '64%' 글을 넣기도 한다.",
  usage: [
    "업로드·다운로드·설치처럼 진행 비율을 아는 일을 좁은 자리에 보여 줄 때.",
    "비율을 모르면 고리가 도는 불확정 모양(=스피너)으로 시작했다가 알게 되면 확정으로 바꾼다.",
    "가운데 % 글이나 옆의 '3 / 5개'처럼 숫자를 함께 둬 색 고리만으로 읽게 하지 않는다.",
    "패턴플라이는 사용률 지표 하나를 보이는 도넛을 '도넛 사용률 차트(donut utilization chart)'로 따로 둔다 — 여러 범주의 몫을 나누는 도넛 차트와 구별.",
  ],
  confusables: [
    { slug: "spinner", diff: "스피너는 끝을 모를 때 도는 원(불확정)이다. 원형 진행 표시는 고리가 0→100%로 채워져 얼마나 남았는지 알려 준다(확정)." },
    { slug: "progress-bar", diff: "진행 막대는 같은 정보를 가로 막대로 보여 줘 폭이 넓은 자리에 맞다. 원형은 좁은 정사각형 자리(버튼·썸네일 위)에 맞다." },
    { slug: "meter", diff: "미터는 진행률이 아니라 범위 안의 지금 값을 보인다. 둥근 계기판 모양이어도 진행이 아니면 미터다(APG 정의)." },
    { slug: "pie-chart", diff: "도넛 차트는 전체를 여러 범주로 나눈 몫을 조각으로 보인다. 원형 진행 표시는 작업 하나의 진행률을 링 하나로 보인다." },
  ],
  prompts: {
    ko: "사진 업로드 썸네일 위에 원형 진행 표시를 얹어 줘. 지름 40px 고리가 0→100%로 시계 방향 채워지고 가운데에 '64%'. role=\"progressbar\" aria-valuemin=0 aria-valuemax=100 aria-valuenow, aria-label=\"사진 올리는 중\". 비율을 모르는 처음 1초는 도는 모양(aria-valuenow 없음)으로.",
    en: "Overlay a circular progress indicator on the photo upload thumbnail: a 40px ring that fills clockwise from 0 to 100% with '64%' in the centre. role=\"progressbar\" with aria-valuemin=0, aria-valuemax=100, aria-valuenow and aria-label=\"Uploading photo\". For the first second, before the size is known, show the indeterminate spinning form (no aria-valuenow).",
    wrong: [
      { text: "업로드 중에 로딩 돌려 줘", slug: "spinner", why: "끝없이 도는 스피너가 나와 얼마나 남았는지 모른다. 비율을 보이려면 '원형 진행 표시(확정)'." },
      { text: "업로드 진행률 보여 줘", slug: "progress-bar", why: "가로 막대가 나와 썸네일 같은 좁은 자리에 안 들어간다. 원 모양이면 그렇게 말한다." },
    ],
  },
  anatomy: {
    markup: [
      "<svg> 원 두 개: 옅은 바탕 고리 + 진행 고리(stroke-dasharray/dashoffset로 비율만큼). 가운데 % 글.",
      "네이티브 <progress>는 막대 모양이라, 원형은 role=\"progressbar\"를 단 요소로 만든다.",
    ],
    aria: [
      "role=\"progressbar\" + aria-valuenow·valuemin·valuemax, 이름은 aria-label. 불확정이면 aria-valuenow를 뺀다.",
      "끝나면 '다 올렸어요'를 role=\"status\"로 알린다. 매 %를 읽게 하지 않는다.",
    ],
    keyboard: ["키 조작은 없다(보여 주기만). 옆의 '취소' 버튼은 Tab으로 닿게."],
  },
  sources: [
    { title: "Material Design 3 — Progress indicators", url: "https://m3.material.io/components/progress-indicators/overview" },
    { title: "MDN — ARIA: progressbar role", url: "https://developer.mozilla.org/en-US/docs/Web/Accessibility/ARIA/Reference/Roles/progressbar_role" },
    { title: "Apple HIG — Progress indicators", url: "https://developer.apple.com/design/human-interface-guidelines/progress-indicators" },
    { title: "PatternFly — Donut utilization chart (docs source)", url: "https://raw.githubusercontent.com/patternfly/patternfly-org/main/packages/documentation-site/patternfly-docs/content/components/charts/donut-utilization-chart/donut-utilization-chart.md" },
  ],
};

export default term;
