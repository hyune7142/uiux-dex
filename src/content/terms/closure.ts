import type { Term } from "../schema";

const term: Term = {
  slug: "closure",
  nameKo: "폐쇄성",
  nameEn: "Principle of closure",
  category: "ux-principles",
  subcategory: "gestalt",
  aliases: ["폐쇄성", "폐쇄성의 법칙", "폐쇄성 원리", "닫힘의 법칙", "law of closure", "principle of closure", "빈틈을 메워 본다"],
  tagline: "빈틈이 있어도 메워서 완성된 모양으로 본다",
  summary:
    "일부가 비어 있는 모양도 사람이 빈틈을 메워 완성된 물체로 지각하는 원리. NN/g는 '바깥 자극이 어떤 물체와 부분적으로 맞으면 사람은 빈칸을 채워 완전한 물체로 지각한다'고 정의하고, IxDF는 '불완전하거나 조각난 시각 요소를 완성된 물체로 지각하는 타고난 경향'이라고 설명한다. 게슈탈트 심리학자들이 처음 찾은 원리(근접성·유사성과 함께) 중 하나다(NN/g).",
  usage: [
    "로고와 아이콘에서 자주 쓴다 — PBS·메이저리그 야구 로고, 원이 사각형 위에 겹친 구글 슬라이드 도형 아이콘(NN/g). 그래도 단순한 아이콘이 무엇을 뜻하는지 사용자가 알아보는지 시험하고 분명한 이름표를 붙인다(NN/g).",
    "더 있다고 알리기: 캐러셀에서 다음 항목을 일부만 보여 주면 옆에 더 있으니 밀어 보라는 신호가 된다(NN/g — The Decision Lab도 슬라이더 좌우에 걸친 일부 그림을 예로 든다). 걸친 조각이 너무 작으면 놓친다. NN/g는 다른 둘의 약 40% 크기로 걸친 셋째 버튼을 잘된 예로 든다.",
    "반대로 첫 화면이 꽉 차 보이면 아래에 더 있는 줄 모르는 '완결 착각'이 생긴다(NN/g). 다만 걸쳐 보이게 하는 기법은 화면 크기를 예측할 수 있을 때 잘 맞고, 창 크기가 다양하면 어렵다(NN/g).",
  ],
  confusables: [
    { slug: "gestalt-principles", diff: "게슈탈트 원리는 묶어 보는 원리들의 모음이고, 폐쇄성은 그중 '빈틈을 메워 완성된 모양'으로 보는 하나다." },
    { slug: "continuity", diff: "연속성은 일부가 가려져도 선과 길을 이어 따라가는 것이고, 폐쇄성은 빈틈을 메워 닫힌 모양을 보는 것이다. IxDF는 둘이 밀접하다고 쓴다." },
    { slug: "pragnanz", diff: "프래그넌츠는 복잡하거나 애매한 것을 가장 단순한 해석으로 보는 것이고, 폐쇄성은 비어 있는 부분을 채워 완성된 모양으로 보는 것이다." },
    { slug: "icon-button", diff: "아이콘 버튼은 글자 없이 아이콘만 있는 버튼 부품이고, 폐쇄성은 그 아이콘을 적은 선으로 그려도 완성된 모양으로 알아보게 하는 원리다. 그래도 이름은 따로 필요하다(NN/g)." },
    { slug: "carousel", diff: "캐러셀은 여러 항목을 한 번에 일부만 보여 주는 콘텐츠 부품이고, 폐쇄성은 옆 항목을 일부만 걸쳐 보여 '더 있다'고 알리는 원리다(NN/g·The Decision Lab)." },
  ],
  prompts: {
    ko: "상품 캐러셀에 폐쇄성을 적용해 줘. 다음 카드가 오른쪽에 한 장의 40% 정도 걸쳐 보이게 카드 폭을 줄이고, 밀기 말고도 넘길 수 있게 이전·다음 버튼을 둬 줘.",
    en: "Apply the principle of closure to the product carousel: narrow the cards so about 40% of the next card peeks in on the right, and add previous/next buttons so it can be paged without swiping.",
    wrong: [
      { text: "카드가 화면에 딱 맞게 끊어지게 해 줘", why: "옆 항목이 전혀 안 보이면 더 있다는 신호가 없어 완결 착각이 생길 수 있다(NN/g)." },
      { text: "다음 카드 끝만 살짝 보이게 해 줘", why: "걸친 조각이 너무 작으면 놓치기 쉽다(NN/g)." },
    ],
  },
  anatomy: {
    markup: [
      "UI 구성 요소가 아니라 지각 원리다. 화면에서는 선이 끊긴 아이콘·로고, 상자 끝에서 잘려 보이는 다음 항목으로 나타난다.",
      "걸쳐 보이기: 가로 스크롤 상자 안 항목 폭을 상자보다 좁게(예: flex-basis 70%) 두어 다음 항목이 잘려 보이게 한다.",
    ],
    aria: [
      "아이콘만 있는 버튼에는 이름(aria-label)을 준다.",
      "이 사전의 설명: 걸쳐 보이는 다음 항목은 눈에만 주는 신호다 — 몇 개가 더 있는지는 글자로도(예: '5개 중 1번째') 알린다.",
    ],
    keyboard: ["밀기 동작만으로 넘기게 하지 말고 이전·다음 버튼을 둔다. 끌어서 넘기는 방식이면 단일 포인터 대안이 필요하고(WCAG 2.5.7 끌기 동작), 밀기가 경로 기반 제스처면 2.5.1 포인터 제스처도 해당한다. 키보드로 넘길 수 있어야 하는 것은 2.1.1(키보드)이다."],
  },
  sources: [
    { title: "Nielsen Norman Group — Principle of Closure in Visual Design", url: "https://www.nngroup.com/articles/principle-closure/" },
    { title: "Interaction Design Foundation — What is the Law of Closure?", url: "https://ixdf.org/literature/topics/law-of-closure" },
    { title: "The Decision Lab — Gestalt Principles", url: "https://thedecisionlab.com/reference-guide/psychology/gestalt-principles" },
    { title: "W3C — Understanding SC 2.5.1: Pointer Gestures", url: "https://www.w3.org/WAI/WCAG22/Understanding/pointer-gestures.html" },
    { title: "W3C — Understanding SC 2.5.7: Dragging Movements", url: "https://www.w3.org/WAI/WCAG22/Understanding/dragging-movements.html" },
    { title: "W3C — Understanding SC 2.1.1: Keyboard", url: "https://www.w3.org/WAI/WCAG22/Understanding/keyboard.html" },
  ],
};

export default term;
