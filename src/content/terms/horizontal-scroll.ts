import type { Term } from "../schema";

const term: Term = {
  slug: "horizontal-scroll",
  nameKo: "가로 스크롤 목록",
  nameEn: "Horizontal scroll list",
  category: "layout-patterns",
  subcategory: "flow",
  aliases: ["가로 스크롤", "옆으로 넘기는 목록", "가로 목록", "horizontal scroll", "horizontal list", "shelf", "선반 목록", "칩 줄"],
  tagline: "카드 한 줄을 옆으로 밀어 보는 목록, 칸에 딱 멈춤",
  summary:
    "카드를 한 줄로 늘어놓고 넘치는 부분을 옆으로 밀어 보게 한 목록. CSS 스크롤 스냅(scroll-snap-type·scroll-snap-align)으로 밀다 놓으면 카드 경계에 딱 멈추게 한다. 오른쪽 끝 카드를 반쯤 잘라 보여 '더 있다'는 단서를 준다. 닐슨 노먼 그룹(케이티 셔윈, 2014)은 사람들이 옆으로 넘기기를 잘 발견하지 못하고 데스크톱에선 특히 싫어하므로, 사진 모음처럼 일부만 봐도 되는 내용에만 쓰고 중요한 내용을 숨기지 말며, 늘 보이는 화살표와 키보드 이동을 함께 주라고 한다.",
  usage: [
    "앱 홈의 '추천 상품', '최근 본 항목' 선반, 필터 칩 줄처럼 공간을 아끼며 일부만 보여도 되는 목록.",
    "자동으로 넘어가지 않고 사용자가 밀어 본다 — 한 장씩 돌려 보이는 캐러셀과 다르다. 몇 개 중 몇 번째인지, 끝이 어디인지 보이게 한다.",
    "데스크톱에서는 늘 보이는 이전·다음 버튼을 두고(마우스로 옆 스크롤이 어렵다), 꼭 봐야 할 내용은 세로 목록에 둔다.",
  ],
  confusables: [
    { slug: "carousel", diff: "캐러셀은 슬라이드를 한 장씩 갈아 보여 주는 위젯으로 이전·다음·점 표시가 중심이고 자동 재생도 한다. 가로 스크롤 목록은 여러 카드가 동시에 보이고 사용자가 직접 밀어 본다." },
    { slug: "card-grid", diff: "카드 그리드는 폭에 따라 줄을 바꿔 모든 카드를 아래로 펼쳐 보인다. 가로 스크롤 목록은 한 줄만 쓰고 나머지는 옆으로 숨긴다." },
    { slug: "scroll-snap", diff: "스크롤 스냅은 가로 목록이 멈출 때 카드에 맞춰 서게 하는 CSS 동작(scroll-snap-type)이다. 가로 스크롤 목록은 그 목록 배치 자체다." },
    { slug: "scrollbar", diff: "스크롤 막대는 어느 방향이든 스크롤 위치를 보여 주는 막대이고, 가로 스크롤 목록은 옆으로 넘기는 배치다." },
  ],
  prompts: {
    ko: "앱 홈에 '최근 본 상품' 가로 스크롤 목록을 만들어 줘. 카드 폭 160px, 간격 12px, overflow-x: auto + scroll-snap-type: x mandatory, 카드는 scroll-snap-align: start. 마지막 카드가 반쯤 잘려 보이게 하고, 데스크톱에서는 늘 보이는 이전·다음 버튼(카드 하나씩 이동), 목록 영역은 role=\"region\" aria-label로 키보드 초점을 받게 해 줘.",
    en: "Add a 'Recently viewed' horizontal scroll list to the app home: 160px cards with 12px gaps, overflow-x: auto with scroll-snap-type: x mandatory and scroll-snap-align: start on each card. Let the last card be partly cut off, show always-visible previous/next buttons on desktop that move one card at a time, and make the list a focusable role=\"region\" with an aria-label.",
    wrong: [
      { text: "상품을 캐러셀로 보여 줘", slug: "carousel", why: "한 번에 한 장씩 보이고 자동으로 넘어가는 슬라이드가 나오기 쉽다. 여러 카드를 직접 밀어 보는 줄이면 '가로 스크롤 목록'." },
      { text: "옆으로 무한 스크롤 해 줘", slug: "infinite-scroll", why: "끝에 닿으면 다음 묶음을 자동으로 불러오는 동작이 들어간다. 정해진 몇 개를 옆으로 미는 목록이면 '가로 스크롤 + 스크롤 스냅'." },
    ],
  },
  anatomy: {
    markup: [
      "<ul>에 display: flex; gap: 12px; overflow-x: auto; scroll-snap-type: x mandatory, <li>에 flex: 0 0 160px; scroll-snap-align: start.",
      "버튼 이동은 element.scrollBy({ left: 카드 폭 }) — behavior: 'smooth'는 움직임 줄이기 설정이면 끈다.",
    ],
    aria: [
      "스크롤 영역에 tabindex=\"0\" + role=\"region\" + aria-label을 줘 키보드로 초점을 받고 화면 낭독기가 이름을 읽게 한다.",
      "이전·다음 버튼은 끝에 닿으면 disabled. 화살표 그림만 쓰면 aria-label로 이름을 준다.",
    ],
    keyboard: [
      "목록에 초점을 두고 ←/→로 옆으로 밀린다(브라우저 기본). 안의 카드가 링크면 Tab으로 차례로 지나며 보이는 곳으로 자동 스크롤된다.",
      "이전·다음 버튼은 Enter·Space.",
    ],
  },
  sources: [
    { title: "Nielsen Norman Group — Beware Horizontal Scrolling and Mimicking Swipe on Desktop", url: "https://www.nngroup.com/articles/horizontal-scrolling/" },
    { title: "MDN — CSS scroll snap", url: "https://developer.mozilla.org/en-US/docs/Web/CSS/CSS_scroll_snap" },
    { title: "MDN — scroll-snap-type", url: "https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/scroll-snap-type" },
    { title: "MDN — scroll-snap-align", url: "https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/scroll-snap-align" },
  ],
};

export default term;
