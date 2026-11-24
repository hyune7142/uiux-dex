import type { Term } from "../schema";

const term: Term = {
  slug: "floating-action-button",
  nameKo: "플로팅 버튼",
  nameEn: "Floating action button (FAB)",
  category: "components",
  subcategory: "action",
  aliases: ["FAB", "팹", "플로팅 액션 버튼", "떠 있는 버튼", "둥둥 버튼", "floating button", "floating action button", "extended FAB", "확장 플로팅 버튼"],
  tagline: "화면 구석에 떠서 그 화면의 대표 동작 하나를 하는 버튼",
  summary:
    "스크롤해도 화면 오른쪽 아래 같은 자리에 떠 있는 둥근 버튼. 그 화면에서 가장 중요한 동작 하나(새 메모·글쓰기·작성)만 맡는다. 글자가 함께 있는 넓은 모양은 '확장 플로팅 버튼'이라 부른다(Material Design).",
  usage: [
    "메일 쓰기, 새 메모처럼 그 화면의 핵심 동작이 딱 하나일 때. 화면마다 하나만 둔다.",
    "삭제·보관처럼 위험하거나 덜 중요한 동작, 여러 동작 묶음에는 쓰지 않는다 — 그건 메뉴 버튼이다.",
    "목록 마지막 항목·하단 탭바·스낵바를 가리지 않게 여백을 두고, 아이콘만 있으면 이름(aria-label)을 꼭 준다.",
  ],
  confusables: [
    { slug: "menu-button", diff: "메뉴 버튼은 눌러서 여러 동작 중 하나를 고르고, 플로팅 버튼은 화면의 대표 동작 하나를 바로 한다." },
    { slug: "bottom-tab-bar", diff: "하단 탭바는 앱 구역 사이를 이동하는 메뉴이고, 플로팅 버튼은 이동이 아니라 동작(새로 만들기)을 한다." },
    { slug: "snackbar", diff: "스낵바는 아래에서 잠깐 뜨는 안내다. 둘이 같은 자리에 겹치지 않게 스낵바가 뜨면 플로팅 버튼을 위로 비켜 준다." },
    { slug: "fitts-law", diff: "피츠의 법칙은 누를 곳이 크고 가까울수록 빨리 누른다는 원리이고, 플로팅 버튼은 그 원리대로 엄지 닿는 곳에 크게 띄운 버튼 UI다." },
    { slug: "back-to-top", diff: "맨 위로 버튼은 같은 오른쪽 아래에 떠 있어도 페이지를 꼭대기로 옮길 뿐 행동을 실행하지 않는다. 둘을 겹치지 않게 둔다." },
    { slug: "icon-button", diff: "아이콘 버튼은 제자리에 놓인 작은 그림 버튼이다. 플로팅 버튼은 화면 구석에 떠서 대표 동작 하나를 맡는다." },
    { slug: "speed-dial", diff: "스피드 다이얼은 플로팅 버튼을 누르면 관련 동작 몇 개가 펼쳐지는 것이다. 플로팅 버튼은 누르면 한 가지 일을 바로 한다." },
  ],
  prompts: {
    ko: "메모 목록 화면 오른쪽 아래에 '새 메모' 플로팅 버튼을 고정해 줘. 처음엔 아이콘+글자인 확장 플로팅 버튼, 아래로 스크롤하면 아이콘만 남게 줄이고 위로 올리면 다시 펼쳐. 진짜 <button>에 aria-label=\"새 메모\", 목록 끝이 가리지 않게 아래 여백을 버튼 높이만큼 줘.",
    en: "Pin a 'New note' floating action button to the bottom-right of the notes list. Start as an extended FAB (icon + text), shrink to icon-only when scrolling down and expand again when scrolling up. Use a real <button> with aria-label=\"New note\", and add bottom padding to the list so the last item isn't covered.",
    wrong: [
      { text: "오른쪽 아래에 메뉴 버튼 띄워 줘", slug: "menu-button", why: "여러 동작이 펼쳐지는 메뉴가 나온다. 동작 하나를 바로 하려면 플로팅 버튼." },
      { text: "하단에 글쓰기 탭 넣어 줘", slug: "bottom-tab-bar", why: "하단 탭바의 한 칸으로 들어가 이동 메뉴처럼 보인다." },
    ],
  },
  anatomy: {
    markup: ["<button>을 position: fixed(또는 sticky)로 오른쪽 아래에 둔다. 아이콘은 aria-hidden.", "아래 안전 영역(env(safe-area-inset-bottom))과 하단 탭바 높이만큼 띄운다."],
    aria: ["아이콘만이면 aria-label로 이름('새 메모'). 확장 모양의 보이는 글자와 이름을 같게.", "누를 자리 24×24 이상(WCAG 2.5.8), 보통 56px."],
    keyboard: ["화면 위에 떠 있어도 Tab 순서는 문서 순서다 — 주요 내용 뒤나 앞, 뜻에 맞는 자리에 둔다.", "Enter·Space로 실행."],
  },
  sources: [
    { title: "Material Design 3 — FAB", url: "https://m3.material.io/components/floating-action-button/overview" },
    { title: "Material Design 3 — Extended FAB", url: "https://m3.material.io/components/extended-fab/overview" },
    { title: "WCAG 2.2 — Understanding 2.5.8 Target Size (Minimum)", url: "https://www.w3.org/WAI/WCAG22/Understanding/target-size-minimum.html" },
  ],
};

export default term;
