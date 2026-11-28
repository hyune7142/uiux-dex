import type { Term } from "../schema";

const term: Term = {
  slug: "chart-zoom",
  nameKo: "확대·이동(브러시)",
  nameEn: "Zoom and pan / Brush",
  category: "components",
  subcategory: "chart-parts",
  aliases: ["차트 확대", "차트 확대 이동", "브러시", "줌 바", "구간 선택 막대", "zoom and pan", "brush", "zoom bar", "chart zoom", "range selector"],
  tagline: "긴 데이터에서 볼 구간을 골라 크게 보는 장치",
  summary:
    "긴 시간축 데이터에서 볼 구간을 골라 확대하고 옆으로 옮겨 보는 장치. 머티리얼: 확대·이동은 사용자가 데이터를 얼마나 가까이 살피고 차트를 탐색하는지에 영향을 주는 흔한 차트 상호작용이다. 패턴플라이: 브러시와 확대 속성으로 영역·막대·선·쌓기 차트의 한 부분을 크게 보며, 끌어서 확대할 구간에 창을 만든다. 카본은 차트 구성에 확대 막대(Zoom bar)를 둔다.",
  usage: [
    "1년·수천 개 점처럼 한 화면에 다 그리면 뭉개지는 시계열에서 구간을 골라 볼 때.",
    "작은 전체 그림(브러시) 위에 지금 보는 창을 표시해 어디를 확대했는지 잃지 않게(이 사전의 체험).",
    "끌기만으로 하지 않는다 — 시작·끝 입력이나 버튼으로도 고르게(WCAG 2.5.7과 같은 생각, 이 사전의 체험). '전체 보기'로 되돌린다.",
  ],
  confusables: [
    { slug: "range-slider", diff: "범위 슬라이더는 값 범위(가격 등)를 고르는 입력이다. 브러시는 차트의 볼 구간을 고르는 장치로, 손잡이 뒤에 작은 전체 그림이 있다." },
    { slug: "drill-down", diff: "드릴다운은 한 단계 아래 데이터(분기→달)로 내려간다. 확대·이동은 같은 단계의 데이터에서 구간만 좁혀 본다." },
  ],
  prompts: {
    ko: "1년치 월 가입자 선 차트 아래에 브러시를 넣어 줘: 연한 작은 전체 선 그림 위에 지금 보는 구간 창, 시작·끝 범위 입력 두 개(키보드 ←/→), '전체 보기' 단추. 위 차트 부제에 '3월~8월 보는 중'처럼 구간을 적어 줘.",
    en: "Add a brush below the 12-month sign-ups line chart: a faint mini overview with the current window highlighted, two range inputs for start and end (keyboard ←/→), and a 'Show all' button. Put the visible range like 'Mar–Aug' in the chart subtitle.",
    wrong: [
      { text: "차트에 범위 슬라이더 붙여 줘", slug: "range-slider", why: "값을 거르는 입력 슬라이더가 따로 나올 수 있다. 볼 구간을 고르는 차트 부품은 '브러시(확대·이동)'." },
    ],
  },
  anatomy: {
    markup: ["주 차트 + 아래 작은 전체 그림과 창 + 시작·끝 <input type=\"range\"> + 전체 보기 단추(이 사전의 체험)."],
    aria: ["범위 입력마다 이름('시작 3월'), 차트 이름에 보는 구간(이 사전의 체험)."],
    keyboard: ["이 사전의 체험: 범위 입력에서 ←/→로 한 달씩, Home/End로 끝까지."],
  },
  sources: [
    { title: "Material Design 2 — Data visualization", url: "https://m2.material.io/design/communication/data-visualization.html" },
    { title: "PatternFly — Chart guidelines (docs source)", url: "https://raw.githubusercontent.com/patternfly/patternfly-org/main/packages/documentation-site/patternfly-docs/content/components/charts/about/charts-guidelines.md" },
    { title: "Carbon Design System — Chart anatomy", url: "https://carbondesignsystem.com/data-visualization/chart-anatomy/" },
  ],
};

export default term;
