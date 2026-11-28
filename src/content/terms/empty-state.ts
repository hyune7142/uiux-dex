import type { Term } from "../schema";

const term: Term = {
  slug: "empty-state",
  nameKo: "빈 상태",
  nameEn: "Empty state",
  category: "layout-patterns",
  subcategory: "screen-type",
  aliases: ["빈 화면", "엠티 스테이트", "데이터 없음", "결과 없음", "내용 없음", "empty state", "empty view", "zero state", "no results", "아직 아무것도 없어요", "blank slate"],
  tagline: "보여 줄 내용이 없을 때 이유와 다음 행동을 알리는 화면",
  summary:
    "목록·대시보드·검색 결과에 보여 줄 것이 하나도 없을 때 그 자리를 비워 두지 않고 '왜 비었는지'와 '무엇을 하면 채워지는지'를 알려 주는 화면. 처음 써서 비었을 때, 검색 결과가 없을 때, 사용자가 다 지웠을 때(할 일 완료 등)가 있다. 닐슨 노먼 그룹(케이트 캐플런, 2021)의 세 지침: ① 시스템 상태를 알린다(완전히 빈 칸은 불러오는 중인지·오류인지·정말 없는지 알 수 없다), ② 이 기능이 무엇이고 어떻게 채우는지 그 자리에서 가르친다, ③ 채우는 첫 행동으로 바로 가는 버튼을 준다. 불러오기가 끝나기 전에 '없음'을 잠깐 보였다가 바꾸면 신뢰를 잃는다.",
  usage: [
    "처음 쓰는 화면(할 일·장바구니·즐겨찾기), 검색·거르기 결과 없음, 모두 처리한 받은편지함.",
    "짧은 제목(무엇이 없는지) + 한 줄 설명(어떻게 채우는지) + 주 버튼 하나. 검색 결과 없음이면 검색어를 보여 주고 철자·거르기 해제를 제안한다.",
    "불러오는 중에는 스켈레톤이나 스피너, 실패면 오류 안내 — 빈 상태는 '확실히 비었을 때'만 보인다.",
    "차트의 빈 상태: 데이터가 없을 때(Empty)와, 거르기 뒤 맞는 데이터가 없을 때(No match — 기본 보기로 되돌리는 단추)를 나눈다(클라우드스케이프). 머티리얼: 빈 그래프·차트는 데이터가 생기면 무엇을 볼지 알려 줄 수 있다.",
  ],
  confusables: [
    { slug: "skeleton", diff: "스켈레톤은 내용이 곧 온다는 '불러오는 중' 표시다. 빈 상태는 불러오기가 끝났는데 정말 내용이 없다는 결과 화면이다." },
    { slug: "spinner", diff: "스피너는 아직 기다리는 중이라는 표시다. 빈 상태는 기다림이 끝나고 결과가 0개일 때 보인다." },
    { slug: "onboarding", diff: "온보딩은 앱을 처음 열 때 따로 보여 주는 안내 흐름이다. 빈 상태는 실제 화면 안에서 비어 있는 그 자리를 안내에 쓴다 — 닐슨 노먼 그룹은 이렇게 그 자리에서 가르치는 편이 따로 보는 설명서보다 잘 기억된다고 한다." },
    { slug: "file-upload", diff: "점선 테두리의 드롭존은 비어 보여도 파일을 받는 입력 자리다. '아직 파일 없음' 빈 상태 안에 업로드 버튼을 두기도 한다." },
    { slug: "error-page", diff: "오류 페이지는 화면 자체가 없거나(404) 서비스가 멈춰 열 수 없을 때다. 빈 상태는 화면은 열렸는데 내용이 0개일 때다." },
    { slug: "search-results", diff: "검색 결과 화면은 결과 수·거르기·결과 목록을 담은 화면이다. 결과가 0개일 때 그 안에 빈 상태를 쓰고, 카본은 다음 행동과 제안을 주라고 한다." },
    { slug: "illustration", diff: "일러스트레이션은 빈 상태 등에 쓰는 설명 그림이다 — 애틀래시안은 한 개념을 담은 스팟 일러스트를 빈 상태·오류 상태에 쓰라고 한다." },
  ],
  prompts: {
    ko: "할 일 목록이 비었을 때 빈 상태 화면을 넣어 줘. 가운데에 작은 그림(장식, alt=\"\"), 제목 '아직 할 일이 없어요', 설명 '오늘 할 일을 하나 적어 보세요', 주 버튼 '할 일 추가'(누르면 입력칸에 초점). 불러오는 동안에는 빈 상태 대신 스켈레톤을 보이고, 불러오기가 끝나 0개일 때만 빈 상태를 보여 줘.",
    en: "Add an empty state for when the to-do list has nothing in it: a small decorative illustration (alt=\"\"), the title 'No tasks yet', the line 'Write down one thing to do today', and a primary 'Add task' button that focuses the input. Show a skeleton while loading instead, and show the empty state only after loading finishes with zero items.",
    wrong: [
      { text: "목록이 없으면 로딩 표시 보여 줘", slug: "spinner", why: "결과가 0개인데도 계속 기다리는 것처럼 보인다. 비었다는 결과와 채우는 방법을 보여 주는 것이 '빈 상태'." },
      { text: "비었으면 '데이터 없음'이라고만 써 줘", why: "왜 비었는지, 무엇을 하면 되는지가 빠져 사용자가 막힌다. 제목 + 설명 + 다음 행동 버튼을 함께 요청한다." },
    ],
  },
  anatomy: {
    markup: [
      "목록 자리에 제목(h2/h3)·설명 <p>·주 <button> 또는 링크를 담은 구역. 그림은 장식이면 alt=\"\".",
      "불러오는 중 / 오류 / 빈 상태 / 내용 있음 네 상태를 구분해 그린다.",
    ],
    aria: [
      "검색·거르기 결과가 0개가 되면 role=\"status\"로 '결과 없음'을 알린다(WCAG 4.1.3).",
      "목록 요소를 빈 채로 남기지 말고 빈 상태 구역으로 바꾼다(빈 <ul>은 '목록, 0개'로 읽힌다).",
    ],
    keyboard: ["빈 상태의 주 버튼이 Tab으로 바로 닿아야 한다. 누르면 채우는 곳(입력칸·만들기 창)으로 초점을 옮긴다."],
  },
  sources: [
    { title: "Nielsen Norman Group — Designing Empty States in Complex Applications: 3 Guidelines", url: "https://www.nngroup.com/articles/empty-state-interface-design/" },
    { title: "Carbon Design System — Empty states pattern", url: "https://carbondesignsystem.com/patterns/empty-states-pattern/" },
    { title: "Shopify Polaris — Empty state", url: "https://polaris-react.shopify.com/patterns/empty-state" },
    { title: "WCAG 2.2 — Understanding 4.1.3 Status Messages", url: "https://www.w3.org/WAI/WCAG22/Understanding/status-messages.html" },
    { title: "Primer (GitHub) — Blankslate", url: "https://primer.style/product/components/blankslate/" },
    { title: "Cloudscape — Cartesian charts (usage)", url: "https://cloudscape.design/components/cartesian-chart/?tabId=usage" },
    { title: "Material Design 2 — Data visualization", url: "https://m2.material.io/design/communication/data-visualization.html" },
  ],
};

export default term;
