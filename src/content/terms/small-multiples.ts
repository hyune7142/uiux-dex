import type { Term } from "../schema";

const term: Term = {
  slug: "small-multiples",
  nameKo: "작은 배수(패널 차트)",
  nameEn: "Small multiples / Facet chart",
  category: "components",
  subcategory: "chart-parts",
  aliases: ["작은 배수", "스몰 멀티플", "패널 차트", "격자 차트", "분할 차트", "small multiples", "small multiple chart", "facet chart", "panel chart", "trellis chart"],
  tagline: "같은 차트를 묶음마다 나눠 격자로 늘어놓기",
  summary:
    "같은 종류의 작은 차트를 데이터 묶음(지역·제품)마다 하나씩 그려 격자로 늘어놓는 방법. ONS: 둘 이상의 패널로 이루어지고 패널마다 같은 종류의 차트에 다른 데이터를 보이며, 패싯(facet) 차트라고도 부른다. GSS: '패널 차트'·'격자 그림(lattice plot)'이라고도 한다. EU 데이터 시각화 안내(data.europa.eu): 한 차트에 관측값·시계열을 많이 그리면 붐비므로, 같은 차트의 작은 사본들을 격자로 놓아 각자 데이터 일부를 담는다 — 비교하려면 가로·세로 척도를 같게 둔다.",
  usage: [
    "선이 네 개를 넘거나(GSS는 선 차트에 선 4개까지를 권함), 큰 계열에 작은 계열이 눌릴 때 묶음마다 나눠 본다.",
    "모든 패널의 축 척도를 같게 — 다르면 비교가 훨씬 어렵다(EU 안내).",
    "패널은 12개 이하, 논리적인 순서로(ONS). 좁은 화면에서는 두 열이나 한 열로(이 사전의 체험).",
  ],
  confusables: [
    { slug: "card-grid", diff: "카드 그리드는 서로 다른 내용의 카드를 격자로 놓는 배치다. 작은 배수는 같은 차트·같은 축을 묶음마다 되풀이해 비교하게 한다." },
    { slug: "dashboard-layout", diff: "대시보드는 서로 다른 지표·차트를 한 화면에 모은다. 작은 배수는 한 질문에 대해 같은 차트를 묶음별로 나눈 한 덩어리." },
  ],
  prompts: {
    ko: "지역(서울·부산·대구·광주)별 월 가입자를 작은 배수로 그려 줘: 같은 선 차트를 지역마다 하나씩 2열 격자로, 모든 칸의 세로축을 0~420으로 같게, 칸 위에 지역 이름. 휴대폰에서도 2열, 범례는 빼고 칸 이름으로.",
    en: "Draw monthly sign-ups by region (Seoul, Busan, Daegu, Gwangju) as small multiples: the same line chart per region in a 2-column grid, all panels sharing a 0–420 Y axis, region name above each. Keep 2 columns on phones, drop the legend in favor of panel titles.",
    wrong: [
      { text: "지역별로 선 네 개 한 차트에", slug: "line-chart", why: "선이 엉키고 작은 지역이 바닥에 눌린다. 같은 축으로 나눈 '작은 배수'." },
    ],
  },
  anatomy: {
    markup: ["<ul> 격자, 칸마다 제목 + 같은 척도의 작은 차트(이 사전의 체험)."],
    aria: ["칸마다 차트 이름에 묶음과 축 범위를 적는다 — '부산 월 가입자, 세로축 0~420'(이 사전의 체험)."],
    keyboard: ["조작하지 않는다."],
  },
  sources: [
    { title: "ONS Service Manual — Small multiple charts", url: "https://service-manual.ons.gov.uk/data-visualisation/chart-types/small-multiple-charts" },
    { title: "Analysis Function (GSS) — Data visualisation: charts", url: "https://analysisfunction.civilservice.gov.uk/policy-store/data-visualisation-charts/" },
    { title: "data.europa.eu — Data visualisation guide: Facets", url: "https://data.europa.eu/apps/data-visualisation-guide/facets" },
  ],
};

export default term;
