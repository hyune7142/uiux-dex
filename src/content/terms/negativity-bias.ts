import type { Term } from "../schema";

const term: Term = {
  slug: "negativity-bias",
  nameKo: "부정성 편향",
  nameEn: "Negativity bias",
  category: "ux-principles",
  subcategory: "cognitive-bias",
  aliases: ["부정성 편향", "negativity bias"],
  tagline: "나쁜 일이 좋은 일보다 무겁게 남는다",
  summary:
    "중립적이거나 좋은 경험보다 나쁜 경험에 더 주의를 기울이고 더 큰 무게를 두는 경향(NN/g). The Decision Lab은 크기가 같아도 나쁜 일이 마음 상태에 더 큰 영향을 준다고 쓰고, 로진·로이즈먼(Paul Rozin & Edward Royzman)의 2001년 논문 「Negativity Bias, Negativity Dominance, and Contagion」을 이 편향을 처음 정리한 연구로 든다.",
  usage: [
    "UX에서(NN/g): 사용성 결함 하나가 애써 만든 좋은 기능 여럿보다 무겁다. 사용자는 잘 돌아갈 때는 말이 없다가 기대와 다를 때 비판하고 오래 기억한다 — 시험 초반에 본 오타를 한 시간 뒤에도 불평한 참가자처럼. NN/g 조사에서 사이트들은 해마다 나아졌는데 만족도는 그대로였다: 실패가 성공보다 무겁고, 사람들이 다른 사이트와 견주기 때문이다.",
    "대응(NN/g): 디자인 관례를 따르고(로고를 왼쪽에서 가운데로 옮기자 첫 화면으로 돌아가기가 6배 어려워졌다), 흐름을 기대에 맞추고, 걱정을 미리 풀어 주는 짧은 안내 문구를 쓰고, 오류 메시지를 정중하고 도움 되게 쓰고, 즐거운 순간을 곁들이고, 시험하고 또 시험한다.",
    "후기에서(The Decision Lab): 나쁜 후기 몇 개만으로도 구매를 다시 생각하게 된다. 나쁜 후기에 공개적으로, 건설적으로 답하면 그 영향을 줄이는 데 도움이 된다고 쓴다.",
    "손실 회피와의 관계: NN/g는 '20달러를 잃은 나쁜 기분이 20달러를 주운 기쁨보다 크다'는 손실 쪽 예를 부정성 편향의 한 예로 들고, The Decision Lab도 부정성 편향이 손실 회피와 이어져 있다고 쓴다.",
  ],
  confusables: [
    { slug: "peak-end-rule", diff: "피크엔드 법칙은 경험 전체를 가장 강렬한 순간과 끝으로 기억하는 것이고, 부정성 편향은 나쁜 일에 더 큰 무게를 두는 것이다. 나쁜 순간이 절정이 되면 둘이 겹친다 — 이 사전의 설명." },
    { slug: "loss-aversion", diff: "손실 회피는 '잃음'과 '얻음'을 견줄 때 잃음을 더 크게 느끼는 선택의 편향이고, 부정성 편향은 나쁜 경험·정보 전반에 더 주의하고 무게를 두는 경향이다. NN/g와 The Decision Lab 모두 손실 회피를 부정성 편향과 이어서 설명한다." },
  ],
  prompts: {
    ko: "결제 실패 오류 메시지를 고쳐 줘. '오류 코드 E402' 대신 무엇이 잘못됐는지(카드 한도 초과)와 지금 할 수 있는 일(다른 카드 고르기 / 다시 시도)을 정중한 말로 적고, 이미 입력한 배송 정보는 지우지 말고 그대로 남겨 줘. 오류는 결제 버튼 위에 글과 아이콘으로 함께 보여 줘.",
    en: "Rewrite the payment-failure error: instead of 'Error code E402', say politely what went wrong (card limit exceeded) and what the user can do now (choose another card / try again), keep the shipping details they already entered, and show the error above the pay button with text and an icon.",
    wrong: [
      { text: "좋은 기능을 더 넣어서 불만을 덮어 줘", why: "NN/g는 결함 하나가 좋은 기능 여럿보다 무겁다고 쓴다 — 결함부터 없앤다." },
      { text: "마지막 화면을 좋게 끝내 줘", slug: "peak-end-rule", why: "끝 순간을 다듬는 피크엔드 법칙 쪽 요청이다." },
    ],
  },
  anatomy: {
    markup: ["UI 구성 요소가 아니라 판단 현상이다. 화면에서는 오류 메시지, 걱정을 덜어 주는 안내 문구, 후기·별점으로 나타난다."],
    aria: ["오류 메시지는 해당 칸과 aria-describedby로 잇고, 제출 뒤 생긴 오류는 role=\"alert\"로 알린다."],
    keyboard: ["오류가 나면 초점을 첫 오류 칸이나 오류 요약으로 옮겨 바로 고칠 수 있게 한다."],
  },
  sources: [
    { title: "Nielsen Norman Group — The Negativity Bias in User Experience", url: "https://www.nngroup.com/articles/negativity-bias-ux/" },
    { title: "The Decision Lab — Negativity Bias", url: "https://thedecisionlab.com/biases/negativity-bias" },
  ],
};

export default term;
