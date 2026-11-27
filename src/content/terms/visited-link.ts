import type { Term } from "../schema";

const term: Term = {
  slug: "visited-link",
  nameKo: "방문한 링크",
  nameEn: "Visited link (:visited)",
  category: "components",
  subcategory: "states",
  aliases: ["방문한 링크", "방문 링크", "읽은 링크 색", "방문한 링크 색", "visited link", "visited links", ":visited", "visited state"],
  tagline: "이미 가 본 링크를 다른 색으로 구분하는 상태",
  summary:
    "사용자가 이미 다녀온 링크를 아직 안 간 링크와 다르게 보이는 상태. 닐슨 노먼 그룹(제이콥 닐슨, 2004): 방문한 곳과 새 목적지에 같은 링크 색을 쓰면 사람들은 길을 잃고 같은 곳을 맴돈다 — 두 종류에 다른 색을 쓰라. MDN :visited: 사용자가 방문한 링크에 맞는다. 개인 정보 때문에 이 선택자로 바꿀 수 있는 스타일은 매우 제한되어, color·background-color·border-color·outline-color·text-decoration-color 같은 색 속성(SVG는 fill·stroke)만 되고 투명도는 무시된다.",
  usage: [
    "글 목록·검색 결과처럼 여러 곳을 차례로 열어 보는 곳에서, 이미 본 곳을 다시 열지 않게 돕는다(닐슨 노먼 그룹: 길을 잃고 맴도는 것을 줄인다).",
    "CSS 순서는 :link → :visited → :hover → :active(LVHA). 뒤에 오는 사용자 동작 의사 클래스(:hover·:active)가 같은 명시도의 :visited를 덮기 때문이다(MDN).",
    "MDN: getComputedStyle은 늘 방문하지 않은 색을 돌려주고, querySelector(':visited')는 늘 빈 결과를 돌려준다 — 방문 표시는 CSS 색으로만 한다.",
    "색만으로 구분되면 색을 구분하기 어려운 사람에게는 보이지 않는다. 링크 자체는 밑줄로도 구분하고, 방문 색은 보조 단서로 쓴다(이 사전의 설명).",
  ],
  confusables: [
    { slug: "link", diff: "링크는 다른 주소로 이동하는 요소 자체이고, 방문한 링크는 그 링크가 이미 다녀온 곳일 때의 상태(:visited)다." },
    { slug: "hover-state", diff: "호버는 지금 포인터가 올라간 모습이고, 방문한 링크는 전에 가 본 기록에 따른 색이다. 둘이 겹치면 CSS 순서(LVHA)에 따라 :hover가 이긴다(MDN)." },
  ],
  prompts: {
    ko: "검색 결과 목록의 링크에 방문한 링크 색을 넣어 줘: 안 간 링크는 파랑, 다녀온 링크(:visited)는 보라. 둘 다 밑줄은 유지하고, CSS는 :link → :visited → :hover → :active 순서로 써 줘. :visited에는 color와 text-decoration-color만 바꿔 줘.",
    en: "Style visited links in the search results: unvisited links blue, visited (:visited) purple. Keep the underline on both, write the CSS in :link → :visited → :hover → :active order, and change only color and text-decoration-color in :visited.",
    wrong: [
      { text: "읽은 글은 흐리게 하고 '읽음' 표시 붙여 줘", why: "MDN: :visited로는 색만 바꿀 수 있고 투명도·글자·아이콘은 안 된다. 읽음 배지를 붙이려면 서버나 저장소에 읽은 기록을 따로 저장해야 한다." },
      { text: "링크 색 하나로 통일해 줘", slug: "link", why: "방문한 곳과 새 곳이 같은 색이 되어, 닐슨 노먼 그룹 말대로 사람들이 길을 잃고 같은 곳을 맴돈다." },
    ],
  },
  anatomy: {
    markup: ["a:link { color: … } a:visited { color: … } a:hover { … } a:active { … } — LVHA 순서(MDN).", ":visited는 href가 있는 <a>·<area>에만 맞는다(MDN)."],
    aria: ["방문 표시는 CSS 색일 뿐이라 ARIA로 따로 알리지 않는다(이 사전의 설명)."],
    keyboard: ["키보드 조작은 일반 링크와 같다 — Tab으로 초점, Enter로 이동."],
  },
  sources: [
    { title: "Nielsen Norman Group — Change the Color of Visited Links", url: "https://www.nngroup.com/articles/change-the-color-of-visited-links/" },
    { title: "MDN — :visited", url: "https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Selectors/:visited" },
  ],
};

export default term;
