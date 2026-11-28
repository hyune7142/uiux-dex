import type { Term } from "../schema";

const term: Term = {
  slug: "card-grid",
  nameKo: "카드 그리드",
  nameEn: "Card grid",
  category: "layout-patterns",
  subcategory: "arrangement",
  aliases: ["카드 목록", "카드 배치", "카드 레이아웃", "격자 목록", "그리드 뷰", "card grid", "card layout", "grid view", "타일 목록", "card view"],
  tagline: "같은 크기 카드를 격자로 반복해 늘어놓은 목록",
  summary:
    "같은 모양·크기의 카드를 가로세로 격자로 반복해 늘어놓은 목록. 카드 하나가 항목 하나(상품·글·장소)이고, 화면 폭에 따라 한 줄의 카드 수가 저절로 바뀐다. 이 사전의 첫 화면도 카드 그리드다.",
  usage: [
    "사진이 중요한 상품·장소·작품을 훑어보며 고를 때. 글 위주로 빠르게 비교하면 목록(리스트)이나 표가 낫다(Nielsen Norman Group).",
    "카드 안 구성(사진·제목·요약·가격)을 모두 같은 순서로 맞춰야 눈이 빨리 훑는다.",
    "카드 전체를 누르게 하려면 제목 링크 하나를 카드 전체로 넓히고, 카드 안에 다른 버튼을 여러 개 겹쳐 두지 않는다.",
  ],
  confusables: [
    { slug: "bento-grid", diff: "벤토 그리드는 크기가 다른 타일로 중요도를 나눈 구성이고, 카드 그리드는 같은 크기 카드의 반복이다." },
    { slug: "carousel", diff: "캐러셀은 한 자리에서 몇 장씩 넘겨 보고, 카드 그리드는 모두 한꺼번에 펼쳐 보여 준다." },
    { slug: "masonry-layout", diff: "마소너리는 가로줄을 버리고 높이 다른 카드를 가장 짧은 단에 채워 세로 빈틈을 없앤다. 카드 그리드는 줄마다 반듯하다." },
    { slug: "grid-system", diff: "그리드 시스템은 단·거터·여백으로 된 보이지 않는 정렬 틀이다. 카드 그리드는 그 틀 위에 같은 크기 카드를 반복한 결과물이다." },
    { slug: "horizontal-scroll", diff: "가로 스크롤 목록은 카드를 한 줄에만 두고 나머지를 옆으로 밀어 보게 한다. 카드 그리드는 폭에 따라 줄을 바꿔 모두 아래로 펼친다." },
    { slug: "data-table", diff: "데이터 표는 같은 속성을 같은 열에 맞춰 숫자를 비교하게 한다. 카드 그리드는 항목 하나를 카드 한 장에 담아 훑어보게 한다." },
    { slug: "card", diff: "카드는 대상 하나를 담은 판 한 장이다. 카드 그리드는 그 카드 여러 장을 같은 크기로 격자에 늘어놓은 배치다." },
    { slug: "image-gallery", diff: "이미지 갤러리는 한 대상의 사진들만 모아 작은 사진을 골라 크게 보게 한다. 카드 그리드는 사진·제목·가격이 있는 카드로 여러 대상 중 하나를 고르게 한다." },
    { slug: "list-screen", diff: "목록 화면은 제목·거르기·개수·항목·페이지 나누기를 담은 화면 전체다. 카드 그리드는 그 화면에서 항목을 늘어놓는 배치 방법 중 하나다." },
    { slug: "pricing-table", diff: "가격표는 요금제 몇 개를 나란히 놓고 값·기능을 줄 맞춰 비교해 하나를 고르게 하는 구역이다(ui-patterns.com). 카드 그리드는 같은 크기 카드를 반복해 훑어보게 한다." },
    { slug: "proximity", diff: "근접성은 가까운 것끼리 한 묶음으로 보이는 지각 원리다. 카드 그리드에서 카드 사이 여백이 카드 하나하나를 따로 보이게 하는 것이 그 예다(The Decision Lab)." },
    { slug: "feed", diff: "피드는 새 글이 계속 붙는 흐름이고, 카드 그리드는 카드를 격자로 놓는 배치다. 안드로이드는 피드를 격자로 놓기도 한다." },
    { slug: "small-multiples", diff: "작은 배수는 같은 차트·같은 축을 묶음마다 되풀이해 비교하게 한다. 카드 그리드는 서로 다른 내용의 카드를 격자로 놓는 배치." },
  ],
  prompts: {
    ko: "상품 목록을 카드 그리드로 만들어 줘. grid-template-columns: repeat(auto-fill, minmax(240px, 1fr)), 간격 16px. 카드는 위에 4:3 사진, 아래 상품명·가격, 모두 같은 높이. <ul>/<li>로 만들고 상품명 링크를 카드 전체 누르기 영역으로 넓혀 줘.",
    en: "Build the product list as a card grid: grid-template-columns: repeat(auto-fill, minmax(240px, 1fr)) with 16px gaps. Each card has a 4:3 image on top and the product name and price below, all cards the same height. Use <ul>/<li> and stretch the product-name link to make the whole card clickable.",
    wrong: [
      { text: "상품을 벤토로 배치해 줘", slug: "bento-grid", why: "카드마다 크기가 달라져 같은 무게의 상품끼리 비교하기 어렵다." },
      { text: "상품 카드 슬라이드로 보여 줘", slug: "carousel", why: "몇 장만 보이고 넘겨야 하는 캐러셀이 나온다." },
    ],
  },
  anatomy: {
    markup: ["<ul> + display: grid; grid-template-columns: repeat(auto-fill, minmax(240px, 1fr)).", "카드는 <li> 안의 <article>, 제목은 제목 태그(h2·h3) 안의 링크."],
    aria: ["목록이라는 것과 개수가 읽히도록 <ul>/<li>를 쓴다.", "카드 전체를 누르는 영역으로 만들 때도 접근성 이름은 제목 하나로 짧게."],
    keyboard: ["카드마다 Tab 한 번(제목 링크). 카드 안에 버튼이 많으면 Tab이 길어진다 — 꼭 필요한 것만 둔다."],
  },
  sources: [
    { title: "Nielsen Norman Group — Cards: UI-Component Definition", url: "https://www.nngroup.com/articles/cards-component/" },
    { title: "Material Design 3 — Cards", url: "https://m3.material.io/components/cards/overview" },
    { title: "MDN — repeat() (auto-fill)", url: "https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Values/repeat" },
    { title: "PatternFly — Card view", url: "https://www.patternfly.org/patterns/card-view" },
  ],
};

export default term;
