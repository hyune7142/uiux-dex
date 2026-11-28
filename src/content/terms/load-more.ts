import type { Term } from "../schema";

const term: Term = {
  slug: "load-more",
  nameKo: "더 보기",
  nameEn: "Load more / Show more button",
  category: "layout-patterns",
  subcategory: "flow",
  aliases: ["더 보기 버튼", "더보기", "더 불러오기", "상품 더 보기", "목록 더 보기", "load more", "show more", "see more", "view more", "load more button"],
  tagline: "목록 끝의 버튼을 눌러야 다음 묶음을 이어 붙이는 방식",
  summary:
    "목록 끝에 '더 보기' 버튼을 두어, 누를 때마다 다음 묶음을 같은 화면 아래에 이어 붙이는 방식. 카본 디자인 시스템(Loading의 Load more 절)은 일부만 보이는 목록을 늘리거나 데이터베이스에서 채우는 목록에 쓰며, 데이터를 차례로 묶음씩 불러오게 한다고 한다. 같은 쪽의 접근성 절은 화면 낭독기가 불러오는 중·바쁨·멈춤·실패를 알려야 한다고 한다. 닐슨 노먼 그룹(Kate Moran, 2022)은 Show more 버튼이 무한 로딩과 달리 사용자가 직접 눌러야 다음 묶음이 오므로 바닥글에 닿을 수 있고, 큰 버튼이 작은 쪽 번호보다 누르기 쉬우며, 데이터 요금을 아끼려는 모바일 사용자에게 좋다고 한다. 전체 개수·지금까지 불러온 개수·남은 개수를 알리고, 더 없으면 버튼을 없애고 전체 수만 보이며, 상품을 보고 뒤로 돌아오면 보던 자리를 지키라고 한다. 상품이 아주 많은 곳은 전통적인 페이지네이션이 낫다고 한다.",
  usage: [
    "작거나 중간 규모 목록(닐슨 노먼 그룹). 아주 큰 목록은 페이지네이션.",
    "'24개 중 6개 보는 중'처럼 전체·불러온 수를 함께 보이고, 끝나면 버튼을 없앤다(닐슨 노먼 그룹).",
    "불러오는 중임을 화면 낭독기에 알린다(카본).",
  ],
  confusables: [
    { slug: "pagination", diff: "페이지네이션은 쪽 번호를 눌러 목록을 바꿔 보여 준다. 더 보기는 지금 목록 아래에 다음 묶음을 이어 붙여 앞서 본 항목이 그대로 남는다." },
    { slug: "infinite-scroll", diff: "무한 스크롤은 끝에 닿으면 저절로 이어 붙는다. 더 보기는 사용자가 버튼을 눌러야 붙으므로 바닥글에 닿을 수 있다(닐슨 노먼 그룹)." },
    { slug: "progressive-disclosure", diff: "ui-patterns.com은 단순한 '더 보기(Show more)' 링크를 점진적 공개의 가장 단순한 형태로 든다. 점진적 공개는 덜 쓰는 기능·정보를 뒤로 미루는 넓은 원칙이고, 이 항목의 더 보기는 목록의 다음 묶음을 불러오는 버튼이다." },
    { slug: "virtual-list", diff: "가상 목록은 불러온 줄을 얼마나 그릴지 정하고, 더 보기 버튼은 언제 더 불러올지 정한다." },
  ],
  prompts: {
    ko: "상품 목록 끝에 '더 보기' 버튼을 만들어 줘. 처음 6개를 보이고 버튼 위에 '24개 중 6개 보는 중', 누르면 6개씩 아래에 이어 붙이고 새로 붙은 첫 항목으로 초점. 불러오는 동안 버튼을 '불러오는 중…'으로 바꾸고 화면 낭독기로 알리며, 다 불러오면 버튼을 없애고 '24개를 모두 봤어요'.",
    en: "Add a 'Load more' button to the end of a product list: show 6 items first with 'Showing 6 of 24' above the button; each press appends 6 more below and moves focus to the first new item. While loading, change the button to 'Loading…' and announce it; when everything is loaded, remove the button and show 'You've seen all 24'.",
    wrong: [
      { text: "목록 끝에 닿으면 자동으로 더 불러와 줘", slug: "infinite-scroll", why: "무한 스크롤이 나와 바닥글에 닿기 어렵다. 눌러서 불러오려면 '더 보기 버튼'이라고 말한다." },
      { text: "목록 아래에 페이지 번호 넣어 줘", slug: "pagination", why: "쪽마다 목록이 바뀌는 페이지네이션이 나온다. 이어 붙이려면 '더 보기'." },
    ],
  },
  anatomy: {
    markup: ["목록 <ul> → '24개 중 6개 보는 중' <p> → '더 보기' <button>(다 불러오면 없앰)."],
    aria: [
      "이 사전의 체험: 불러오는 동안 목록에 aria-busy=\"true\"를 두고, 불러오는 중·불러온 수를 role=\"status\"로 읽는다.",
      "이 사전의 체험: 다 불러오면 새로 붙은 첫 항목으로 초점을 옮겨 버튼 자리에서 길을 잃지 않게 한다.",
    ],
    keyboard: ["Tab으로 '더 보기'에 가서 Enter·Space."],
  },
  sources: [
    { title: "Carbon Design System — Loading (Load more options)", url: "https://carbondesignsystem.com/building-blocks/core/patterns/loading" },
    { title: "Nielsen Norman Group — Alternatives to Pagination on Product-Listing Pages", url: "https://www.nngroup.com/articles/alternatives-pagination-listing-pages/" },
    { title: "ui-patterns.com — Progressive Disclosure (Show more 링크)", url: "https://ui-patterns.com/patterns/ProgressiveDisclosure" },
  ],
};

export default term;
