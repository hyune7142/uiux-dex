import type { Term } from "../schema";

const term: Term = {
  slug: "stack",
  nameKo: "스택(쌓기 배치)",
  nameEn: "Stack",
  category: "layout-patterns",
  subcategory: "layout-foundation",
  aliases: ["스택", "쌓기 배치", "세로 쌓기", "가로 쌓기", "간격 있는 묶음", "stack", "stack layout", "VStack", "HStack", "inline stack", "flex gap"],
  tagline: "자식들을 한 방향으로 같은 간격을 두고 쌓는 틀",
  summary:
    "자식 요소들을 세로(또는 가로) 한 줄로 쌓고, 그 사이 간격을 한 값으로 정하는 배치 틀. 애틀래시안: 스택은 flexbox로 직계 자식의 세로 배치를 다루며, 정렬과 자식 사이 간격(디자인 토큰)을 정한다 — 가로는 Inline. 프라이머: Stack은 반응형 가로·세로 흐름을 만드는 레이아웃 컴포넌트, '항목 사이에 간격이 있는 단순한 컨테이너'.",
  table: {
    head: ["디자인 시스템", "방향 · 간격 · 정렬"],
    rows: [
      ["애틀래시안 Stack / Inline", "Stack은 세로, 가로는 Inline. space(토큰)·alignInline·alignBlock"],
      ["프라이머 Stack", "direction(vertical·horizontal), gap(줄이면 condensed, 없애면 none), align, justify(space-between 등)"],
    ],
  },
  usage: [
    "폼 칸·카드 안 글·설정 줄처럼 같은 간격으로 쌓이는 것.",
    "간격을 자식의 margin이 아니라 부모의 gap 하나로 정해, 항목을 빼고 넣어도 간격이 흐트러지지 않게(이 사전의 설명).",
    "간격 값은 간격 단계(토큰)에서 고른다 — 애틀래시안 space는 디자인 토큰.",
  ],
  confusables: [
    { slug: "grid-system", diff: "그리드 시스템은 행과 열 두 방향으로 나누는 체계이고, 스택은 한 방향으로만 쌓는 틀이다." },
    { slug: "spacing-scale", diff: "간격 단계는 쓸 수 있는 간격 값의 목록이고, 스택은 그 값 하나를 골라 자식 사이에 고르게 넣는 배치 틀이다." },
  ],
  prompts: {
    ko: "설정 화면 카드 안을 세로 스택으로 만들어 줘: display: flex, flex-direction: column, gap: 16px(간격 토큰 space-400). 줄 안 아이콘·글·스위치는 가로 스택으로 가운데 정렬하고 스위치만 끝으로 밀어 줘.",
    en: "Lay out the settings card as a vertical stack: display: flex, flex-direction: column, gap: 16px (spacing token space-400). Inside each row, use a horizontal stack with centered icon, label and switch, pushing the switch to the end.",
    wrong: [
      { text: "요소마다 margin-bottom 16px 줘", why: "마지막 항목 아래에도 여백이 남고, 항목을 숨기면 간격이 어긋난다. 부모 gap으로 간격을 정하는 '스택'으로 말한다." },
      { text: "그리드로 배치해 줘", slug: "grid-system", why: "열이 여러 개인 격자가 나올 수 있다. 한 줄로 쌓기만 하면 '세로 스택'." },
    ],
  },
  anatomy: {
    markup: ["display: flex; flex-direction: column | row; gap: <간격>. 목록이면 <ul>을 스택으로(이 사전의 설명)."],
    aria: ["배치 틀이라 ARIA가 필요 없다. 보이는 순서와 문서 순서를 같게 둔다(이 사전의 설명)."],
    keyboard: ["키보드 조작은 없다. flex의 order·row-reverse로 보이는 순서만 바꾸면 Tab 순서와 어긋난다(이 사전의 설명)."],
  },
  sources: [
    { title: "Atlassian Design — Stack (usage)", url: "https://atlassian.design/components/primitives/stack/usage" },
    { title: "Primer — Stack", url: "https://primer.style/product/components/stack/" },
  ],
};

export default term;
