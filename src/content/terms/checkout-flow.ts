import type { Term } from "../schema";

const term: Term = {
  slug: "checkout-flow",
  nameKo: "체크아웃 흐름",
  nameEn: "Checkout flow",
  category: "layout-patterns",
  subcategory: "flow",
  aliases: ["결제 흐름", "주문 흐름", "주문 절차", "결제 과정", "구매 절차", "체크아웃", "아코디언 체크아웃", "checkout", "checkout flow", "checkout process", "order flow", "accordion checkout"],
  tagline: "장바구니에서 주문 확정까지 배송·결제·검토를 거치는 흐름",
  summary:
    "장바구니 다음부터 주문을 확정하기까지 배송 정보·결제 방법·주문 검토를 차례로 거치는 흐름. 베이마드 연구소의 체크아웃 안내서는 흐름을 직선으로 예측 가능하게 두고(같은 화면을 두 번 보여 주지 않기), 여러 단계라면 진행 표시를 실제 단계와 1:1로 맞추고 지난 단계는 눌러 돌아가게 하며, 'Continue' 대신 'Continue to Payment'처럼 다음에 올 것을 버튼에 쓰라고 한다. 흐름 중간의 끼워 팔기·뉴스레터 팝업·강제 가입을 빼고, 검토 단계에서는 새 요금을 꺼내지 않고 'Edit' 링크로 바로 고치게 하며, 'Place Order' 버튼을 가장 눈에 띄게 해 검토 화면을 완료 화면으로 착각하지 않게 하라고 한다. 닐슨 노먼 그룹(Anna Kaley, 2018)의 모바일 체크아웃 글은 주문 요약(소계·세금·배송비)을 체크아웃 화면 위쪽에 잘 보이게 두고, 게스트 체크아웃을 가장 눈에 띄게 하라고 한다.",
  usage: [
    "장바구니 → 배송 → 결제 → 검토 → 주문 확정. 진행 표시는 실제 단계와 같게, 지난 단계는 눌러 돌아가게(베이마드).",
    "앞으로 가는 버튼에 다음 단계를 쓴다('결제로 계속'). 마지막 버튼은 '주문하기'처럼 분명히(베이마드).",
    "주문 요약은 화면 위쪽에 보이게 두고(닐슨 노먼 그룹), 검토에서 처음 보는 요금을 내놓지 않는다(베이마드).",
  ],
  confusables: [
    { slug: "shopping-cart", diff: "장바구니 화면은 무엇을 몇 개 살지 고치는 곳으로, 체크아웃 흐름이 시작되기 전 화면이다. 체크아웃 흐름은 그다음 배송·결제·검토로 이어지는 여러 단계 전체다." },
    { slug: "review-screen", diff: "검토 화면은 체크아웃 흐름의 마지막 단계 한 장이다. 체크아웃 흐름은 배송·결제 단계와 그 검토 단계를 모두 담는다." },
    { slug: "confirmation-screen", diff: "완료 화면은 주문을 확정한 뒤에 보이는 화면으로 체크아웃 흐름이 끝난 다음이다. 체크아웃 흐름은 확정 버튼을 누르기까지의 단계다." },
    { slug: "guest-checkout", diff: "게스트 체크아웃은 체크아웃 흐름의 첫 갈림길(로그인·가입·비회원)에서 가입 없이 주문하게 하는 선택지 하나다. 체크아웃 흐름은 그 뒤 배송·결제·검토 전체다." },
    { slug: "hidden-costs", diff: "숨은 비용은 체크아웃 흐름의 마지막 단계에서야 필수 수수료를 붙이는 다크 패턴이다(FTC 예: 체크아웃 화면에서야 나타나는 '편의 수수료')." },
  ],
  prompts: {
    ko: "체크아웃 흐름을 만들어 줘. 위에 '배송 · 결제 · 검토' 진행 표시(지금 단계 aria-current=\"step\", 지난 단계는 눌러 돌아가는 버튼), 그 아래 주문 요약(상품·배송비·결제 금액)을 늘 보이게. 배송 단계 버튼은 '결제로 계속', 결제 단계는 '검토로 계속', 검토 단계는 줄마다 '고치기'와 가장 눈에 띄는 '주문하기'. 사이트 메뉴는 숨기고 로고만.",
    en: "Build a checkout flow: a 'Shipping · Payment · Review' progress list on top (current step aria-current=\"step\", past steps are buttons that go back), with the order summary (items, shipping, total) always visible below it. The shipping step's button reads 'Continue to payment', payment reads 'Continue to review', and review has an 'Edit' on each row plus the most prominent 'Place order' button. Hide the site navigation and keep only the logo.",
    wrong: [
      { text: "주문하기 전에 확인 화면 만들어 줘", slug: "review-screen", why: "검토 화면 한 장만 나온다. 배송·결제·검토로 이어지는 단계 전체면 '체크아웃 흐름'이라고 말한다." },
      { text: "결제 단계에 1 2 3 표시 넣어 줘", slug: "step-indicator", why: "진행 표시 줄만 나온다. 단계 화면과 버튼까지 원하면 '체크아웃 흐름'." },
    ],
  },
  anatomy: {
    markup: [
      "로고만 있는 머리줄 → 진행 표시 <ol> → 주문 요약 <dl> → 지금 단계의 <form>(<fieldset>) → '…로 계속' 주 버튼.",
      "검토 단계: 단계별 답 <dl>(줄마다 '고치기' 버튼) → '주문하기' 주 버튼.",
    ],
    aria: [
      "지금 단계는 aria-current=\"step\", 지난 단계는 그 단계로 가는 버튼.",
      "이 사전의 체험: 단계를 옮기면 그 단계 제목으로 초점을 옮기고, 주문 결과는 role=\"status\"로 읽는다.",
    ],
    keyboard: ["Tab으로 진행 표시의 지난 단계·선택지·버튼을 지난다. 라디오 묶음 안에서는 화살표 키."],
  },
  sources: [
    { title: "Baymard Institute — The Checkout UX Guide: Optimizing Your Ecommerce Order Flow", url: "https://baymard.com/blog/checkout-flow-ux-optimization" },
    { title: "Nielsen Norman Group — The Mobile Checkout Experience", url: "https://www.nngroup.com/articles/mobile-checkout-ux/" },
  ],
};

export default term;
