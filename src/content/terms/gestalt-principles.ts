import type { Term } from "../schema";

const term: Term = {
  slug: "gestalt-principles",
  nameKo: "게슈탈트 원리",
  nameEn: "Gestalt principles",
  category: "ux-principles",
  subcategory: "gestalt",
  aliases: ["게슈탈트 원리", "게슈탈트 법칙", "게슈탈트 원칙", "Gestalt principles", "Gestalt laws", "Gestalt laws of grouping", "principles of grouping", "묶음 원리", "그룹화 원리", "지각 조직화 규칙"],
  tagline: "사람은 낱낱이 아니라 묶음과 전체로 본다",
  summary:
    "사람이 화면의 요소를 낱낱이 보지 않고 묶음과 전체로 지각하는 방식을 정리한 원리들. 'Gestalt'는 독일어로 '통일된 전체'라는 뜻이다(IxDF). 막스 베르트하이머·쿠르트 코프카·볼프강 쾰러가 1920년대 독일에서 세운 게슈탈트 심리학에서 나왔다(IxDF — The Decision Lab은 오스트리아와 독일을 들고, 베르트하이머의 1912년 움직임 지각 논문을 출발점으로 본다). Laws of UX는 묶음 원리를 근접성·유사성·연속성·폐쇄성·연결성의 다섯 범주로, The Decision Lab은 흔히 드는 일곱(유사성·근접성·연속·폐쇄·전경-배경·대칭과 질서·공동 운명)으로 소개한다. 공통 영역은 20세기 말 연구가 더한 원리다(NN/g).",
  table: {
    head: ["원리", "무엇이 묶어 보이게 하나", "화면에서 든 예(출처)"],
    rows: [
      ["근접성", "가까이 있음", "문단, 묶은 폼 칸, 검색 결과 하나하나(NN/g·Laws of UX)"],
      ["유사성", "색·모양·크기 같은 겉모습", "같은 링크 색, 알약 모양 하위 분류 링크(NN/g)"],
      ["공통 영역", "같은 테두리·바탕 안", "카드, 바탕색으로 가른 머리·바닥(NN/g)"],
      ["연결성", "선·화살표 같은 눈에 보이는 연결", "선·화살표로 잇기(Laws of UX)"],
      ["단순성(프래그넌츠)", "가장 단순한 해석", "단순한 도형과 아이콘(IxDF)"],
      ["폐쇄성", "빈틈을 메운 완성된 모양", "로고·아이콘, 걸쳐 보이는 캐러셀 항목(NN/g)"],
      ["전경-배경", "앞(전경)과 뒤(배경)의 구분", "창이 뜨면 뒤를 어둡게·흐리게(The Decision Lab)"],
      ["연속성", "매끄럽게 이어지는 선·길", "한 줄 내비게이션(The Decision Lab), 진행 막대(IxDF)"],
      ["공동 운명", "같이 움직임", "펼쳐지는 메뉴(The Decision Lab), 같은 방향으로 나타나는 목록(IxDF)"],
      ["대칭성", "대칭으로 놓임", "가운데 축의 구글 첫 화면(IxDF)"],
    ],
  },
  usage: [
    "원리끼리 겨루기도 한다. 근접성은 색·모양의 유사성을 이길 수 있고, 테두리(공통 영역)는 근접성·유사성을 이길 수 있다(NN/g). 여러 원리가 함께 작용할 때 무엇이 이기는지는 아직 연구할 여지가 많다(The Decision Lab).",
    "전체와 부분: 코프카(Kurt Koffka)의 말은 '전체는 부분의 합과 다르다(The whole is other than the sum of the parts)'다(IxDF·The Decision Lab). IxDF는 이를 아리스토텔레스의 '전체는 부분의 합보다 크다'와 같은 말이 아니라고 구분한다 — 게슈탈트에서 전체는 부분과 다르며 부분과 전혀 관련 없을 수도 있다.",
    "한계도 함께 안다: 원리는 '왜' 묶는지가 아니라 '묶는다'는 사실을 묘사할 뿐이라는 비판, 지나치게 대칭인 화면처럼 원리를 과하게 쓰면 오히려 경험을 해친다는 지적이 있다(The Decision Lab).",
    "묶음은 눈으로 보는 것이라 화면 낭독기에는 전해지지 않는다. 보이는 묶음과 관계는 목록·fieldset·제목 같은 구조로도 똑같이 만든다(WCAG 1.3.1).",
  ],
  confusables: [
    { slug: "proximity", diff: "근접성은 묶음 원리 하나(가까이 있음)이고, 게슈탈트 원리는 근접성을 포함한 지각 원리 전체를 부르는 이름이다." },
    { slug: "similarity", diff: "유사성은 겉모습이 닮은 것끼리 묶이는 원리 하나이고, 게슈탈트 원리는 그런 원리들의 모음이다." },
    { slug: "common-region", diff: "공통 영역은 같은 경계 안을 한 묶음으로 보는 원리 하나로, 처음 게슈탈트 목록에는 없고 나중에 더해졌다(NN/g)." },
    { slug: "uniform-connectedness", diff: "연결성은 선 등으로 이어진 것을 묶는 원리 하나이고, 게슈탈트 원리는 그 모음 전체다." },
    { slug: "pragnanz", diff: "프래그넌츠는 가장 단순한 해석으로 보는 경향이다. Laws of UX는 사람이 물체를 짜인 패턴으로 지각하는 현상을 프래그넌츠라 부르고 묶음 원리들이 이를 설명하려고 나왔다고 쓴다 — 이 사전은 게슈탈트 원리의 하나로 둔다." },
    { slug: "closure", diff: "폐쇄성은 빈틈을 메워 완성된 모양으로 보는 원리 하나이고, 게슈탈트 원리는 그 모음이다." },
    { slug: "figure-ground", diff: "전경-배경은 앞과 뒤를 가르는 원리 하나이고, 게슈탈트 원리는 그 모음이다." },
    { slug: "continuity", diff: "연속성은 선과 길을 따라 이어 보는 원리 하나이고, 게슈탈트 원리는 그 모음이다." },
    { slug: "common-fate", diff: "공동 운명은 같이 움직이는 것을 묶는 원리 하나이고, 게슈탈트 원리는 그 모음이다." },
    { slug: "symmetry", diff: "대칭성은 대칭으로 놓인 것을 묶는 원리 하나이고, 게슈탈트 원리는 그 모음이다." },
  ],
  prompts: {
    ko: "상품 목록 화면을 게슈탈트 원리로 정리해 줘. 한 상품의 사진·이름·가격은 서로 붙여 두고 상품 사이는 넓게 띄우고(근접성), 상품마다 같은 모양의 카드에 넣고(공통 영역·유사성), 누를 수 있는 글자는 모두 같은 링크 색으로 해 줘. 보이는 묶음은 ul/li 목록 구조로도 똑같이 만들어 줘.",
    en: "Organize the product list using Gestalt principles: keep each product's photo, name and price tight together with wider gaps between products (proximity), put every product in the same card shape (common region, similarity), and give all clickable text the same link color. Mirror the visual groups in the markup with a ul/li list.",
    wrong: [
      { text: "게슈탈트 스타일로 꾸며 줘", why: "게슈탈트는 꾸밈 스타일이 아니라 지각 원리다. 무엇을 한 묶음으로 보이게 할지(간격·모양·경계)를 말해야 한다." },
      { text: "요소마다 테두리를 다 둘러 줘", slug: "common-region", why: "공통 영역만 잔뜩 쓰게 된다. 여백만으로 묶음이 보이는 곳의 테두리는 어수선함만 더한다(NN/g)." },
    ],
  },
  anatomy: {
    markup: [
      "UI 구성 요소가 아니라 지각 원리다. 화면에서는 간격(gap·margin), 같은 겉모습(색·모양·크기), 테두리·바탕, 잇는 선, 움직임, 정렬로 나타난다.",
      "보이는 묶음은 HTML 구조로도 같게 짠다 — ul/li, fieldset/legend, 제목이 있는 section.",
    ],
    aria: [
      "보이는 묶음과 관계는 프로그램으로도 알 수 있어야 한다(WCAG 1.3.1) — 목록, 묶음 이름(legend, role=group + aria-labelledby).",
      "색만으로 묶음을 알리지 않는다(WCAG 1.4.1).",
    ],
    keyboard: ["키 조작은 없다. 이 사전의 설명: Tab 순서가 보이는 묶음 사이를 오가며 뒤섞이지 않게 한다(초점 순서는 WCAG 2.4.3)."],
  },
  sources: [
    { title: "Interaction Design Foundation — What are the Gestalt Principles?", url: "https://ixdf.org/literature/topics/gestalt-principles" },
    { title: "Nielsen Norman Group — The Gestalt Principles for User Interface Design (Video)", url: "https://www.nngroup.com/videos/the-gestalt-principles-intro/" },
    { title: "The Decision Lab — Gestalt Principles", url: "https://thedecisionlab.com/reference-guide/psychology/gestalt-principles" },
    { title: "Laws of UX — Law of Proximity (Origins: principles of grouping)", url: "https://lawsofux.com/law-of-proximity/" },
    { title: "Nielsen Norman Group — Proximity Principle in Visual Design", url: "https://www.nngroup.com/articles/gestalt-proximity/" },
    { title: "Nielsen Norman Group — Similarity Principle in Visual Design", url: "https://www.nngroup.com/articles/gestalt-similarity/" },
    { title: "Nielsen Norman Group — The Principle of Common Region: Containers Create Groupings", url: "https://www.nngroup.com/articles/common-region/" },
    { title: "W3C — Understanding SC 1.3.1: Info and Relationships", url: "https://www.w3.org/WAI/WCAG22/Understanding/info-and-relationships.html" },
  ],
};

export default term;
