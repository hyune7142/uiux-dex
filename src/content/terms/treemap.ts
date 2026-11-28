import type { Term } from "../schema";

const term: Term = {
  slug: "treemap",
  nameKo: "트리맵",
  nameEn: "Treemap",
  category: "components",
  subcategory: "data-viz",
  aliases: ["트리맵", "트리 맵", "사각 나무 지도", "면적 분할 차트", "treemap", "tree map"],
  tagline: "넓이로 값을, 겹친 사각형으로 계층을 보이는 차트",
  summary:
    "전체를 사각형으로 나누고, 각 사각형의 넓이로 값을, 안에 다시 나눈 사각형으로 계층을 보이는 차트. DVC: 나무 그림의 계층 구조를 보이면서 범주마다 양을 넓이로 함께 나타내는 다른 방법. FT: 계층이 있는 부분-전체 관계에 쓰지만 작은 조각이 많으면 읽기 어려울 수 있다. NN/g: 계층 데이터를 크기가 다른 겹친 사각형으로 보이며, 복잡한 데이터 공간을 좁은 곳에 한눈에 담는 데 쓸모가 있다.",
  usage: [
    "예산·디스크 용량·매출 구성처럼 계층이 있는 부분-전체를 한 화면에 담을 때.",
    "작은 칸에는 이름이 들어가지 않는다 — 툴팁·데이터 표로 보완(이 사전의 체험).",
    "정확한 크기 비교보다 '어디가 큰가'를 보일 때. 정확한 비교는 막대 차트(이 사전의 설명).",
  ],
  confusables: [
    { slug: "tree-view", diff: "트리 뷰는 폴더처럼 접고 펴는 계층 목록(탐색 위젯)이다. 트리맵은 계층과 양을 사각형 넓이로 그린 차트다." },
    { slug: "pie-chart", diff: "원 차트는 한 단계의 몫만 조각 각도로 보인다. 트리맵은 넓이로, 계층까지 겹쳐 보인다." },
    { slug: "sankey-diagram", diff: "생키는 단계 사이에서 양이 어디로 흘러가는지를 띠 두께로 보인다. 트리맵은 한 시점의 계층 구성을 넓이로." },
  ],
  prompts: {
    ko: "올해 지출(인건비·마케팅·인프라와 그 세부 항목)을 트리맵으로 그려 줘. 넓이는 금액, 큰 분류마다 한 색, 세부는 같은 색 안에서 나눠. 칸이 충분히 크면 이름과 금액을 칸 안에, 칸마다 '마케팅 › 검색 광고 12억 원, 전체의 12%' 이름.",
    en: "Draw this year's spending (payroll, marketing, infrastructure and their sub-items) as a treemap: area = amount, one color per top category, sub-items split inside it. Put name and amount inside cells that are big enough, and name each cell like 'Marketing › Search ads, 12, 12% of total'.",
    wrong: [
      { text: "지출 트리 구조로 보여 줘", slug: "tree-view", why: "접고 펴는 계층 목록이 나올 수 있다. 금액을 넓이로 보이려면 '트리맵'." },
    ],
  },
  anatomy: {
    markup: ["<svg> 사각형(<rect>)을 계층대로 나눠 놓고, 칸이 크면 안에 이름·값 글(이 사전의 체험)."],
    aria: ["칸마다 '상위 › 항목 값, 전체의 몇 %' 이름(role=img). 칸 안 글은 장식으로 숨긴다(이 사전의 체험)."],
    keyboard: ["이 사전의 체험: 사각형 묶음에 Tab 한 번, ←/→로 다음 칸."],
  },
  sources: [
    { title: "Data Viz Catalogue — Treemap", url: "https://datavizcatalogue.com/methods/treemap.html" },
    { title: "FT Visual Vocabulary", url: "https://github.com/Financial-Times/chart-doctor/tree/main/visual-vocabulary" },
    { title: "Nielsen Norman Group — Dashboards: Making Charts and Graphs Easier to Understand", url: "https://www.nngroup.com/articles/dashboards-preattentive/" },
  ],
};

export default term;
