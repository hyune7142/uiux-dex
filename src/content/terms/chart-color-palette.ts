import type { Term } from "../schema";

const term: Term = {
  slug: "chart-color-palette",
  nameKo: "차트 색 팔레트",
  nameEn: "Data visualization color palette",
  category: "components",
  subcategory: "chart-parts",
  aliases: ["차트 색 팔레트", "데이터 시각화 색", "차트 색상", "범주형 색", "순차형 색", "발산형 색", "categorical palette", "sequential palette", "diverging palette", "chart colors", "data visualization colors"],
  tagline: "데이터의 성격에 맞춰 고르는 차트용 색 묶음",
  summary:
    "차트에 쓰는 색 묶음을 데이터 성격에 맞춰 고르는 체계. 카본: 범주형(질적) 팔레트는 서로 관계가 없는 이산 범주를 구별할 때 가장 좋고, 한 색 계열(순차형) 팔레트는 관계·추세 차트에 좋으며, 빨강-청록 팔레트는 온도와 자연스럽게 이어진다(발산형). 클라우드스케이프: 범주형 팔레트는 정해진 순서가 없는 질적 데이터·계열에 쓴다. GSS: 순서에 뜻이 있는 데이터는 순차형으로, 특정 요소만 색으로 강조하는 '포커스 차트'도 둔다.",
  kinds: {
    parent: "차트 색 팔레트",
    children: [
      { name: "범주형", note: "순서 없는 범주(채널·지역)를 서로 다른 색으로(카본·클라우드스케이프)." },
      { name: "순차형", note: "순서 있는 값을 한 색의 밝기로(카본 monochromatic, GSS sequential)." },
      { name: "발산형", note: "가운데 기준값 양쪽을 다른 색으로(이 사전의 설명 — 카본은 온도와 이어지는 빨강-청록 팔레트를 예로 든다)." },
      { name: "상태·심각도", note: "정상·경고·위험 같은 상태 데이터(클라우드스케이프)." },
      { name: "강조(포커스)", note: "하나만 색, 나머지는 회색(GSS focus chart)." },
    ],
  },
  table: {
    head: ["출처", "계열 수 권고"],
    rows: [
      ["클라우드스케이프", "선·막대 8개까지, 원·도넛 데이터 점 5개까지"],
      ["GSS", "기본 차트는 범주 4개를 모범으로"],
    ],
  },
  usage: [
    "데이터의 성격(순서 없음·순서 있음·기준 양쪽)을 먼저 정하고 팔레트를 고른다.",
    "색에만 기대지 않는다 — 선 모양·질감·직접 이름을 함께(색에만 의존하지 않기).",
    "라이트·다크 두 벌을 따로 두고 배경과의 대비를 확인한다(이 사전의 체험).",
  ],
  confusables: [
    { slug: "color-palette", diff: "제품 색 팔레트는 브랜드·화면 요소에 쓰는 색 단계다. 차트 색 팔레트는 데이터 값과 범주를 나타내려고 범주형·순차형·발산형으로 고르는 색." },
    { slug: "semantic-color", diff: "의미 색은 성공·경고·오류 같은 상태를 화면 전체에서 같은 색으로 알린다. 차트 색 팔레트는 데이터 계열·값을 구별하는 색(상태·심각도 팔레트는 둘이 겹친다)." },
    { slug: "heatmap", diff: "히트맵은 순차형·발산형 색으로 칸을 칠하는 차트 종류다. 차트 색 팔레트는 그 색을 고르는 체계." },
  ],
  prompts: {
    ko: "대시보드 차트 색을 정해 줘: 채널 같은 범주는 범주형 3색(파랑·주황·청록, 라이트·다크 두 벌, 배경 대비 3:1 이상), 진하기를 보일 때는 파랑 한 색의 6단계 순차형, 전달 대비 증감은 0을 가운데 둔 파랑-주황 발산형. 하나만 강조할 때는 그 계열만 색, 나머지는 회색.",
    en: "Define dashboard chart colors: a 3-color categorical palette (blue, orange, teal; light and dark sets with at least 3:1 contrast) for channels, a 6-step single-blue sequential palette for intensity, and a blue–orange diverging palette centered on 0 for month-over-month change. To focus on one series, color it and grey the rest.",
    wrong: [
      { text: "브랜드 색 팔레트로 차트 칠해 줘", slug: "color-palette", why: "브랜드 색 단계는 데이터 성격(순서·기준)을 모른다. '범주형/순차형/발산형' 중 무엇인지 말한다." },
    ],
  },
  anatomy: {
    markup: ["색을 CSS 변수(--chart-1…)로 두고 다크 모드 값을 따로(섀드씨엔, 이 사전의 체험)."],
    aria: ["색이 뜻하는 것을 범례·이름·데이터 표 글로도 준다(이 사전의 체험)."],
    keyboard: ["조작하지 않는다."],
  },
  sources: [
    { title: "Carbon Design System — Color palettes", url: "https://carbondesignsystem.com/data-visualization/color-palettes/" },
    { title: "Cloudscape — Data visualization colors", url: "https://cloudscape.design/foundation/visual-foundation/data-vis-colors/" },
    { title: "Analysis Function (GSS) — Data visualisation: colours", url: "https://analysisfunction.civilservice.gov.uk/policy-store/data-visualisation-colours-in-charts/" },
    { title: "PatternFly — Colors for charts (docs source)", url: "https://raw.githubusercontent.com/patternfly/patternfly-org/main/packages/documentation-site/patternfly-docs/content/components/charts/colors-for-charts/colors-for-charts.md" },
  ],
};

export default term;
