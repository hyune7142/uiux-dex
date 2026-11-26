import type { Term } from "../schema";

const term: Term = {
  slug: "responsive-layout",
  nameKo: "반응형 레이아웃",
  nameEn: "Responsive layout / Breakpoints",
  category: "layout-patterns",
  subcategory: "arrangement",
  aliases: ["반응형", "반응형 웹", "반응형 디자인", "반응형 웹 디자인", "브레이크포인트", "모바일 우선", "responsive", "responsive design", "responsive web design", "RWD", "breakpoint", "breakpoints", "mobile first"],
  tagline: "같은 HTML이 화면 폭에 따라 다른 배치로 바뀌는 방식",
  summary:
    "같은 페이지가 화면 크기에 따라 배치를 바꿔, 넓은 화면의 세 단이 태블릿에서 두 단, 휴대폰에서 한 단이 되는 방식. 닐슨 노먼 그룹(Amy Schade, 'Responsive Web Design (RWD) and User Experience')은 모든 기기에 같은 HTML을 보내고 CSS로 모양을 바꾸며, 브레이크포인트 위와 아래에 서로 다른 디자인을 쓰고, 브레이크포인트는 흔히 브라우저 폭을 기준으로 한다고 한다. 요소가 들어맞는 것만으로는 부족하고 모든 크기에서 쓸 수 있어야 하며, 여러 기기에서 시험하라고 한다. 같은 회사의 다른 글(Kelley Gordon, 'Breakpoints in Responsive Design')은 브레이크포인트를 디자인이 다른 배치로 바뀌는 화면 크기라 하고, 실무에서는 흔히 2~3개를 쓰며, 바뀔 때 흔히 왼쪽 메뉴가 햄버거 아이콘 아래로 접히고 오른쪽 단이 본문으로 합쳐지며 한 줄의 카드 수가 바뀐다고 한다. MDN(Responsive web design)은 미디어 쿼리가 들어가 배치가 바뀌는 지점을 브레이크포인트라 하고, 좁은 화면용 한 단을 먼저 만들고 넓은 화면에서 여러 단을 더하는 방식을 모바일 우선이라 부르며, 브레이크포인트는 특정 기기 크기보다 상대 단위로 정하길 권한다. 서버가 기기를 알아내 다른 HTML을 보내는 적응형 디자인과는 다르다(닐슨 노먼 그룹).",
  kinds: {
    parent: "화면 크기에 맞추는 방식",
    children: [
      { name: "반응형(responsive)", note: "모든 기기에 같은 HTML, CSS가 브레이크포인트마다 배치를 바꾼다(닐슨 노먼 그룹)" },
      { name: "적응형(adaptive)", note: "서버가 요청한 기기를 알아내 기기마다 다른 HTML 묶음을 보낸다(닐슨 노먼 그룹)" },
    ],
  },
  usage: [
    "브레이크포인트는 실무에서 흔히 2~3개(닐슨 노먼 그룹). 값은 내용이 보기 나빠지는 지점에, 상대 단위로 정한다(MDN).",
    "작은 화면에서 숨길 내용·기능은 사용자와 그 필요를 알고 정한다(닐슨 노먼 그룹).",
    "들어맞는지만 보지 말고 모든 크기에서 쓸 수 있는지, 느린 연결에서도 시험한다(닐슨 노먼 그룹).",
  ],
  confusables: [
    { slug: "grid-system", diff: "그리드 시스템은 단·거터·여백으로 된 배치의 틀이다. 닐슨 노먼 그룹은 그리드를 배치의 바탕이라 하고, 흔한 예로 아주 작은 화면 4단·작은 화면 8단·중간 이상 12단을 든다 — 반응형은 그 틀과 배치를 화면 크기마다 바꾸는 방식이다." },
    { slug: "sidebar-layout", diff: "사이드바 레이아웃은 메뉴 띠 + 본문이라는 배치 하나다. 닐슨 노먼 그룹은 브레이크포인트에서 왼쪽 메뉴가 햄버거 아이콘 아래로 접히는 예를 든다 — 반응형은 그런 배치가 화면 크기에 따라 바뀌는 규칙이다." },
    { slug: "fluid-typography", diff: "유동 타이포그래피는 화면 폭에 따라 글자 크기를 이어 바꾸고, 반응형 레이아웃은 배치를 바꾼다(web.dev 반응형 디자인 과정)." },
    { slug: "responsive-spacing", diff: "반응형 간격은 같은 배치 안의 간격 크기를 화면에 맞춰 바꾸고, 반응형 레이아웃은 배치 자체를 바꾼다." },
  ],
  prompts: {
    ko: "상품 목록 페이지를 반응형으로 만들어 줘. 모바일 우선으로 한 단에서 시작해 min-width 40rem에서 카드 2단, 64rem에서 왼쪽 거르기 칸 + 카드 3단. 좁으면 거르기 칸은 '거르기' 버튼 뒤로 접어. 브레이크포인트는 rem 같은 상대 단위, 문서 순서는 모든 폭에서 같게, 가로 스크롤이 생기지 않게. <meta name=\"viewport\" content=\"width=device-width, initial-scale=1\">도 넣어.",
    en: "Make the product list page responsive: mobile first, one column by default, two card columns from min-width 40rem, and a left filter column plus three card columns from 64rem. On narrow screens collapse the filters behind a 'Filters' button. Use relative units such as rem for breakpoints, keep the same source order at every width, avoid horizontal scrolling, and include <meta name=\"viewport\" content=\"width=device-width, initial-scale=1\">.",
    wrong: [
      { text: "모바일 버전 따로 만들어 줘", why: "기기마다 다른 페이지(적응형·별도 모바일 사이트)가 나올 수 있다. 같은 HTML이 폭에 따라 바뀌게 하려면 '반응형'이라고 말한다." },
      { text: "12단 그리드 깔아 줘", slug: "grid-system", why: "단 틀만 나오고 폭마다 단 수·배치가 바뀌는 규칙은 빠진다." },
    ],
  },
  anatomy: {
    markup: [
      "좁은 화면용 기본 배치(한 단) → @media (min-width: 40rem) { … } 같은 미디어 쿼리로 넓은 화면 배치를 더한다(MDN 모바일 우선). MDN은 휴대폰에서 문서가 알맞게 보이려면 <meta name=\"viewport\">가 필요하다고 다룬다.",
      "이 사전의 체험은 실제 창 크기 대신 체험 영역의 폭을 바꾸고, 그 폭 값으로 배치를 고른다(실제 페이지는 미디어 쿼리).",
    ],
    aria: ["배치가 바뀌어도 문서 순서와 Tab 순서는 그대로 둔다 — 이 사전의 설명.", "이 사전의 체험: 폭을 바꾸면 지금 폭과 배치를 role=\"status\"로 알린다."],
    keyboard: ["배치 자체에 키 조작은 없다. 체험에서는 폭 슬라이더를 ←/→로 바꾸고, 접힌 메뉴는 '메뉴' 버튼(Enter·Space)으로 펼친다."],
  },
  sources: [
    { title: "Nielsen Norman Group — Responsive Web Design (RWD) and User Experience", url: "https://www.nngroup.com/articles/responsive-web-design-definition/" },
    { title: "Nielsen Norman Group — Breakpoints in Responsive Design", url: "https://www.nngroup.com/articles/breakpoints-in-responsive-design/" },
    { title: "MDN — Responsive web design", url: "https://developer.mozilla.org/en-US/docs/Learn_web_development/Core/CSS_layout/Responsive_Design" },
  ],
};

export default term;
