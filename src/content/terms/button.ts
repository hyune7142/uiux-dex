import type { Term } from "../schema";

const term: Term = {
  slug: "button",
  nameKo: "버튼",
  nameEn: "Button",
  category: "components",
  subcategory: "action",
  aliases: ["단추", "주 버튼", "보조 버튼", "고스트 버튼", "텍스트 버튼", "CTA 버튼", "button", "primary button", "secondary button", "ghost button", "text button", "누르는 버튼"],
  tagline: "누르면 지금 이 화면에서 일이 일어나는 것",
  summary:
    "누르면 저장·보내기·열기처럼 '일'이 일어나는 요소. 다른 주소로 '이동'하면 버튼이 아니라 링크다. 한 화면의 버튼은 중요도에 따라 모양을 달리한다 — 가장 중요한 하나는 색을 채운 주 버튼, 나머지는 테두리만 있는 보조 버튼이나 글자만 있는 텍스트(고스트) 버튼으로 낮춘다. HTML <button>을 쓰면 키보드(Enter·Space)와 화면 낭독기 지원이 저절로 따라온다.",
  kinds: {
    parent: "버튼 — 중요도에 따라 모양을 나눈다",
    children: [
      { name: "주 버튼 (Primary)", note: "색을 채운 버튼. 그 화면에서 가장 중요한 동작 하나에만." },
      { name: "보조 버튼 (Secondary)", note: "테두리만 있거나 옅은 바탕. 취소·뒤로처럼 함께 놓이는 덜 중요한 동작." },
      { name: "고스트·텍스트 버튼", note: "테두리도 바탕도 없이 글자만. 카드 안 '더 보기'처럼 가장 가벼운 동작." },
      { name: "위험 버튼 (Destructive)", note: "빨간색. 삭제처럼 되돌리기 어려운 동작 — 보통 확인 창과 함께." },
    ],
  },
  usage: [
    "저장·보내기·장바구니 담기·창 열기처럼 이 화면에서 무언가를 '실행'할 때.",
    "한 구역에 주 버튼은 하나만. 모두 진하게 칠하면 무엇이 중요한지 알 수 없다.",
    "버튼 글은 '확인'보다 '주문하기'처럼 무슨 일이 일어나는지 동사로 쓴다.",
    "누를 수 없는 상태(disabled)는 왜 못 누르는지 옆에 알려 준다. 회색 버튼만 두면 이유를 모른다.",
  ],
  confusables: [
    { slug: "link", diff: "버튼은 이 화면에서 일을 실행하고, 링크는 다른 주소(페이지·구역)로 이동한다. 모양이 아니라 '누르면 어디로 가느냐'로 고른다." },
    { slug: "icon-button", diff: "아이콘 버튼은 글자 없이 그림만 있는 버튼이다. 그림만으로 뜻이 분명할 때만 쓰고, 이름(aria-label)을 따로 준다." },
    { slug: "split-button", diff: "분할 버튼은 기본 동작 버튼 옆에 ▾ 버튼을 붙여 비슷한 다른 동작을 고르게 한다. 버튼은 동작 하나만 한다." },
    { slug: "toggle-button-group", diff: "토글 버튼은 누르면 눌린 채로 남아 켜짐·꺼짐 상태를 가진다(aria-pressed). 보통 버튼은 누를 때마다 같은 일을 하고 상태가 없다." },
    { slug: "visual-hierarchy", diff: "시각적 위계는 여러 요소 중 무엇을 먼저 보게 할지 정하는 원리이고, 버튼은 그 원리가 가장 자주 적용되는 부품이다. 이 사전의 설명: 주 버튼 하나만 채운 강조색, 나머지는 테두리·글자 버튼으로 낮춘다." },
    { slug: "signifier", diff: "시그니파이어는 누를 수 있다고 알리는 단서이고, 둥근 사각형 모양·테두리·입체감이 버튼의 시그니파이어다. 고스트 버튼처럼 단서가 약하면 찾는 데 더 오래 걸린다(NN/g)." },
    { slug: "visual-interference", diff: "시각적 방해는 사용자가 찾는 '해지·거절' 쪽을 옅은 글자 링크로 낮춰 다른 쪽으로 모는 다크 패턴이다(FTC False Hierarchy). 주·보조 버튼으로 무게를 나누는 것 자체는 정상 설계다." },
    { slug: "confirmshaming", diff: "거절 망신 주기는 거절 버튼·링크의 문구를 사용자를 깎아내리는 말로 쓰는 다크 패턴이다. 버튼 문구는 누르면 일어날 일을 그대로 말한다." },
    { slug: "primary-color", diff: "주 버튼·보조 버튼은 버튼의 무게를 나눈 것이고, 주색·보조색은 색 역할이다. 주 버튼에 주색을 쓰는 일이 많을 뿐 — 머티리얼 3는 보조색 역할의 예로 닫는 버튼을 든다." },
    { slug: "disabled-state", diff: "비활성은 버튼이 가질 수 있는 상태 하나다 — disabled는 탭 순서에서 빠지고 aria-disabled는 남는다(USWDS)." },
    { slug: "loading-state", diff: "로딩 상태는 버튼이 눌린 뒤 일이 끝날 때까지 '처리 중'을 보이는 상태다(닐슨 노먼 그룹: 기본 모습 + 이름 왼쪽 스피너)." },
  ],
  prompts: {
    ko: "주문서 아래에 버튼 두 개를 만들어 줘. '주문하기'는 색을 채운 주 버튼, '장바구니로'는 테두리만 있는 보조 버튼. 둘 다 <button type=\"button\">으로, 높이 44px 이상, 키보드 초점이 보이게. 주문 중에는 '주문하는 중…'으로 글을 바꾸고 aria-disabled로 두 번 눌리지 않게 해.",
    en: "Add two buttons under the order form: 'Place order' as a filled primary button and 'Back to cart' as an outlined secondary button. Use <button type=\"button\">, at least 44px tall, with a visible focus ring. While ordering, change the label to 'Placing order…' and use aria-disabled to prevent double submits.",
    wrong: [
      { text: "주문하기 링크 달아 줘", slug: "link", why: "<a>로 만들어져 Space로 눌리지 않고 화면 낭독기가 '링크'라고 읽는다. 이 화면에서 실행하는 동작이면 '버튼'." },
      { text: "주문 토글 버튼", slug: "toggle-button-group", why: "눌린 채 남는 aria-pressed 버튼이 나온다. 한 번 눌러 실행하는 동작이면 그냥 '버튼'." },
    ],
  },
  anatomy: {
    markup: [
      "<button type=\"button\">글</button>. 폼 안에서 보내기면 type=\"submit\". <div onclick>로 만들지 않는다.",
      "중요도는 같은 <button>에 모양(색 채움·테두리·글자만)만 달리해 나타낸다.",
    ],
    aria: [
      "이름은 버튼 안 글자. 글이 없으면 aria-label.",
      "누를 수 없게 할 때 disabled는 초점도 빠진다. 이유를 읽히고 싶으면 aria-disabled=\"true\"로 두고 누름만 막는다.",
    ],
    keyboard: ["Tab으로 초점, Enter·Space로 누른다.", "초점 테두리는 지우지 않는다(:focus-visible)."],
  },
  sources: [
    { title: "WAI-ARIA APG — Button Pattern", url: "https://www.w3.org/WAI/ARIA/apg/patterns/button/" },
    { title: "MDN — <button>", url: "https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/button" },
    { title: "Material Design 3 — Buttons", url: "https://m3.material.io/components/buttons/overview" },
    { title: "Carbon Design System — Button", url: "https://carbondesignsystem.com/components/button/usage/" },
  ],
};

export default term;
