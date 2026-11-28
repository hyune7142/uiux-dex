import type { Term } from "../schema";

const term: Term = {
  slug: "chart-tooltip",
  nameKo: "차트 툴팁(데이터 툴팁)",
  nameEn: "Chart tooltip / Data tooltip",
  category: "components",
  subcategory: "chart-parts",
  aliases: ["차트 툴팁", "데이터 툴팁", "축 툴팁", "십자선 툴팁", "값 말풍선", "chart tooltip", "data tooltip", "axis tooltip", "crosshair tooltip", "details popover"],
  tagline: "표시를 올리거나 고르면 그 점의 값을 보이는 상자",
  summary:
    "차트의 점·막대를 가리키거나 고르면 그 자리의 값과 세부를 보여 주는 작은 상자. 카본: 데이터 점의 두 축 값과 다른 관련 세부를 되풀이해 보인다. 패턴플라이: 올리면 가로축의 한 자리와 맞는 모든 데이터 점을 보여 준다. 클라우드스케이프(Details popover): 데이터 영역을 고르면 팝오버가 그 자리에 고정되어 보조 기기와 마우스가 없는 기기에서도 잘 쓰인다. 머티리얼: 휴대폰에서는 길게 눌러 차트 위에 툴팁을 띄운다.",
  kinds: {
    parent: "차트 툴팁",
    children: [
      { name: "항목 툴팁", note: "고른 점·막대 하나의 값." },
      { name: "축(십자선) 툴팁", note: "같은 가로축 자리의 모든 계열 값을 한 상자에(패턴플라이, MUI는 항목/축을 나눔)." },
      { name: "고정되는 팝오버", note: "눌러 고정 — 마우스 없이도(클라우드스케이프)." },
    ],
  },
  usage: [
    "점이 많아 레이블을 다 적을 수 없을 때 정확한 값을 필요할 때만 보인다.",
    "핵심 정보를 툴팁에만 두지 않는다 — 애플 HIG는 핵심 정보를 조작해야만 보이게 하지 말라고 하고, USWDS는 마우스로 올릴 수 있다고 가정하면 일부 사용자를 잃는다고 한다.",
    "키보드 초점·누름으로도 열고 Esc로 닫는다(이 사전의 체험, WCAG 1.4.13과 같은 생각).",
  ],
  confusables: [
    { slug: "tooltip", diff: "일반 툴팁은 버튼·아이콘에 붙는 한 줄 설명이다. 차트 툴팁은 데이터 점의 값 여러 개(계열·축 값)를 보이고, 축을 따라 묶이거나 눌러 고정된다. 라이브러리도 이름이 다르다 — MUI ChartsTooltip, 섀드씨엔 ChartTooltip." },
    { slug: "data-label", diff: "데이터 레이블은 값이 늘 보이는 글이다. 차트 툴팁은 가리키거나 고를 때만 나타난다." },
  ],
  prompts: {
    ko: "선 차트에 축 툴팁을 넣어 줘: 마우스를 올리거나 키보드(←/→)로 달을 옮기면 세로 점선(십자선)과 함께 그 달의 웹·앱·매장 값을 한 상자에. 점을 누르면 툴팁이 고정되고 Esc로 닫혀. 차트 라이브러리의 차트 전용 툴팁(ChartsTooltip·ChartTooltip)을 써 줘.",
    en: "Add an axis tooltip to the line chart: on hover or ←/→ by month, show a dashed vertical crosshair and one box listing web, app and store for that month. Clicking a point pins the tooltip; Esc closes it. Use the chart-specific tooltip component (ChartsTooltip / ChartTooltip).",
    wrong: [
      { text: "그래프에 Tooltip 컴포넌트 붙여 줘", slug: "tooltip", why: "MUI·섀드씨엔의 일반 Tooltip(버튼 설명 말풍선)이 붙어 데이터 값과 묶이지 않는다. 차트에는 ChartsTooltip·ChartTooltip." },
    ],
  },
  anatomy: {
    markup: ["차트 위에 절대 위치 상자 — 제목(범주) + 계열별 색 점·이름·값. 축 툴팁이면 세로 점선(이 사전의 체험)."],
    aria: ["툴팁 상자는 aria-hidden, 같은 값을 초점 간 표시의 이름(role=img + aria-label)으로 읽힌다(이 사전의 체험)."],
    keyboard: ["이 사전의 체험: 차트에 Tab 한 번, ←/→·↑/↓로 표시를 옮기면 툴팁이 따라간다. 누르면 고정, Esc로 닫기."],
  },
  sources: [
    { title: "Carbon Design System — Chart anatomy", url: "https://carbondesignsystem.com/data-visualization/chart-anatomy/" },
    { title: "PatternFly — Tooltip chart (docs source)", url: "https://raw.githubusercontent.com/patternfly/patternfly-org/main/packages/documentation-site/patternfly-docs/content/components/charts/tooltip-chart/tooltip-chart.md" },
    { title: "Cloudscape — Cartesian charts (usage)", url: "https://cloudscape.design/components/cartesian-chart/?tabId=usage" },
    { title: "Material Design 2 — Data visualization", url: "https://m2.material.io/design/communication/data-visualization.html" },
    { title: "ONS Service Manual — Interactive charts and animations", url: "https://service-manual.ons.gov.uk/data-visualisation/guidance/interactive-charts-and-animations" },
    { title: "U.S. Web Design System — Data visualizations", url: "https://designsystem.digital.gov/components/data-visualizations/" },
  ],
};

export default term;
