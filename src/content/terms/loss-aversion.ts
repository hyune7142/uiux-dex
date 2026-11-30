import type { Term } from "../schema";

const term: Term = {
  slug: "loss-aversion",
  nameKo: "손실 회피",
  nameEn: "Loss aversion",
  category: "ux-principles",
  subcategory: "cognitive-bias",
  aliases: ["손실 회피", "손실 혐오", "손실 기피", "loss aversion", "전망 이론", "prospect theory", "잃는 게 더 아프다", "손해 보기 싫은 마음"],
  tagline: "같은 크기면 얻는 기쁨보다 잃는 아픔이 더 크다",
  summary:
    "같은 크기의 이득과 손실이라면 손실을 더 크게 느껴, 손실을 피하려고 판단이 기우는 현상. 카너먼과 트버스키(Kahneman & Tversky, 1979, Econometrica)의 전망 이론에서 정리했고, 뒤 연구(Tversky & Kahneman, 1992)는 손실이 같은 크기 이득의 약 2.25배 무게를 가진다고 추정했다.",
  usage: [
    "확인 방법: '반반 확률로 1만 원을 잃거나 X원을 얻는' 내기(금액은 이 사전의 예)를 받아들이려면 사람들은 대개 X가 1만 원보다 한참 커야(2만 원 안팎) 한다고 답한다 — 손실 계수 약 2라는 추정이 여기서 나온다(Tversky & Kahneman, 1992). Nielsen Norman Group도 '손실은 이득보다 크게 다가온다'고 정리한다.",
    "화면에서는 사용자가 잃을까 걱정하는 것을 덜어 준다 — '언제든 취소 가능', '30일 안 환불', 저장 안 한 글이 있을 때 나가기 전 확인, 되돌리기(실행 취소) 버튼.",
    "윤리적 사용 주의: '지금 안 하면 혜택이 사라져요', 해지 화면의 '정말 모든 기록을 잃으시겠어요?'처럼 손실로 겁줘 붙잡는 것은 속임수 설계다. 효과 크기도 상황에 따라 달라 작은 금액에서는 약하다는 반론이 있다(Gal & Rucker, 2018).",
  ],
  confusables: [
    { slug: "framing-effect", diff: "프레이밍 효과는 같은 사실을 이득·손실 중 어느 틀로 말하느냐에 따라 선택이 바뀌는 것이고, 손실 회피는 그 바탕에 있는 '손실이 더 무겁다'는 느낌 자체다. 손실 틀이 더 강하게 먹히는 이유가 손실 회피다." },
    { slug: "scarcity-effect", diff: "희소성 효과는 드물거나 곧 없어질 것을 더 가치 있게 보는 것이고, 손실 회피는 가진 것·얻을 수 있던 것을 잃는 아픔을 크게 느끼는 것이다. '곧 마감'은 둘을 함께 건드린다." },
    { slug: "endowment-effect", diff: "소유 효과는 가진 물건을 더 값지게 매기는 것이고, 손실 회피는 잃는 아픔을 얻는 기쁨보다 크게 느끼는 것이다. 소유 효과를 흔히 손실 회피로 설명하지만 다른 설명도 있다(The Decision Lab)." },
    { slug: "negativity-bias", diff: "부정성 편향은 나쁜 경험·정보 전반에 더 주의하고 무게를 두는 경향이고, 손실 회피는 잃음과 얻음을 견줄 때 잃음을 더 크게 느끼는 선택의 편향이다. NN/g와 The Decision Lab 모두 둘을 이어서 설명한다." },
    { slug: "confirmshaming", diff: "거절 망신 주기는 거절 문구로 죄책감·수치심을 건드리는 다크 패턴이다. 거절을 '돈 아끼기 싫어요'처럼 손해로 틀 짓는 FTC의 예나, 계정 삭제 때 '모든 것을 잃는다'만 강조하는 EDPB의 예가 손실 회피를 건드린다 — 둘을 잇는 것은 이 사전의 설명." },
  ],
  prompts: {
    ko: "유료 전환 화면에서 손실 회피를 정직하게 덜어 줘. '7일 무료, 끝나기 하루 전에 알림, 언제든 한 번에 해지'를 결제 버튼 바로 위에 적어 줘. 해지 화면에는 겁주는 문구 없이 해지 버튼과 데이터 내려받기 링크만 둬.",
    en: "Honestly reduce loss aversion on the upgrade screen: right above the pay button say '7 days free, we'll remind you a day before it ends, cancel anytime in one click'. On the cancel screen, show only the cancel button and a data-download link — no fear-based copy.",
    wrong: [
      { text: "해지하면 모든 걸 잃는다고 크게 경고해 줘", why: "손실로 겁줘 붙잡는 속임수 설계(해지 방해)가 된다." },
      { text: "'10% 실패' 대신 '90% 성공'으로 말해 줘", slug: "framing-effect", why: "같은 사실의 말하는 틀을 바꾸는 프레이밍 요청이다." },
    ],
  },
  anatomy: {
    markup: [
      "UI 구성 요소가 아니라 판단 원리다. 화면에서는 안심 문구(환불·취소 조건), 실행 취소 버튼, 나가기 전 확인, 손실·이득 표현으로 나타난다.",
      "되돌릴 수 있는 일은 확인 창 대신 실행 취소를 주면 잃을 걱정 없이 빠르게 진행한다.",
    ],
    aria: [
      "안심 문구는 결제 버튼과 aria-describedby로 이어 화면 낭독기 사용자도 누르기 전에 듣게 한다.",
      "경고는 빨간색만으로 알리지 않고(WCAG 1.4.1), 시간 압박 문구(카운트다운)는 시간 조절 기준(WCAG 2.2.1)을 지킨다.",
    ],
    keyboard: ["키 조작은 없다. 실행 취소는 키보드로도 닿게 하고(스낵바 안 버튼은 Tab으로), 사라지기 전에 충분한 시간을 준다."],
  },
  sources: [
    { title: "Nielsen Norman Group — Prospect Theory and Loss Aversion", url: "https://www.nngroup.com/articles/prospect-theory/" },
    { title: "Kahneman & Tversky (1979) — Prospect Theory: An Analysis of Decision under Risk, Econometrica 47 (JSTOR)", url: "https://www.jstor.org/stable/1914185" },
    { title: "Tversky & Kahneman (1992) — Advances in prospect theory, Journal of Risk and Uncertainty 5", url: "https://doi.org/10.1007/BF00122574" },
  ],
};

export default term;
