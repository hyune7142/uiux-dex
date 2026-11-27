import type { Term } from "../schema";

const term: Term = {
  slug: "back-to-top",
  nameKo: "맨 위로 버튼",
  nameEn: "Back to top button",
  category: "components",
  subcategory: "action",
  aliases: ["맨위로", "위로 가기", "탑 버튼", "꼭대기로", "스크롤 맨 위로", "back to top", "scroll to top", "go to top", "top button", "위 화살표 버튼"],
  tagline: "긴 페이지에서 한 번에 꼭대기로 돌아가는 버튼",
  summary:
    "긴 페이지를 한참 내려간 사람이 한 번에 페이지 맨 위로 돌아가게 하는 버튼. 닐슨 노먼 그룹(호아 로랭어, 2017) 지침: 화면 4장 이상 긴 페이지에만 두고, 오른쪽 아래에 하나만 고정하며, 몇 화면 내려가 위로 올라가려는 기색이 보일 때 나타나게 하고, 화살표만이 아니라 '맨 위로' 글자를 붙이고, 내용을 가리지 않을 만큼 작게 하되 손가락으로 누를 만큼 크게 만든다. 나타난 뒤에는 움직이지 않는다.",
  usage: [
    "긴 글·긴 목록·무한 스크롤 피드. 짧은 페이지에는 두지 않는다(그냥 올리면 된다).",
    "누르면 맨 위로 이동하고 초점도 맨 위(본문 제목이나 페이지 첫 요소)로 옮긴다 — 화면만 올라가고 초점이 아래에 남으면 키보드 사용자가 다시 아래로 끌려간다.",
    "부드러운 스크롤은 움직임 줄이기 설정이면 바로 이동으로 바꾼다.",
  ],
  confusables: [
    { slug: "floating-action-button", diff: "플로팅 버튼(FAB)은 그 화면의 주 행동(새 글 쓰기)을 실행하는 버튼이다. 맨 위로 버튼은 같은 자리(오른쪽 아래)에 떠 있어도 페이지를 이동시킬 뿐이다. 둘이 겹치지 않게 둔다." },
    { slug: "infinite-scroll", diff: "무한 스크롤은 끝에 닿으면 다음 묶음을 저절로 붙이는 목록 방식이다. 맨 위로 버튼은 그렇게 길어진 페이지에서 꼭대기로 돌아오는 보조 버튼이다." },
    { slug: "footer", diff: "푸터는 페이지 끝의 정보 구역이다. 맨 위로 버튼은 스크롤 중 화면 구석에 떠 있다가 꼭대기로 데려간다. 푸터 안에 '맨 위로' 링크를 두는 방식도 있다." },
    { slug: "table-of-contents", diff: "목차는 원하는 구역 어디로든 건너뛴다. 맨 위로 버튼은 맨 위 한 곳으로만 간다." },
    { slug: "skip-link", diff: "건너뛰기 링크는 시작할 때 메뉴를 건너 본문으로 내려간다. 맨 위로 버튼은 다 읽은 뒤 위로 올라간다." },
    { slug: "smooth-scrolling", diff: "부드러운 스크롤(scroll-behavior: smooth)은 이 버튼을 눌렀을 때 순간 이동 대신 미끄러지듯 올라가게 하는 설정이다." },
  ],
  prompts: {
    ko: "긴 글 페이지에 맨 위로 버튼을 넣어 줘. 화면 높이의 두 배 이상 내려가면 오른쪽 아래(16px 띄움)에 '↑ 맨 위로' 글자 버튼이 나타나고, 누르면 맨 위로 이동하며 초점을 본문 제목(h1, tabindex=-1)으로 옮겨. 부드러운 스크롤은 prefers-reduced-motion이면 끄고, 하단 탭바·FAB와 겹치지 않게 해 줘.",
    en: "Add a back to top button to the long article page: once the user has scrolled more than two viewport heights, show a '↑ Back to top' text button in the bottom-right corner (16px inset). Clicking it scrolls to the top and moves focus to the article heading (h1 with tabindex=-1). Disable smooth scrolling under prefers-reduced-motion and keep it clear of the bottom tab bar and FAB.",
    wrong: [
      { text: "오른쪽 아래 플로팅 버튼 하나 둬", slug: "floating-action-button", why: "화면의 주 행동(만들기 등)을 실행하는 FAB가 나온다. 꼭대기로 돌아가는 버튼이면 '맨 위로 버튼'." },
      { text: "위 화살표 아이콘만 띄워 줘", why: "화살표만으로는 '위로 스크롤'인지 '접기'인지 애매하다. '맨 위로' 글자를 붙이라고 말한다(닐슨 노먼 그룹)." },
    ],
  },
  anatomy: {
    markup: [
      "<a href=\"#top\">맨 위로</a>(꼭대기에 id=\"top\" 요소) 또는 <button>으로 window.scrollTo({ top: 0 }) + 제목.focus().",
      "position: fixed; right: 16px; bottom: 16px. html { scroll-behavior: smooth }는 @media (prefers-reduced-motion: no-preference) 안에만.",
    ],
    aria: [
      "보이는 글자 '맨 위로'가 곧 이름이다. 아이콘만이면 aria-label=\"맨 위로\".",
      "숨길 때는 display: none(또는 hidden)으로 Tab 순서에서도 빠지게 한다 — 투명하게만 숨기면 보이지 않는 버튼에 초점이 간다.",
    ],
    keyboard: [
      "Enter(링크·버튼)·Space(버튼)로 누른다. 누른 뒤 초점이 페이지 맨 위로 옮겨져 다음 Tab이 위에서 시작해야 한다(WCAG 2.4.3).",
      "키보드 사용자는 Home 키(스크롤 영역에 초점이 있을 때)로도 맨 위에 갈 수 있다.",
    ],
  },
  sources: [
    { title: "Nielsen Norman Group — Back-to-Top Button Design Guidelines", url: "https://www.nngroup.com/articles/back-to-top/" },
    { title: "MDN — scroll-behavior", url: "https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/scroll-behavior" },
    { title: "WCAG 2.2 — Understanding 2.4.3 Focus Order", url: "https://www.w3.org/WAI/WCAG22/Understanding/focus-order.html" },
    { title: "WCAG 2.2 — Understanding 2.3.3 Animation from Interactions", url: "https://www.w3.org/WAI/WCAG22/Understanding/animation-from-interactions.html" },
  ],
};

export default term;
