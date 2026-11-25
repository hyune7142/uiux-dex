import type { Term } from "../schema";

const term: Term = {
  slug: "search-field",
  nameKo: "검색창",
  nameEn: "Search field",
  category: "components",
  subcategory: "input",
  aliases: ["검색 입력란", "검색 상자", "검색바", "서치바", "돋보기 입력창", "search field", "search bar", "search box", "search input", "searchbox", "input type=search"],
  tagline: "낱말을 넣어 찾는 돋보기 입력 칸",
  summary:
    "찾을 낱말을 넣고 Enter(또는 검색 버튼)로 결과를 받는 입력 칸. 보통 돋보기 그림, 지우기(×) 버튼이 붙는다. HTML은 <input type=\"search\">로, 검색 영역 전체를 <search> 요소(또는 role=\"search\")로 감싸 화면 낭독기가 '검색' 구역으로 바로 찾아가게 한다. 닐슨 노먼 그룹은 내용이 많은 사이트라면 검색을 아이콘 하나로 숨기지 말고 보이는 입력 칸으로, 흔한 검색어가 잘리지 않을 만큼 넓게 두라고 권한다.",
  usage: [
    "내용·상품이 많아 메뉴로 다 못 찾을 때. 머리글 오른쪽이나 목록 위에 늘 보이는 칸으로.",
    "글자를 치는 동안 추천 목록을 열어 고르게 하면 그건 콤보박스(검색 추천) 패턴을 함께 쓰는 것이다.",
    "결과가 없을 때 '결과 없음'만 두지 말고 철자 확인·비슷한 낱말·필터 풀기를 안내한다. 결과 수는 상태 알림으로 읽어 준다.",
  ],
  confusables: [
    { slug: "input-group", diff: "입력 덧붙임 묶음은 어떤 칸에든 단위·앞 글자·버튼을 붙이는 일반 틀이다. 검색창은 그중 돋보기·지우기를 붙인 검색 전용 칸이다." },
    { slug: "combobox", diff: "콤보박스는 치는 동안 추천 목록이 열리고 그중 하나를 '고르는' 입력이다. 검색창은 친 낱말 그대로 '제출'해 결과 페이지·목록을 받는다. 검색창에 추천 목록을 붙이면 콤보박스 패턴이 된다." },
    { slug: "text-field", diff: "텍스트 필드는 이름·주소처럼 값을 적어 폼과 함께 내는 칸이다. 검색창은 찾기 전용 칸(type=\"search\")으로 돋보기·지우기 버튼이 붙고 Enter가 곧 검색이다." },
    { slug: "command-palette", diff: "커맨드 팔레트는 단축키로 띄운 창에서 '명령'을 골라 바로 실행한다. 검색창은 콘텐츠를 찾아 결과를 보여 준다." },
    { slug: "highlight", diff: "하이라이트(<mark>)는 결과 글에서 검색어와 맞은 낱말을 칠해 보인다. 검색창은 검색어를 넣는 입력이다." },
    { slug: "search-results", diff: "검색 결과 화면은 검색창으로 찾은 뒤 나오는 화면 전체(결과 수·거르기·결과 목록·결과 없음 안내)다. 검색창은 검색어를 넣는 칸 하나다." },
    { slug: "recognition-over-recall", diff: "회상보다 재인은 보고 고르게 하라는 원칙이다. 검색어를 처음부터 만드는 것은 회상이고, 최근 검색·검색 기록을 보여 주면 재인으로 바뀐다(NN/g, IxDF)." },
  ],
  prompts: {
    ko: "상품 목록 위에 검색창을 만들어 줘. <search> 요소 안에 <form>, 보이지 않는 라벨 '상품 검색'이 붙은 <input type=\"search\">, 돋보기 그림, 글이 있으면 '검색어 지우기' 버튼, Enter로 검색. 결과 수는 role=\"status\"로 알리고, 결과가 없으면 다른 낱말을 제안해.",
    en: "Add a search field above the product list: a <form> inside a <search> element with an <input type=\"search\"> that has a visually hidden label 'Search products', a magnifier icon, a 'Clear search' button when there's text, and Enter to submit. Announce the result count with role=\"status\" and suggest other words when nothing matches.",
    wrong: [
      { text: "자동 완성 입력창 만들어 줘", slug: "combobox", why: "추천 목록에서 하나를 고르는 콤보박스가 나온다. 낱말을 내서 결과를 받는 것이면 '검색창'이라고 말한다." },
      { text: "검색 아이콘 넣어 줘", why: "돋보기 버튼 하나만 생겨 눌러야 칸이 열린다. 칸이 늘 보이게 하려면 '보이는 검색창'이라고 말한다." },
    ],
  },
  anatomy: {
    markup: [
      "<search><form role 없이 action=\"/search\"><label for=\"q\">상품 검색</label><input id=\"q\" type=\"search\" name=\"q\" enterkeyhint=\"search\"><button>검색</button></form></search>",
      "<search>를 모르는 옛 브라우저까지 챙기려면 <form role=\"search\">. 한 페이지에 검색이 둘 이상이면 aria-label로 구분한다(예: '사이트 검색', '상품 검색').",
    ],
    aria: [
      "라벨이 꼭 있어야 한다(보이지 않게 해도). 자리표시 글(placeholder)은 라벨을 대신하지 못한다.",
      "결과 수·결과 없음은 role=\"status\"로 알린다(WCAG 4.1.3). 지우기 버튼은 '검색어 지우기'처럼 이름을 준다.",
    ],
    keyboard: ["Enter: 검색", "Esc: 검색어 지우기(type=\"search\" 기본 동작)", "Tab: 지우기·검색 버튼으로"],
  },
  sources: [
    { title: "MDN — <search>: The generic search element", url: "https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/search" },
    { title: "MDN — <input type=\"search\">", url: "https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/input/search" },
    { title: "WAI-ARIA APG — Search Landmark Example", url: "https://www.w3.org/WAI/ARIA/apg/patterns/landmarks/examples/search.html" },
    { title: "Nielsen Norman Group — Search: Visible and Simple", url: "https://www.nngroup.com/articles/search-visible-and-simple/" },
  ],
};

export default term;
