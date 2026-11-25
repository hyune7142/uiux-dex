import type { Term } from "../schema";

const term: Term = {
  slug: "endowment-effect",
  nameKo: "소유 효과",
  nameEn: "Endowment effect",
  category: "ux-principles",
  subcategory: "cognitive-bias",
  aliases: ["소유 효과", "endowment effect"],
  tagline: "내 것이 되면 더 값지게 느낀다",
  summary:
    "이미 가진 것을 갖지 않은 비슷한 것보다 더 좋아해서, 내놓을 물건의 값을 얻을 물건의 값보다 높게 매기는 경향(IxDF). 이름은 경제학자 리처드 세일러(Richard Thaler)가 1980년에 붙였다. 대표 실험은 카너먼·네치·세일러(Kahneman, Knetsch & Thaler, 1990)의 머그잔 실험 — 머그잔을 받은 학생들이 사려는 학생들이 내려는 값의 거의 두 배를 원해 거래가 거의 일어나지 않았다(The Decision Lab).",
  usage: [
    "UX에서: NN/g는 사용자가 '내 것'이라고 느끼면 더 값지게 여기니 참여와 재방문을 늘리도록 설계할 수 있다고 쓴다. IxDF 예: 무료 체험을 써 본 사용자는 제품을 '가진' 것처럼 느껴 계속 쓰려고 적정한 값을 더 기꺼이 낸다 — 물론 제품이 실제로 쓸모 있어야 한다. 이미 만족하는 제품에서 다른 제품으로 옮기게 하기 어려운 이유도 된다.",
    "원인 논쟁: 흔히 손실 회피(잃는 것을 얻는 것보다 무겁게 느낌)로 설명하지만(IxDF·The Decision Lab), The Decision Lab은 손실 회피가 꼭 필요하지 않다는 연구도 소개한다 — 손해 보는 거래를 피하려는 '기준 가격' 설명(Weaver & Frederick, 2012), 심리적 소유감만으로도 생긴다는 연구.",
    "윤리: The Decision Lab은 무료 체험이 '가상 소유감'을 만들어 체험이 끝난 뒤 결제하게 하고, 더는 쓰지 않는 구독도 유지하게 만든다고 쓴다. 체험 끝 날짜와 요금을 미리 알리고 해지를 쉽게 해, 소유감이 아니라 실제 가치로 남게 한다 — 이 사전의 설명.",
  ],
  confusables: [
    { slug: "loss-aversion", diff: "손실 회피는 같은 크기라도 잃는 아픔을 얻는 기쁨보다 크게 느끼는 것이고, 소유 효과는 가진 물건을 더 값지게 매기는 것이다. 소유 효과를 흔히 손실 회피의 한 모습으로 설명하지만 다른 설명도 있다(The Decision Lab)." },
    { slug: "ikea-effect", diff: "이케아 효과는 직접 만들거나 조립한 것을 더 값지게 보는 것이고, 소유 효과는 가졌다는(가졌다고 느끼는) 것만으로 더 값지게 보는 것이다. The Decision Lab은 둘이 아주 비슷하지만 이케아 효과는 직접 만들어야 한다는 점이 다르다고 쓴다." },
  ],
  prompts: {
    ko: "무료 체험 흐름을 소유 효과를 정직하게 살리게 만들어 줘. 체험 중 사용자가 만든 프로젝트는 체험이 끝나도 지우지 말고 읽기 전용으로 남기고, 끝나기 3일 전에 종료 날짜와 요금을 알림으로 보내고, 설정에서 버튼 한 번으로 해지할 수 있게 해 줘.",
    en: "Build the free-trial flow so it uses the endowment effect honestly: keep projects the user made during the trial as read-only after it ends instead of deleting them, send a notice with the end date and price three days before it ends, and let them cancel with one button in Settings.",
    wrong: [
      { text: "체험이 끝나면 만든 걸 다 지운다고 강조해 줘", slug: "loss-aversion", why: "잃을 것을 앞세우는 손실 회피 쪽 문구다. 소유 효과는 가진 것을 더 값지게 보는 경향이다." },
      { text: "직접 꾸미게 해서 애착을 갖게 해 줘", slug: "ikea-effect", why: "직접 만든 수고로 값어치를 느끼는 이케아 효과다." },
    ],
  },
  anatomy: {
    markup: ["UI 구성 요소가 아니라 판단 현상이다. 화면에서는 무료 체험, '내 서재'·'내 장바구니' 같은 내 것 화면, 이미 쌓은 기록을 보여 주는 화면으로 나타난다."],
    aria: ["체험 종료·결제 시작 안내는 색이나 아이콘만이 아니라 날짜와 금액을 글로 알린다."],
    keyboard: ["키 조작은 없다. 해지 버튼도 다른 버튼처럼 Tab으로 닿고 Enter로 누를 수 있게 둔다."],
  },
  sources: [
    { title: "Nielsen Norman Group — Endowment Effect in UX: Why Ownership Increases Engagement (영상)", url: "https://www.nngroup.com/videos/endowment-effect/" },
    { title: "Interaction Design Foundation — Endowment Effect", url: "https://ixdf.org/literature/topics/endowment-effect" },
    { title: "The Decision Lab — Endowment Effect", url: "https://thedecisionlab.com/biases/endowment-effect" },
  ],
};

export default term;
