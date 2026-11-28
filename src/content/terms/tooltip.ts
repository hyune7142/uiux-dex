import type { Term } from "../schema";

const term: Term = {
  slug: "tooltip",
  nameKo: "툴팁",
  nameEn: "Tooltip",
  category: "components",
  subcategory: "overlay",
  aliases: ["툴 팁", "tooltip", "tool tip", "도움말 말풍선", "마우스 올리면 뜨는 설명", "hover 설명"],
  tagline: "마우스를 올리거나 초점이 가면 뜨는 짧은 설명 한 줄",
  summary: "요소에 마우스를 올리거나 키보드 초점이 가면 그 옆에 뜨는 짧은 설명. 글만 있고 누를 것이 없으며, 마우스·초점이 떠나면 사라진다.",
  usage: [
    "아이콘만 있는 버튼의 이름을 알려 줄 때('삭제', '공유').",
    "한 줄 안팎의 보충 설명. 링크·버튼이 필요하면 팝오버를 쓴다.",
    "터치 화면에는 마우스 올리기가 없어 툴팁만으로 중요한 정보를 주지 않는다.",
    "차트의 데이터 점에는 일반 툴팁이 아니라 차트 툴팁 — 값 여러 개·축 묶음·눌러 고정이 다르다(T-18).",
  ],
  confusables: [
    { slug: "popover", diff: "툴팁은 올리거나 초점이 가면 뜨는 글 한 줄이고 누를 것이 없다. 팝오버는 눌러서 열고 안에 버튼이 있을 수 있다." },
    { slug: "label", diff: "라벨은 입력칸 옆에 늘 보이는 이름이다. 칸 이름을 툴팁에만 두면 평소엔 보이지 않아 라벨 역할을 못 한다." },
    { slug: "coachmark", diff: "코치마크는 처음 쓰는 사람에게 앱이 먼저 띄워 기능을 짚어 주는 안내이고, 툴팁은 올리거나 초점을 줄 때마다 뜨는 이름 한 줄이다." },
    { slug: "icon-button", diff: "아이콘 버튼은 누르는 버튼 자체이고, 툴팁은 그 버튼의 이름을 보여 주는 이름표다. 아이콘 버튼에는 aria-label도 따로 준다." },
    { slug: "hover-card", diff: "호버 카드는 사진·소개·링크가 든 큰 미리보기 카드로 안의 링크를 누를 수 있다. 툴팁은 글 한 줄이고 누를 것이 없다." },
    { slug: "toggletip", diff: "토글팁은 툴팁처럼 생겼지만 버튼을 눌러야 열리고 다시 누르거나 Esc로 닫으며, 안에 상호작용 요소를 담을 수 있다(카본). 툴팁은 올리거나 초점이 가면 뜨는 짧은 글이다." },
    { slug: "kbd", diff: "키보드 키 표시는 누를 키를 자판 모양으로 보이는 글 요소다. 툴팁 안에 단축키를 함께 적을 때 쓴다." },
    { slug: "chat-bubble", diff: "채팅 말풍선은 대화 기록에 남는 메시지 하나다. 툴팁은 올리거나 초점을 두면 잠깐 뜨는 설명으로, '말풍선'이라 불려도 대화가 아니다." },
    { slug: "chart-tooltip", diff: "차트 툴팁은 데이터 점의 값 여러 개를 보이고, 축을 따라 묶이거나 눌러 고정된다. 툴팁은 버튼·아이콘에 붙는 한 줄 설명. 라이브러리도 이름이 다르다 — MUI ChartsTooltip, 섀드씨엔 ChartTooltip." },
  ],
  prompts: {
    ko: "아이콘만 있는 '삭제' 버튼에 툴팁을 달아 줘. 마우스를 올리거나 키보드 초점이 가면 버튼 위에 '삭제'가 뜨고, 툴팁 위로 마우스를 옮겨도 사라지지 않게, Esc로 닫히게 해 줘. 버튼은 aria-describedby로 툴팁(role=\"tooltip\")과 연결하고 버튼 자체에도 aria-label=\"삭제\"를 줘.",
    en: "Add a tooltip to the icon-only 'Delete' button. Show 'Delete' above it on hover or keyboard focus, keep it visible while the pointer moves onto it, and dismiss it with Esc. Link it with aria-describedby to a role=\"tooltip\" element, and give the button aria-label=\"Delete\" as well.",
    wrong: [
      { text: "도움말 팝오버 띄워 줘", slug: "popover", why: "눌러야 열리는 팝오버가 나온다. 올리기만 해도 뜨는 짧은 설명이면 툴팁." },
      { text: "title 속성으로 설명 넣어 줘", why: "브라우저 기본 말풍선은 키보드 초점으로 뜨지 않고 늦게 떠서 툴팁 역할을 제대로 못 한다." },
    ],
  },
  anatomy: {
    markup: ["트리거 버튼 + role=\"tooltip\" 요소. 버튼은 aria-describedby로 툴팁을 가리킨다.", "툴팁 안에는 초점 받는 요소를 넣지 않는다."],
    aria: ["role=\"tooltip\"은 설명(description)이다. 이름이 필요한 아이콘 버튼은 aria-label도 따로 준다."],
    keyboard: [
      "초점이 가면 뜨고 떠나면 사라진다. Esc로 바로 닫을 수 있어야 한다.",
      "마우스를 툴팁 위로 옮겨도 사라지지 않아야 한다(WCAG 1.4.13 마우스 올리기·초점 콘텐츠).",
    ],
  },
  sources: [
    { title: "WAI-ARIA APG — Tooltip Pattern", url: "https://www.w3.org/WAI/ARIA/apg/patterns/tooltip/" },
    { title: "WCAG 2.2 — Understanding 1.4.13 Content on Hover or Focus", url: "https://www.w3.org/WAI/WCAG22/Understanding/content-on-hover-or-focus.html" },
    { title: "Material Design 3 — Tooltips", url: "https://m3.material.io/components/tooltips/overview" },
  ],
};

export default term;
