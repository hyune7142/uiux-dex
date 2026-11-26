import type { Term } from "../schema";

const term: Term = {
  slug: "figure-ground",
  nameKo: "전경-배경",
  nameEn: "Figure-ground",
  category: "ux-principles",
  subcategory: "gestalt",
  aliases: ["전경-배경", "전경과 배경", "전경 배경 원리", "도형과 바탕", "figure-ground", "figure/ground", "figure and ground", "law of figure-ground", "앞과 뒤를 가른다"],
  tagline: "보는 것을 앞(전경)과 뒤(배경)로 갈라 앞에 집중한다",
  summary:
    "사람이 보이는 것을 앞에 있는 전경(figure)과 그 둘레의 배경(ground)으로 갈라 지각하는 원리. NN/g는 '전경과 배경을 구분하는 인터페이스 요소를 사용자는 집중하거나 조작할 대상으로 지각한다', IxDF는 '이미지를 전경과 배경으로 나누어 지각하는 방식'이라고 설명한다. 루빈의 꽃병(검은 꽃병이나 마주 보는 두 얼굴)처럼 둘 중 하나로만 보이고 둘을 동시에 보지는 못하는 그림이 대표 예다(IxDF).",
  usage: [
    "창이 뜨면 나머지 화면을 어둡게 하거나 흐리게 해 창을 초점으로 만든다(The Decision Lab). 그림자와 겹침으로 깊이를 주어 카드나 모달 창을 평평한 배경에서 떠오르게 한다(IxDF).",
    "대비로 가른다: 흰 바탕 위 파란 검색 버튼, 크고 채도를 낮춘(muted) 사진 위 글처럼 전경과 배경의 색·모양 대비가 중요한 것을 찾게 한다(IxDF). 물체가 여럿이면 흔히 더 작은 것을 전경으로 본다(The Decision Lab).",
    "흔한 오해 바로잡기: 전경-배경과 다중 안정성(루빈의 꽃병처럼 두 해석이 번갈아 보이는 것)은 같은 것이 아니다. 대개 전경과 배경은 안정적이고, 애매한 그림에서만 번갈아 보인다(IxDF).",
    "글자를 사진 위에 올리면 사진의 밝은 곳·어두운 곳에 따라 대비가 흔들린다 — 글자 대비 4.5:1(WCAG 1.4.3)을 글자가 놓이는 모든 자리에서 지킨다(이 사전의 설명).",
  ],
  confusables: [
    { slug: "gestalt-principles", diff: "게슈탈트 원리는 묶어 보는 원리들의 모음이고, 전경-배경은 그중 앞과 뒤를 가르는 하나다." },
    { slug: "backdrop", diff: "백드롭은 겹친 창 뒤를 덮는 반투명 막이라는 UI 부품이고, 전경-배경은 그 막 덕분에 창이 앞(전경)으로 떠올라 보이는 이유다(The Decision Lab — 뒤를 어둡게·흐리게)." },
    { slug: "modal", diff: "모달은 뒤 화면을 막고 응답을 받는 창 부품이고, 전경-배경은 그 창이 앞에 있다고 보이게 하는 지각 원리다. 뒤를 어둡게 하는 것은 눈에만 주는 신호이고 실제로 막는 일은 inert·aria-modal이 한다." },
  ],
  prompts: {
    ko: "결제 확인 모달에 전경-배경을 적용해 줘. 모달 뒤 화면은 검정 40% 막으로 어둡게 덮고, 모달 판은 흰 바탕에 그림자를 줘. 뒤 화면은 inert로 막고 열면 초점을 모달 제목으로 옮겨 줘.",
    en: "Apply figure-ground to the payment confirmation modal: cover the page behind it with a 40% black scrim, give the modal panel a white surface and a shadow, make the background inert, and move focus to the modal title on open.",
    wrong: [
      { text: "모달을 뒤 화면과 같은 색으로 그림자 없이 띄워 줘", why: "전경과 배경의 대비가 없으면 무엇이 앞인지 가리기 어렵다(IxDF — 대비로 가른다)." },
      { text: "뒤에 막만 깔아 줘", slug: "backdrop", why: "막 부품만 나온다. 뒤 화면을 실제로 막고 초점을 창으로 옮기는 처리는 따로 말해야 한다." },
    ],
  },
  anatomy: {
    markup: [
      "UI 구성 요소가 아니라 지각 원리다. 화면에서는 대비(색·밝기), 그림자·겹침, 뒤를 어둡게·흐리게 덮는 막으로 나타난다.",
      "뒤를 덮는 막은 dialog::backdrop이나 position: fixed 막(예: rgb(0 0 0 / 0.4)), 흐림은 backdrop-filter: blur().",
    ],
    aria: [
      "어둡게 한 것은 눈에만 주는 신호다 — 뒤 화면 막기는 showModal()이나 inert로, 창에는 aria-modal=\"true\"를 준다.",
      "사진 위 글자는 대비 4.5:1 이상(WCAG 1.4.3).",
    ],
    keyboard: ["모달 창이면 Esc로 닫고, 닫으면 연 버튼으로 초점을 돌린다(WAI-ARIA APG 대화 상자 패턴)."],
  },
  sources: [
    { title: "Nielsen Norman Group — Figure/Ground: Gestalt Principle for User Interface Design (Video)", url: "https://www.nngroup.com/videos/figure-ground-gestalt/" },
    { title: "Interaction Design Foundation — What is the Law of Figure-Ground?", url: "https://ixdf.org/literature/topics/law-of-figure" },
    { title: "The Decision Lab — Gestalt Principles", url: "https://thedecisionlab.com/reference-guide/psychology/gestalt-principles" },
    { title: "Interaction Design Foundation — What are the Gestalt Principles? (multistability)", url: "https://ixdf.org/literature/topics/gestalt-principles" },
    { title: "W3C — Understanding SC 1.4.3: Contrast (Minimum)", url: "https://www.w3.org/WAI/WCAG22/Understanding/contrast-minimum.html" },
    { title: "WAI-ARIA APG — Dialog (Modal) Pattern", url: "https://www.w3.org/WAI/ARIA/apg/patterns/dialog-modal/" },
  ],
};

export default term;
