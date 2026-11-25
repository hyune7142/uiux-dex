import type { Term } from "../schema";

const term: Term = {
  slug: "pagination",
  nameKo: "페이지네이션",
  nameEn: "Pagination",
  category: "layout-patterns",
  subcategory: "flow",
  aliases: ["페이징", "페이지 번호", "쪽 번호", "이전 다음 페이지", "pagination", "paging", "pager", "page numbers"],
  tagline: "긴 목록을 쪽으로 나눠 번호로 오가게 하는 방식",
  summary:
    "긴 목록을 일정한 개수씩 쪽(페이지)으로 나누고, 목록 아래의 '이전·1 2 3·다음' 링크로 오가게 하는 방식. 어디쯤 왔는지, 전체가 얼마인지 알 수 있고 특정 쪽으로 다시 돌아오기 쉽다.",
  usage: [
    "검색 결과·게시판·주문 내역처럼 찾는 것이 분명하고, 본 자리를 기억해 되돌아와야 할 때.",
    "쪽마다 주소가 달라야(?page=3) 공유·뒤로 가기·새로고침이 된다.",
    "끝없이 훑어보는 피드라면 무한 스크롤, 그 사이로 '더 보기' 버튼을 눌러 이어 붙이는 방식도 있다.",
  ],
  confusables: [
    { slug: "infinite-scroll", diff: "무한 스크롤은 끝에 닿으면 다음 묶음이 저절로 붙고, 페이지네이션은 번호를 눌러 쪽을 바꾼다." },
    { slug: "carousel", diff: "캐러셀 아래의 점(●○○)도 '몇 번째'를 보여 주지만 한 자리에서 장을 넘기는 것이고, 페이지네이션은 목록 전체를 쪽으로 나눈다." },
    { slug: "breadcrumb", diff: "브레드크럼은 사이트 구조의 위 단계(홈 › 가전)로 올라가는 경로이고, 페이지네이션은 한 목록의 쪽을 옆으로 넘긴다." },
    { slug: "page-indicator", diff: "페이지 표시점은 번호 없는 점으로 짧은 넘김 화면의 위치만 보인다. 페이지네이션은 긴 목록을 번호 버튼으로 오간다." },
    { slug: "load-more", diff: "더 보기는 지금 목록 아래에 다음 묶음을 이어 붙여 앞서 본 항목이 남는다. 페이지네이션은 쪽 번호를 눌러 목록을 바꿔 보여 준다." },
  ],
  prompts: {
    ko: "게시판 목록 아래에 페이지네이션을 넣어 줘. <nav aria-label=\"페이지\"> 안에 '이전'·번호·'다음' 링크, 지금 쪽은 aria-current=\"page\"로 굵게, 번호가 많으면 1 … 4 5 6 … 20처럼 줄여 줘. 쪽마다 주소를 ?page=N으로 바꾸고, 쪽을 바꾸면 목록 맨 위로 초점을 옮겨 줘.",
    en: "Add pagination under the board list: 'Previous', page numbers and 'Next' links inside <nav aria-label=\"Pagination\">, mark the current page with aria-current=\"page\" in bold, and truncate long ranges like 1 … 4 5 6 … 20. Each page gets its own URL (?page=N), and moving to a page sends focus to the top of the list.",
    wrong: [
      { text: "목록 끝에 닿으면 자동으로 더 불러와 줘", slug: "infinite-scroll", why: "무한 스크롤이 나와 특정 쪽으로 돌아오거나 바닥글에 닿기 어렵다." },
      { text: "아래에 점으로 쪽 표시", slug: "carousel", why: "캐러셀의 점 표시가 나와 몇 쪽인지 숫자를 알 수 없다." },
    ],
  },
  anatomy: {
    markup: ["<nav aria-label=\"페이지\"> 안의 <ul> 목록, 각 쪽은 <a href=\"?page=N\">.", "'이전'·'다음'은 첫 쪽·끝 쪽에서 감춘다(또는 비활성)."],
    aria: ["지금 쪽 링크에 aria-current=\"page\".", "숫자만 있는 링크는 '3쪽'처럼 들리게 보이지 않는 글자를 덧붙여도 좋다."],
    keyboard: ["모두 일반 링크라 Tab으로 차례로 닿고 Enter로 이동한다.", "쪽을 바꾼 뒤 초점이 바닥에 남지 않게 목록 제목으로 옮긴다."],
  },
  sources: [
    { title: "GOV.UK Design System — Pagination", url: "https://design-system.service.gov.uk/components/pagination/" },
    { title: "Nielsen Norman Group — Infinite Scrolling Is Not for Every Website", url: "https://www.nngroup.com/articles/infinite-scrolling/" },
    { title: "MDN — <nav>", url: "https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/nav" },
  ],
};

export default term;
