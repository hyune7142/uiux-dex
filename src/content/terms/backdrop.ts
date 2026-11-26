import type { Term } from "../schema";

const term: Term = {
  slug: "backdrop",
  nameKo: "백드롭",
  nameEn: "Backdrop",
  category: "components",
  subcategory: "overlay",
  aliases: ["백드롭", "스크림", "블랭킷", "딤", "딤 처리", "뒤 화면 어둡게", "backdrop", "scrim", "blanket", "overlay", "::backdrop", "Smoke"],
  tagline: "겹침 창 뒤에 깔려 나머지 화면을 덮는 반투명 막",
  summary:
    "모달 다이얼로그 같은 겹침 창이 열릴 때 창 뒤, 나머지 화면 위에 깔리는 막. 애틀래시안은 '모달 다이얼로그나 툴팁 같은 겹친 부품을 위해 밑의 UI를 덮는다'고, 머티리얼 UI(MUI)는 '화면의 특정 요소로 사용자의 주의를 좁힌다'고 설명한다. 막은 창이 아니라 창 뒤의 배경이다. 웹 기본으로는 <dialog>를 showModal()로 열면 그 뒤에 생기는 ::backdrop 가상 요소가 이것이고, MDN은 이것으로 뒤의 내용을 흐리거나 어둡게 할 수 있다고 한다.",
  usage: [
    "모달 다이얼로그·모달 바텀시트·드로어처럼 뒤를 막는 창 뒤에 깐다.",
    "막을 누르면 창을 닫을지는 정하기 나름이다 — 애틀래시안은 창 밖 누르기를 받는 onBlanketClicked를 두고, MUI 예제는 아무 데나 누르면 닫힌다.",
    "MUI는 막만 띄워 불러오는 중(로더)을 보이는 데도 쓸 수 있다고 한다.",
    "애틀래시안 Blanket 패키지는 지금 사용 중단(deprecated)으로 표시돼 있고, 대신 모달 다이얼로그·드로어·팝업을 쓰라고 안내한다.",
  ],
  confusables: [
    { slug: "modal", diff: "모달은 뒤를 막고 먼저 답하게 하는 창 자체다. 백드롭은 그 창 뒤에 깔려 나머지 화면을 덮는 막이다. <dialog>를 showModal()로 열면 브라우저가 ::backdrop을 함께 그린다(MDN)." },
    { slug: "dialog", diff: "다이얼로그는 묻거나 알리는 창이다. showModal()로 연 모달 다이얼로그 뒤에는 ::backdrop이 생기고, show()로 연 모달리스 다이얼로그에는 생기지 않는다(MDN)." },
    { slug: "bottom-sheet", diff: "바텀시트는 아래에서 올라오는 판이다. 뒤를 막는 모달 바텀시트일 때 그 뒤 나머지 화면을 덮는 막이 백드롭이다." },
    { slug: "drawer", diff: "드로어는 옆에서 나오는 메뉴 판이다. 드로어가 열릴 때 본문 위에 깔리는 어두운 막이 백드롭이다." },
    { slug: "figure-ground", diff: "전경-배경은 보는 것을 앞과 뒤로 가르는 지각 원리다. 백드롭이 뒤를 어둡게·흐리게 덮어 창을 전경으로 떠오르게 하는 것이 그 예다(The Decision Lab)." },
    { slug: "glassmorphism", diff: "글래스모피즘은 판 자체가 뒤를 흐리게 비추는 반투명 스타일(backdrop-filter)이다. 백드롭은 모달 뒤 나머지 화면을 덮는 막(::backdrop)이다 — 이름에 둘 다 backdrop이 붙지만 다른 것이다." },
    { slug: "material", diff: "재질은 면의 질감 이름이다. 플루언트는 다이얼로그 같은 막는 부품 아래 화면을 어둡게 눌러 뒤로 물리는 재질을 Smoke라 부른다 — 이 사전의 백드롭이 그 막이다." },
  ],
  prompts: {
    ko: "'메모 삭제' 모달 뒤에 백드롭(스크림)을 깔아 줘. <dialog>를 showModal()로 열고 dialog::backdrop에 반투명 검정(45%)을 줘서 뒤 화면을 덮고, 막을 누르거나 Esc를 누르면 창이 닫히고 여는 버튼으로 초점이 돌아가게.",
    en: "Put a backdrop (scrim) behind the 'Delete note' modal: open a <dialog> with showModal(), give dialog::backdrop a 45% translucent black so it covers the page, and close the dialog when the backdrop is clicked or Esc is pressed, returning focus to the opening button.",
    wrong: [
      { text: "모달에 오버레이 깔아 줘", why: "래딕스는 Dialog.Overlay를 '창이 열렸을 때 화면의 inert 부분을 덮는 층'으로 써서 이 막을 뜻하지만, '오버레이'는 겹쳐 뜨는 창을 두루 부르는 말로도 쓰여 뜻이 갈린다. 창 뒤의 막이면 '백드롭'이나 '스크림'이 분명하다." },
      { text: "삭제 확인 팝업 띄워 줘", slug: "popup", why: "창은 나오지만 뒤에 막을 깔지는 정해지지 않는다. 뒤 화면을 덮으려면 '백드롭'까지 말한다." },
    ],
  },
  anatomy: {
    markup: [
      "웹 기본: showModal()로 연 <dialog>의 ::backdrop에 색을 준다(dialog::backdrop { background: … }). ::backdrop은 화면(뷰포트) 크기의 상자로 최상위 층 요소 바로 밑에 그려진다(MDN).",
      "::backdrop은 전체 화면 요소, showModal()로 연 <dialog>, showPopover()로 연 팝오버 밑에 생긴다(MDN).",
    ],
    aria: [
      "막은 보이는 신호다. 뒤 화면을 실제로 막는 것은 showModal()로, 창 밖 내용을 inert(조작할 수 없음)로 만든다(MDN <dialog>).",
      "이 사전의 설명: 막만 그리고 뒤를 inert로 만들지 않으면 키보드 초점이 막 뒤의 화면으로 갈 수 있다.",
    ],
    keyboard: [
      "막 자체는 초점을 받지 않는다. showModal()로 연 <dialog>는 기본으로 Esc로 닫힌다(MDN).",
      "이 사전의 체험: 막을 누르거나 Esc를 누르면 닫히고, 여는 버튼으로 초점이 돌아온다. '막 색 없애기'를 켜도 뒤 화면은 그대로 막힌다.",
    ],
  },
  sources: [
    { title: "Atlassian Design — Blanket", url: "https://atlassian.design/components/blanket/examples" },
    { title: "MUI — Backdrop", url: "https://mui.com/material-ui/react-backdrop/" },
    { title: "MDN — ::backdrop", url: "https://developer.mozilla.org/en-US/docs/Web/CSS/::backdrop" },
    { title: "MDN — <dialog>", url: "https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/dialog" },
    { title: "Radix Primitives — Dialog (Overlay)", url: "https://www.radix-ui.com/primitives/docs/components/dialog" },
    { title: "Fluent 2 — Material (Smoke)", url: "https://fluent2.microsoft.design/material" },
  ],
};

export default term;
