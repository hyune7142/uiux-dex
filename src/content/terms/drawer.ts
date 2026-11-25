import type { Term } from "../schema";

const term: Term = {
  slug: "drawer",
  nameKo: "드로어",
  nameEn: "Navigation drawer",
  category: "components",
  subcategory: "navigation",
  aliases: ["드로워", "네비게이션 드로어", "내비게이션 드로어", "사이드 메뉴", "사이드바 메뉴", "drawer", "navigation drawer", "side menu", "옆에서 나오는 메뉴"],
  tagline: "옆에서 미끄러져 나오는 메뉴 판",
  summary: "화면 옆(보통 왼쪽)에서 미끄러져 나오는 메뉴 판. 사이트의 주요 메뉴를 담고, 열리면 뒤 화면을 가린다(모달 드로어).",
  usage: [
    "휴대폰처럼 좁은 화면에서 주요 메뉴를 숨겨 두었다가 펼칠 때(햄버거 버튼과 함께).",
    "넓은 화면에서는 늘 펼쳐 둔 사이드 메뉴(스탠더드 드로어)로 쓰기도 한다.",
    "자주 오가는 메뉴가 3~5개뿐이면 하단 탭바가 더 빠르다.",
  ],
  confusables: [
    { slug: "slide-in", diff: "슬라이드 인은 바깥에서 밀려 들어오는 움직임이고, 드로어는 그 움직임으로 옆에서 열리는 패널이다." },
    { slug: "bottom-sheet", diff: "드로어는 옆에서 나오는 메뉴 판, 바텀시트는 아래에서 올라오는 선택지 판이다." },
    { slug: "hamburger-menu", diff: "햄버거는 줄 세 개 모양의 '버튼'이고, 드로어는 그 버튼을 누르면 나오는 '판'이다." },
    { slug: "sidebar-layout", diff: "사이드바는 본문 옆에 늘 붙어 있어 본문을 가리지 않는다. 드로어는 버튼을 눌러야 나와 본문을 덮는다. 넓은 화면의 사이드바가 좁은 화면에서 드로어로 바뀌곤 한다." },
    { slug: "side-sheet", diff: "사이드 시트도 옆에서 나오지만 메뉴가 아니라 지금 화면의 상세·필터 같은 보조 내용을 담는다." },
    { slug: "side-navigation", diff: "사이드 내비게이션은 본문 옆에 늘 펼쳐져 있다. 드로어는 버튼을 눌러야 나와 본문을 덮는다(좁은 화면에서 사이드 내비가 드로어로 바뀌기도)." },
    { slug: "backdrop", diff: "백드롭은 드로어가 열릴 때 본문 위에 깔리는 어두운 막이다. 드로어는 그 위로 나온 메뉴 판이다." },
  ],
  prompts: {
    ko: "휴대폰 폭에서 헤더의 메뉴 버튼을 누르면 왼쪽에서 내비게이션 드로어가 미끄러져 나오게 해 줘. 뒤 화면은 어둡게 막고(<dialog> showModal), 안에는 <nav>로 메뉴 링크, 지금 페이지는 aria-current=\"page\". Esc나 닫기 버튼으로 닫히고 메뉴 버튼으로 초점이 돌아가게.",
    en: "On mobile, pressing the header's menu button slides a navigation drawer in from the left. Dim and block the page (<dialog> with showModal), put menu links in a <nav>, mark the current page with aria-current=\"page\", and close with Esc or a close button, returning focus to the menu button.",
    wrong: [
      { text: "메뉴를 시트로 띄워 줘", slug: "bottom-sheet", why: "아래에서 올라오는 바텀시트가 나온다. 옆에서 나오는 메뉴 판이면 드로어." },
      { text: "햄버거 만들어 줘", slug: "hamburger-menu", why: "버튼 모양만 만들고 펼쳐지는 판은 빠질 수 있다. '햄버거 버튼을 누르면 드로어가 열린다'까지 말한다." },
    ],
  },
  anatomy: {
    markup: ["모달 드로어: <dialog>를 showModal()로 열고 화면 옆에 붙인다.", "메뉴는 <nav aria-label> 안의 링크 목록. 지금 페이지는 aria-current=\"page\"."],
    aria: ["여는 버튼에 aria-expanded와 aria-controls(또는 aria-haspopup=\"dialog\").", "드로어 이름은 aria-labelledby나 aria-label('메뉴')."],
    keyboard: ["열리면 드로어 안으로 초점, Tab은 안에서만 돈다(모달일 때).", "Esc로 닫고 여는 버튼으로 초점 복귀."],
  },
  sources: [
    { title: "Material Design 3 — Navigation drawer", url: "https://m3.material.io/components/navigation-drawer/overview" },
    { title: "WAI-ARIA APG — Dialog (Modal) Pattern", url: "https://www.w3.org/WAI/ARIA/apg/patterns/dialog-modal/" },
  ],
};

export default term;
