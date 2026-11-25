import type { Term } from "../schema";

const term: Term = {
  slug: "card",
  nameKo: "카드",
  nameEn: "Card",
  category: "components",
  subcategory: "content",
  aliases: ["카드", "카드 한 장", "카드 컴포넌트", "콘텐츠 카드", "상품 카드", "정보 카드", "타일", "card", "card component", "content card", "tile"],
  tagline: "한 가지 대상의 사진·제목·요약을 담은 둥근 판 한 장",
  summary:
    "상품·글·장소처럼 대상 하나에 대한 사진·제목·짧은 설명·동작을 한 판에 묶어 보여 주는 그릇. 카드 한 장이 그것만으로 뜻이 통해야 하고, 눌러서 더 자세한 내용으로 들어가는 입구 역할을 한다(Nielsen Norman Group). 카본 디자인 시스템은 카드 대신 '타일'이라는 더 단순한 그릇을 두고, 타일로 카드를 만든다고 설명한다. 여러 장을 격자로 늘어놓은 배치는 '카드 그리드'이고, 이 항목은 그 안의 한 장이다.",
  usage: [
    "사진이 중요한 상품·여행지·글을 미리 보여 주고 상세로 안내할 때.",
    "카드 한 장 = 대상 하나. 서로 다른 내용을 한 카드에 섞지 않는다.",
    "카드 전체를 누르게 하려면 제목 링크 하나를 넓히고, 저장·공유 같은 다른 버튼은 꼭 필요한 것만 따로 둔다.",
  ],
  confusables: [
    { slug: "card-grid", diff: "카드 그리드는 같은 크기 카드 여러 장을 격자로 늘어놓은 배치다. 카드는 그 안의 한 장으로, 한 대상의 내용을 담는다." },
    { slug: "hover-card", diff: "호버 카드는 링크에 마우스를 올리면 잠깐 떠오르는 미리보기 판이다. 카드는 페이지 안에 늘 놓여 있다." },
    { slug: "stat-card", diff: "통계 카드는 '매출 1,240만 원 ▲12%'처럼 숫자 하나와 변화를 크게 보여 주는 카드의 한 종류다. 일반 카드는 사진·제목·요약을 담는다." },
    { slug: "list", diff: "목록은 줄 하나에 한 항목을 위아래로 촘촘히 늘어놓아 글을 빨리 훑게 한다. 카드는 사진과 여백이 있어 한 장씩 눈에 들어온다." },
    { slug: "kanban-board", diff: "칸반 보드는 일을 적은 카드를 '할 일·진행 중·완료' 열 사이로 옮기며 상태를 관리하는 판이다. 카드는 그 위에 올라가는 한 장이다." },
    { slug: "media-object", diff: "미디어 객체는 그림 칸 + 글 칸이라는 배치다(MDN). 카드 안에도, 카드 없이 목록 줄에도 쓴다 — 이 사전의 설명." },
    { slug: "common-region", diff: "공통 영역은 같은 경계 안의 것을 한 묶음으로 보는 지각 원리다. 카드의 테두리·바탕이 사진·제목·정보를 한 대상으로 읽히게 하는 이유다(NN/g)." },
  ],
  prompts: {
    ko: "여행지 카드 한 장을 만들어 줘. 위에 16:9 사진, 아래 장소 이름(h3 안 링크)·지역·한 줄 소개, 오른쪽 아래 '저장' 버튼(aria-pressed). 제목 링크를 ::after로 카드 전체 누르기 영역으로 넓히되 저장 버튼은 그 위에 따로 눌리게 해 줘.",
    en: "Build a single travel card: a 16:9 photo on top, then the place name (a link inside an h3), region and a one-line intro, with a 'Save' toggle button (aria-pressed) at the bottom right. Stretch the title link with ::after to make the whole card clickable, but keep the save button separately clickable above it.",
    wrong: [
      { text: "여행지를 카드로 쭉 보여 줘", slug: "card-grid", why: "카드 한 장의 구성이 아니라 여러 장의 배치(카드 그리드)가 나온다. 한 장의 모양을 정하려면 '카드 한 장'이라고 말한다." },
      { text: "장소 이름에 올리면 카드 보여 줘", slug: "hover-card", why: "마우스를 올릴 때 떠오르는 호버 카드가 나온다. 페이지에 늘 놓인 판이면 그냥 '카드'." },
    ],
  },
  anatomy: {
    markup: ["<article> 안에 사진(<img alt>) · 제목(h2·h3 안 <a>) · 설명 · 동작 버튼.", "카드 전체 누르기: 제목 링크의 ::after를 position:absolute; inset:0으로 넓힌다. 링크를 카드 전체에 감싸지 않는다."],
    aria: ["링크 이름은 제목 하나로 짧게 — 카드 전체를 <a>로 감싸면 사진 설명·가격까지 길게 읽힌다.", "사진이 꾸밈이면 alt=\"\"."],
    keyboard: ["Tab은 제목 링크 → 카드 안 버튼 순으로 멈춘다. Enter로 상세로 간다."],
  },
  sources: [
    { title: "Nielsen Norman Group — Cards: UI-Component Definition", url: "https://www.nngroup.com/articles/cards-component/" },
    { title: "Material Design 3 — Cards", url: "https://m3.material.io/components/cards/overview" },
    { title: "Carbon Design System — Tile (tiles versus cards)", url: "https://carbondesignsystem.com/components/tile/usage/" },
  ],
};

export default term;
