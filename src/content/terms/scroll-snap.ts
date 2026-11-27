import type { Term } from "../schema";

const term: Term = {
  slug: "scroll-snap",
  nameKo: "스크롤 스냅",
  nameEn: "Scroll snap",
  category: "motion",
  subcategory: "scroll",
  aliases: ["스크롤 스냅", "스냅 스크롤", "칸 맞춤 스크롤", "scroll snap", "scroll-snap", "scroll-snap-type", "snap scrolling"],
  tagline: "스크롤을 멈추면 정해 둔 칸에 딱 맞춰 서기",
  summary:
    "스크롤을 멈출 때 내용이 정해 둔 위치(스냅 위치)에 맞춰 서게 하는 것. MDN: 스냅 위치를 정해 스크롤 컨테이너 안의 넘치는 내용을 사용자가 스크롤할 때 그 위치에 맞춰지게 하는 CSS 속성들. W3C CSS Scroll Snap: '스냅 위치'로 팬·스크롤 동작을 다루는 기능. web.dev는 페이지로 나뉜 글과 이미지 캐러셀을 흔한 예로 든다.",
  table: {
    head: ["scroll-snap-type 값", "뜻 (MDN)"],
    rows: [
      ["mandatory", "스크롤이 멈추면 반드시 스냅 위치에 맞춘다"],
      ["proximity", "스냅 위치에 맞출 수도 있다 — 맞출지는 브라우저가 정한다"],
    ],
  },
  usage: [
    "가로로 넘기는 카드 목록·캐러셀에서 카드가 반쯤 잘린 채 멈추지 않게.",
    "세로로 한 화면씩 넘기는 화면에도 쓴다(이 사전의 설명).",
    "컨테이너에 scroll-snap-type, 자식에 scroll-snap-align을 준다(MDN).",
  ],
  confusables: [
    { slug: "horizontal-scroll", diff: "가로 스크롤 목록은 옆으로 넘기는 목록(배치)이고, 스크롤 스냅은 그 목록이 멈출 때 칸에 맞춰 서게 하는 동작이다." },
    { slug: "carousel", diff: "캐러셀은 한 장씩 넘기는 컴포넌트(버튼·표시점·자동 넘김 포함)이고, 스크롤 스냅은 스크롤을 칸에 맞추는 CSS 동작이다. web.dev는 캐러셀을 스냅의 흔한 예로 든다." },
    { slug: "smooth-scrolling", diff: "부드러운 스크롤은 이동을 순간이 아니라 미끄러지듯 하게 하고, 스크롤 스냅은 멈출 자리를 정한다." },
  ],
  prompts: {
    ko: "상품 카드 가로 목록에 스크롤 스냅을 넣어 줘: 컨테이너에 scroll-snap-type: x mandatory, 카드에 scroll-snap-align: start. 첫 카드 왼쪽 여백은 scroll-padding으로 맞추고, 카드가 반쯤 잘린 채 멈추지 않게 해 줘.",
    en: "Add scroll snap to the horizontal product card list: scroll-snap-type: x mandatory on the container, scroll-snap-align: start on cards, align the first card with scroll-padding, and never stop with a card half cut off.",
    wrong: [
      { text: "캐러셀로 만들어 줘", slug: "carousel", why: "이전·다음 버튼과 자동 넘김까지 붙은 캐러셀이 나온다. 손으로 넘기다 칸에 맞추기만 원하면 '스크롤 스냅'." },
    ],
  },
  anatomy: {
    markup: ["컨테이너: overflow + scroll-snap-type: x mandatory | proximity. 자식: scroll-snap-align: start | center | end(MDN)."],
    aria: ["스냅은 보이는 동작이라 ARIA가 필요 없다. 목록이면 목록 구조(ul/li)와 이름을 둔다(이 사전의 설명)."],
    keyboard: ["화살표·Tab으로 옮겨도 스냅 위치에 맞춰진다. 초점이 간 카드가 화면 밖에 남지 않게 한다(이 사전의 설명)."],
  },
  sources: [
    { title: "MDN — CSS scroll snap", url: "https://developer.mozilla.org/en-US/docs/Web/CSS/CSS_scroll_snap" },
    { title: "MDN — scroll-snap-type", url: "https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/scroll-snap-type" },
    { title: "W3C — CSS Scroll Snap Module Level 1", url: "https://www.w3.org/TR/css-scroll-snap-1/" },
    { title: "web.dev — Well-controlled scrolling with CSS Scroll Snap", url: "https://web.dev/articles/css-scroll-snap" },
  ],
};

export default term;
