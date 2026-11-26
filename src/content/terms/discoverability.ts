import type { Term } from "../schema";

const term: Term = {
  slug: "discoverability",
  nameKo: "발견 가능성",
  nameEn: "Discoverability",
  category: "ux-principles",
  subcategory: "interaction",
  aliases: ["발견 가능성", "discoverability", "discoverable"],
  tagline: "찾지 않아도 기능이 눈에 들어오는가",
  summary:
    "제품 안의 기능·정보를 사용자가 얼마나 쉽게 알아채고 찾는가 — 필요한 선택지와 도구를 보이게, 또는 필요할 때 쉽게 꺼낼 수 있게 하는 것(IxDF). NN/g는 기능·내용을 찾아내는 길을 둘로 나눈다: 사용자가 그것을 찾아 나서는 찾기(finding, 찾기 쉬움 = findability)와, 찾으려던 것이 아닌데 마주치는 발견(discovering). 둘 다 중요하지만 평가하는 조사 방법이 다르다.",
  usage: [
    "숨긴 내비게이션(NN/g): 전역 내비게이션을 햄버거 메뉴 뒤로 숨기면 데스크톱·모바일 모두 경험이 나빠졌고, 영향은 모바일이 데스크톱보다 작고 사이트마다 달랐다. 숨김 여부 말고도 눈에 띄는 정도, 정보 냄새, 맥락, 누를 수 있다는 단서(시그니파이어), 사용자 기대가 모바일 내비게이션의 발견 가능성에 영향을 준다 — 햄버거 메뉴는 모두가 알거나 바로 찾는 것이 아니다.",
    "높이는 방법(IxDF): 분명하고 일관된 내비게이션, 자동 완성·필터가 있는 검색, 크기·색·배치로 만든 시각적 위계, 익숙한 아이콘과 라벨, 복잡한 사이트의 브레드크럼, 새 기능은 툴팁·안내 투어·강조로 알리기, 즉시 피드백, 실제 사용자와 꾸준한 시험.",
    "걸림돌(IxDF): 정보 과부하, 약한 내비게이션·검색, 맞춤화 부족, 바뀌는 사용자 기대. 힉의 법칙을 근거로 보기를 줄이고 다듬으라고도 쓴다.",
  ],
  confusables: [
    { slug: "hamburger-menu", diff: "햄버거 메뉴는 메뉴를 ☰ 버튼 뒤에 숨기는 UI이고, 발견 가능성은 그렇게 숨긴 것을 사용자가 알아채느냐의 문제다. NN/g는 숨긴 내비게이션이 쓰임과 경험 지표를 떨어뜨렸다고 보고한다." },
    { slug: "signifier", diff: "시그니파이어는 무엇을 할 수 있는지 알리는 단서 하나하나이고, 발견 가능성은 그런 단서·배치·내비게이션이 모여 기능이 얼마나 쉽게 눈에 띄는지다. NN/g는 누를 수 있다는 단서를 내비게이션 발견 가능성에 영향을 주는 요인으로 든다." },
  ],
  prompts: {
    ko: "모바일 쇼핑 앱에서 '주문 조회'를 사람들이 못 찾아. 햄버거 메뉴 안에만 두지 말고, 가장 자주 쓰는 네 곳(홈·검색·장바구니·주문 조회)을 하단 탭 바에 글 라벨과 함께 늘 보이게 두고, 나머지는 '더 보기' 탭에 넣어 줘.",
    en: "People can't find 'Order status' in the mobile shopping app. Don't keep it only inside the hamburger menu: put the four most-used destinations (Home, Search, Cart, Order status) in a bottom tab bar with text labels, always visible, and move the rest into a 'More' tab.",
    wrong: [
      { text: "화면을 깔끔하게 모든 메뉴를 햄버거 버튼 안에 넣어 줘", slug: "hamburger-menu", why: "NN/g는 전역 내비게이션을 숨기면 쓰임이 줄고 경험이 나빠졌다고 보고한다. 자주 쓰는 곳은 보이게 둔다." },
      { text: "찾기 쉽게 검색창 하나만 두면 돼", why: "검색은 찾아 나서는 사용자(찾기)를 돕는다(NN/g의 찾기·발견 구분). 무엇이 있는지 모르는 사용자가 마주치게 하는 발견은 검색창 하나로는 돕기 어렵다 — 이 사전의 설명(IxDF는 잘 보이는 검색창·자동완성도 발견을 돕는 방법의 하나로 든다)." },
    ],
  },
  anatomy: {
    markup: ["UI 구성 요소가 아니라 품질이다. 화면에서는 보이는 내비게이션(<nav>), 글 라벨 있는 아이콘, 새 기능 안내, 검색 제안으로 나타난다."],
    aria: ["숨긴 메뉴를 여는 버튼에는 이름('메뉴')과 aria-expanded를 달아 열림·닫힘을 알린다."],
    keyboard: ["숨긴 메뉴도 Tab으로 버튼에 닿고 Enter·Space로 열 수 있어야 한다."],
  },
  sources: [
    { title: "Interaction Design Foundation — Discoverability", url: "https://ixdf.org/literature/topics/discoverability" },
    { title: "Nielsen Norman Group — Findability vs. Discoverability (Video)", url: "https://www.nngroup.com/videos/findability-vs-discoverability/" },
    { title: "Nielsen Norman Group — Hamburger Menus and Hidden Navigation Hurt UX Metrics", url: "https://www.nngroup.com/articles/hamburger-menus/" },
    { title: "Nielsen Norman Group — Beyond the Hamburger: What Makes Navigation Discoverable on Mobile", url: "https://www.nngroup.com/articles/find-navigation-mobile-even-hamburger/" },
  ],
};

export default term;
