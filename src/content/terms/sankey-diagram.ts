import type { Term } from "../schema";

const term: Term = {
  slug: "sankey-diagram",
  nameKo: "생키 다이어그램",
  nameEn: "Sankey diagram",
  category: "components",
  subcategory: "data-viz",
  aliases: ["생키 다이어그램", "생키 차트", "산키 다이어그램", "흐름 다이어그램", "sankey diagram", "sankey chart", "river plot", "flow diagram", "alluvial diagram", "얼루비얼 다이어그램"],
  tagline: "흐름의 양을 띠 두께로 보이는 단계 사이 그림",
  summary:
    "한 단계에서 다음 단계로 무엇이 얼마나 흘러가는지를 띠의 두께로 보이는 그림. 카본(Flow charts): 얼루비얼(Alluvial) 또는 생키 다이어그램은 데이터의 두 지표와 레코드가 그 사이에 어떻게 나뉘는지를 보여 상관을 드러내는 흐름 그림이다. DVC: 흐름과 그 양을 서로 비례하게 보이며, 화살표·선의 두께가 크기나 양을 나타낸다. 에너지·돈·물자처럼 닫힌 체계나 과정의 흐름을 나타낼 때 흔히 쓰고, 흐름은 단계마다 합쳐지거나 갈라질 수 있다. FT(river plot이라고도 함): 한 상태에서 다른 상태로의 흐름 변화를 보이며, 복잡한 과정의 결과를 따라가기 좋다.",
  usage: [
    "방문 경로 → 결과(가입·이탈), 예산 출처 → 쓰임처럼 단계 사이 흐름의 양을 볼 때.",
    "단계와 노드가 많으면 띠가 엉킨다 — 두세 단계, 노드 몇 개로(이 사전의 설명).",
    "띠 하나하나에 '검색 → 가입: 200명' 같은 이름과 데이터 표를 준다(이 사전의 체험).",
  ],
  confusables: [
    { slug: "treemap", diff: "트리맵은 한 시점의 계층 구성을 넓이로 보인다. 생키는 단계 사이에서 양이 어디로 흘러가는지를 띠 두께로 보인다." },
  ],
  prompts: {
    ko: "이번 달 방문 1,000명을 왼쪽 경로(검색 500·광고 300·SNS 200)에서 오른쪽 결과(가입·둘러보고 떠남·바로 떠남)로 잇는 생키 다이어그램을 그려 줘. 띠 두께 = 사람 수, 띠 색은 출발 경로 색, 띠마다 '검색 → 가입: 200명' 이름, ←/→로 띠를 옮기며 강조.",
    en: "Draw a Sankey diagram of 1,000 visits flowing from sources on the left (search 500, ads 300, social 200) to outcomes on the right (signed up, browsed then left, bounced). Link width = people, link color = source color, each link named like 'Search → Signed up: 200', and ←/→ to move between links.",
    wrong: [
      { text: "경로별 결과를 트리맵으로", slug: "treemap", why: "한 시점의 구성은 보이지만 어디서 어디로 흘렀는지는 안 보인다. 단계 사이 흐름이면 '생키 다이어그램'." },
    ],
  },
  anatomy: {
    markup: ["<svg> 노드(<rect>)와 노드를 잇는 굵기 있는 곡선(<path stroke-width>)(이 사전의 체험)."],
    aria: ["띠마다 '출발 → 도착: 양' 이름(role=img), 노드 글은 aria-hidden(이 사전의 체험)."],
    keyboard: ["이 사전의 체험: 띠 묶음에 Tab 한 번, ←/→로 다음 띠."],
  },
  sources: [
    { title: "Data Viz Catalogue — Sankey Diagram", url: "https://datavizcatalogue.com/methods/sankey_diagram.html" },
    { title: "FT Visual Vocabulary", url: "https://github.com/Financial-Times/chart-doctor/tree/main/visual-vocabulary" },
    { title: "Carbon Design System — Flow charts", url: "https://carbondesignsystem.com/data-visualization/flow-charts/" },
  ],
};

export default term;
