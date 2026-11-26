import type { Term } from "../schema";

const term: Term = {
  slug: "divider",
  nameKo: "구분선",
  nameEn: "Divider (separator)",
  category: "components",
  subcategory: "content",
  aliases: ["디바이더", "구분 선", "가로줄", "세로 구분선", "선 긋기", "hr", "divider", "separator", "horizontal rule", "rule"],
  tagline: "내용 묶음 사이를 가르는 얇은 선 하나",
  summary:
    "목록 줄 사이, 설정 묶음 사이, 도구 막대의 버튼 무리 사이에 긋는 얇은 가로·세로 선. 라딕스는 구분선을 '내용을 눈으로 또는 뜻으로 나누는 것'으로 정의하고, 꾸밈용(decorative)이면 화면 낭독기에서 빼는 선택지를 둔다. HTML의 <hr>은 '주제가 바뀌는 곳'이라는 뜻을 가져 화면 낭독기가 '구분선'으로 읽고(역할 separator), 꾸밈일 뿐인 선은 CSS 테두리로 그린다. 선이 너무 많으면 오히려 시끄러워지므로, 여백만으로 묶음이 보이면 선을 빼는 것이 먼저다.",
  usage: [
    "설정·메뉴처럼 성격이 다른 묶음을 나눌 때, 빽빽한 목록 줄을 구별할 때.",
    "여백·제목만으로 묶음이 드러나면 선을 긋지 않는다. 줄마다 선을 넣으면 눈이 선을 읽느라 바쁘다.",
    "뜻이 있는 구분(주제 바뀜)은 <hr>, 꾸밈 선은 border. 도구 막대 안의 세로 선은 role=\"separator\" aria-orientation=\"vertical\".",
  ],
  confusables: [
    { slug: "toolbar", diff: "툴바는 버튼을 한 줄에 묶은 막대다. 그 안에서 버튼 무리를 나누는 세로 선이 구분선(role=\"separator\")이다." },
    { slug: "list", diff: "목록은 줄들의 묶음 전체다. 구분선은 그 줄 사이에 긋는 얇은 선 하나일 뿐이다." },
    { slug: "splitter", diff: "분할 조절 막대는 초점을 받는 separator로, 끌거나 화살표로 옮겨 두 칸 크기를 바꾼다(APG). 구분선은 움직이지 않는 선이다." },
    { slug: "proximity", diff: "근접성은 선 없이 여백의 크기만으로 묶고 가르는 원리다. 이 사전의 설명: 여백만으로 묶음이 보이면 구분선은 덧붙인 장식이 된다." },
    { slug: "border", diff: "테두리는 면을 둘러싸는 경계선이고, 구분선은 내용 사이를 가르는 선 하나다. 애틀래시안은 둘에 같은 기본 두께 1px(border.width)를 쓴다." },
  ],
  prompts: {
    ko: "설정 화면에서 '계정'·'알림'·'개인정보' 묶음 사이에만 구분선을 넣어 줘. 1px var(--line) 색, 위아래 16px 여백, 묶음 안 줄 사이에는 선 없이 여백만. 묶음 사이 선은 <hr>, 꾸밈 선은 CSS 테두리로.",
    en: "In the settings screen, add dividers only between the 'Account', 'Notifications' and 'Privacy' groups: 1px in var(--line), 16px space above and below, and no lines between rows inside a group — spacing only. Use <hr> between groups and plain CSS borders for decorative lines.",
    wrong: [
      { text: "줄마다 선 그어 줘", why: "모든 줄에 선이 생겨 묶음이 오히려 안 보인다. '묶음 사이에만 구분선'이라고 말한다." },
      { text: "버튼 사이에 막대기 넣어 줘", slug: "toolbar", why: "글자 '|'가 들어가 화면 낭독기가 '세로 막대'라고 읽는다. 툴바 안이면 role=\"separator\" 세로 구분선." },
    ],
  },
  anatomy: {
    markup: ["주제 바뀜: <hr>. 꾸밈: border-top 또는 aria-hidden 요소.", "세로 구분선: role=\"separator\" aria-orientation=\"vertical\" (툴바·메뉴 안)."],
    aria: ["<hr>은 역할 separator로 읽힌다. 꾸밈 선을 <hr>로 남발하면 '구분선'이 계속 읽힌다.", "선은 바탕과 3:1 대비가 필요 없지만, 선만으로 묶음 뜻을 알리면 제목도 함께 둔다."],
    keyboard: ["키 조작은 없다. (끌어서 크기를 바꾸는 분할 막대는 초점을 받는 다른 위젯이다.)"],
  },
  sources: [
    { title: "Material Design 3 — Divider", url: "https://m3.material.io/components/divider/overview" },
    { title: "MDN — <hr>: The Thematic Break element", url: "https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/hr" },
    { title: "MDN — ARIA: separator role", url: "https://developer.mozilla.org/en-US/docs/Web/Accessibility/ARIA/Reference/Roles/separator_role" },
    { title: "Radix Primitives — Separator", url: "https://www.radix-ui.com/primitives/docs/components/separator" },
  ],
};

export default term;
