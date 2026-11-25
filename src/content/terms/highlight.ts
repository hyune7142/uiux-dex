import type { Term } from "../schema";

const term: Term = {
  slug: "highlight",
  nameKo: "하이라이트",
  nameEn: "Highlight / Mark",
  category: "components",
  subcategory: "content",
  aliases: ["하이라이트", "텍스트 강조", "형광펜", "형광펜 표시", "검색어 강조", "글자 강조 표시", "highlight", "mark", "<mark>", "text highlight"],
  tagline: "글 안의 몇 낱말에 형광펜을 칠해 눈에 띄게 하는 것",
  summary:
    "글 속 몇 낱말에 형광펜처럼 바탕색을 칠한다. HTML <mark>는 '둘레 맥락에서 관련이 있어 참고·주석을 위해 표시하거나 강조한 글'을 나타내고, MDN은 검색과 맞은 낱말을 보이는 데 쓸 수 있다고 한다. 차크라 UI Highlight는 '글 안의 일부 문자열을 강조하는 데 쓰는' 부품이다. MDN은 <mark>를 코드 문법 색칠에 쓰지 말고, 중요함을 뜻하는 <strong>과 헷갈리지 말라고 한다 — <mark>는 관련 있음, <strong>은 중요함이다.",
  usage: [
    "검색 결과에서 검색어와 맞은 낱말(MDN의 예).",
    "인용 안에서 원문에는 없던, 눈여겨볼 부분을 표시할 때 — 책에 형광펜을 긋는 것처럼(MDN).",
    "중요해서 굵게 하려면 <mark>가 아니라 <strong>(MDN).",
  ],
  confusables: [
    { slug: "code-block", diff: "코드 블록의 문법 색칠은 <mark>가 아니라 <span>과 CSS로 한다(MDN). 하이라이트는 지금 할 일과 관련 있는 낱말을 칠한다." },
    { slug: "quote", diff: "인용문은 남의 말 덩어리를 떼어 출처와 함께 보인다. 하이라이트는 그 인용 안의 몇 낱말에 칠할 수 있다(MDN)." },
    { slug: "search-field", diff: "검색창은 검색어를 넣는 입력이다. 하이라이트는 그 결과 글에서 맞은 낱말을 칠해 보인다." },
  ],
  prompts: {
    ko: "도움말 검색 결과의 본문 미리보기에서 검색어와 맞은 부분을 <mark>로 칠해 줘. 대소문자 구분 없이 모두, 바탕은 디자인 토큰의 강조 옅은 색. 맞은 곳 수는 role=\"status\"로 알려 줘.",
    en: "In the help search result previews, wrap every match of the query in <mark>, case-insensitive, using the design token's soft accent background. Announce the number of matches with role=\"status\".",
    wrong: [
      { text: "검색어를 굵게 해 줘", why: "<strong>(중요함)이 나온다. 검색과 맞은 부분은 '하이라이트(<mark>)'(MDN)." },
      { text: "코드에 하이라이트 넣어 줘", slug: "code-block", why: "코드 문법 색칠로 알아듣는다. 낱말 강조면 '<mark> 하이라이트'라고 말한다." },
    ],
  },
  anatomy: {
    markup: [
      "<p>… <mark>버튼</mark> …</p>. 모양은 CSS mark { background }로 바꾼다.",
      "차크라 Highlight는 query(찾을 말, 여러 개 가능)와 글을 받고, ignoreCase(대소문자 무시)·matchAll(여러 곳 모두)·exactMatch(낱말 단위) 설정을 둔다.",
    ],
    aria: [
      "<mark>에 대응하는 ARIA 역할은 없다(MDN).",
      "MDN <mark> 문서에는 화면 낭독기 안내가 없다. 이 사전의 체험은 맞은 곳 수를 role=\"status\"로 따로 알린다.",
    ],
    keyboard: ["<mark>는 조작 요소가 아니다. 이 사전의 체험은 검색칸에 입력하면 바로 칠해진다."],
  },
  sources: [
    { title: "MDN — <mark>: The Mark Text element", url: "https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/mark" },
    { title: "Chakra UI — Highlight", url: "https://chakra-ui.com/docs/components/highlight" },
  ],
};

export default term;
