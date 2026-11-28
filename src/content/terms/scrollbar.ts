import type { Term } from "../schema";

const term: Term = {
  slug: "scrollbar",
  nameKo: "스크롤 막대",
  nameEn: "Scrollbar",
  category: "components",
  subcategory: "navigation",
  aliases: ["스크롤바", "스크롤 표시", "스크롤 인디케이터", "스크롤 영역", "scrollbar", "scroll bar", "scroll indicator", "scroll area", "ScrollArea", "scrollbar-width", "scrollbar-color", "scrollbar-gutter"],
  tagline: "내용이 더 있고 지금 어디쯤인지 보여 주는 가장자리 막대",
  summary:
    "스크롤되는 영역 가장자리에서 내용이 더 있다는 것과 지금 위치를 보여 주는 막대. NN/g: 내용이 다 보이면 스크롤 막대를 숨긴다 — 막대가 보이면 사람들은 더 있다고 여긴다. 플랫폼의 표준 스크롤 막대를 쓴다. 애플 HIG: 스크롤 뷰는 스크롤을 시작하면 반투명 스크롤 표시를 보이며, macOS에서는 흔히 스크롤 막대라 부른다. MDN: CSS 스크롤 막대 꾸미기 모듈로 폭과 트랙·손잡이 색을 바꾼다.",
  table: {
    head: ["CSS 속성 (MDN)", "하는 일"],
    rows: [
      ["scrollbar-width", "auto(플랫폼 기본) · thin(얇게) · none(막대 없이 스크롤만)"],
      ["scrollbar-color", "손잡이 색과 트랙 색"],
      ["scrollbar-gutter", "막대 자리를 미리 비워 두어 막대가 생길 때 내용이 밀리지 않게"],
    ],
  },
  usage: [
    "NN/g 다섯 지침: 스크롤되는 곳엔 막대를 두고, 다 보이면 숨기고, 막대처럼 보이는 막대를 쓰고, 웹 페이지의 가로 스크롤은 피하고, 중요한 정보는 모두 폴드 위에 둔다.",
    "MDN: 꾸밀 때 손잡이·트랙이 둘레 배경과 충분히 대비되게, 터치로 쓰는 사람을 위해 눌리는 영역을 넉넉히.",
    "HIG: 스크롤 표시가 늘 보이지는 않으니, 가장자리에 내용을 반쯤 걸쳐 더 있다는 걸 알린다.",
  ],
  confusables: [
    { slug: "horizontal-scroll", diff: "가로 스크롤 목록은 옆으로 넘기는 배치이고, 스크롤 막대는 어느 방향이든 스크롤 위치를 보여 주는 막대다. NN/g는 웹 페이지 전체의 가로 스크롤은 피하라고 한다." },
    { slug: "page-indicator", diff: "페이지 표시점은 한 장씩 넘기는 화면에서 몇 번째 장인지 점으로 보이고, 스크롤 막대는 이어지는 스크롤에서 위치를 막대로 보인다. HIG는 페이지 단위 스크롤에 페이지 컨트롤을 쓰라고 한다." },
  ],
  prompts: {
    ko: "사이드 패널 목록의 스크롤 막대를 얇게 꾸며 줘: scrollbar-width: thin, scrollbar-color: var(--muted) transparent, scrollbar-gutter: stable. 막대는 숨기지 말고, 스크롤 상자에 tabindex=\"0\"과 이름을 줘 키보드로도 스크롤되게 해 줘.",
    en: "Style the side panel list scrollbar thin: scrollbar-width: thin, scrollbar-color: var(--muted) transparent, scrollbar-gutter: stable. Don't hide it, and give the scroll box tabindex=\"0\" and a name so it scrolls by keyboard too.",
    wrong: [
      { text: "스크롤바 없애 줘", why: "scrollbar-width: none이면 더 있는 줄 모르고, NN/g는 스크롤되는 곳엔 막대를 두라고 한다. 굵기·색만 바꾸려면 '얇게 꾸며 줘'." },
      { text: "커스텀 스크롤바 만들어 줘", why: "div로 새로 그린 막대는 끌기·휠·키보드를 다시 만들어야 하고 NN/g는 표준 막대를 권한다. CSS로 표준 막대의 색·굵기만 바꾼다." },
    ],
  },
  anatomy: {
    markup: ["overflow: auto인 상자에 브라우저가 막대를 그린다. 꾸밀 때는 scrollbar-width, scrollbar-color, scrollbar-gutter(MDN)."],
    aria: ["표준 막대에는 ARIA가 필요 없다. 직접 그린 막대라면 role=\"scrollbar\"·aria-controls·aria-valuenow가 필요하다(이 사전의 설명 — 그래서 표준 막대를 쓴다)."],
    keyboard: ["스크롤 상자에 초점이 가면 화살표·Page Up/Down·Home/End로 스크롤된다. 안에 초점 갈 요소가 없으면 상자에 tabindex=\"0\"과 이름을 준다(이 사전의 설명)."],
  },
  sources: [
    { title: "NN/g — Scrolling and Scrollbars", url: "https://www.nngroup.com/articles/scrolling-and-scrollbars/" },
    { title: "Apple HIG — Scroll views", url: "https://developer.apple.com/design/human-interface-guidelines/scroll-views" },
    { title: "MDN — CSS scrollbars styling", url: "https://developer.mozilla.org/en-US/docs/Web/CSS/Guides/Scrollbars_styling" },
    { title: "MDN — scrollbar-gutter", url: "https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/scrollbar-gutter" },
  ],
};

export default term;
