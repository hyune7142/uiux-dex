import type { Term } from "../schema";

const term: Term = {
  slug: "side-sheet",
  nameKo: "사이드 시트",
  nameEn: "Side sheet",
  category: "components",
  subcategory: "overlay",
  aliases: ["옆 시트", "오른쪽 패널", "사이드 패널", "슬라이드 패널", "상세 패널", "side sheet", "side panel", "slide-over", "slideover"],
  tagline: "옆에서 나와 지금 화면의 상세·설정을 보여 주는 판",
  summary:
    "화면 옆(보통 오른쪽)에서 미끄러져 나와 지금 보는 내용의 상세·필터·편집 칸을 보여 주는 판. 목록을 그대로 둔 채 한 줄의 자세한 정보를 옆에서 보거나 고칠 수 있다. 뒤 화면을 어둡게 막는 모달 사이드 시트와, 막지 않고 나란히 두는 표준 사이드 시트가 있다. 메뉴를 담는 드로어와 모양은 비슷하지만 담는 것이 '이동 메뉴'가 아니라 '지금 화면의 보조 내용'이다.",
  usage: [
    "목록·표에서 한 줄을 눌러 상세를 보거나 고칠 때(페이지를 옮기지 않고).",
    "필터·속성 같은 보조 설정을 넓은 화면 옆에 펼칠 때.",
    "휴대폰처럼 좁은 화면에서는 화면 전체 또는 바텀시트로 바꾼다.",
  ],
  confusables: [
    { slug: "drawer", diff: "드로어는 옆에서 나오는 '사이트 메뉴' 판이다. 사이드 시트는 옆에서 나오지만 지금 화면의 상세·필터 같은 '보조 내용'을 담는다." },
    { slug: "bottom-sheet", diff: "바텀시트는 아래에서 올라오는 판으로 휴대폰에 맞다. 사이드 시트는 옆에서 나와 넓은 화면에서 본문과 나란히 쓰기 좋다." },
    { slug: "modal", diff: "모달은 화면 가운데 떠서 흐름을 멈춘다. 사이드 시트는 옆에 붙어 본문을 일부만 가리고, 표준형은 뒤 화면을 막지도 않는다." },
  ],
  prompts: {
    ko: "주문 표에서 한 줄을 누르면 오른쪽에서 사이드 시트가 나와 그 주문의 상세(상품·주소·상태)를 보여 주게 해 줘. <dialog> showModal로 오른쪽에 붙이고 폭 400px, 제목에 aria-labelledby, 닫기 버튼과 Esc로 닫으면 누른 줄로 초점이 돌아가게. 390px 폭에서는 화면 전체를 덮어.",
    en: "When an order row is pressed, slide in a side sheet from the right showing that order's details (items, address, status). Use a <dialog> with showModal pinned to the right, 400px wide, labelled by its heading via aria-labelledby, and close with a close button or Esc returning focus to the row. At 390px width it covers the full screen.",
    wrong: [
      { text: "주문 상세 드로어", slug: "drawer", why: "사이트 메뉴를 담는 내비게이션 드로어(보통 왼쪽)가 나올 수 있다. 상세를 옆에 띄우면 '사이드 시트'." },
      { text: "주문 상세 모달", slug: "modal", why: "화면 가운데 창이 떠서 표를 가린다. 옆에 붙여 표를 보며 확인하려면 '사이드 시트'." },
    ],
  },
  anatomy: {
    markup: ["모달형: <dialog>를 showModal()로 열고 오른쪽 끝에 높이 전체로 붙인다. 표준형: 본문 옆 <aside>.", "머리(제목·닫기) + 내용(스크롤) + 필요하면 아래 버튼 줄(저장·취소)."],
    aria: ["창 이름은 제목을 aria-labelledby로.", "여는 요소에 aria-haspopup=\"dialog\"(모달형) 또는 aria-expanded·aria-controls(표준형)."],
    keyboard: ["모달형: 열리면 안으로 초점, Tab은 안에서만, Esc로 닫고 여는 요소로 초점 복귀.", "표준형: 초점을 가두지 않는다. 닫기 버튼으로 접는다."],
  },
  sources: [
    { title: "Material Design 3 — Side sheets", url: "https://m3.material.io/components/side-sheets/overview" },
    { title: "WAI-ARIA APG — Dialog (Modal) Pattern", url: "https://www.w3.org/WAI/ARIA/apg/patterns/dialog-modal/" },
  ],
};

export default term;
