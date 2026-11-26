import type { Term } from "../schema";

const term: Term = {
  slug: "commitment-consistency",
  nameKo: "일관성 원리",
  nameEn: "Commitment and consistency",
  category: "ux-principles",
  subcategory: "cognitive-bias",
  aliases: ["일관성 원리", "약속과 일관성", "commitment and consistency", "commitment & consistency", "행동 일관성", "behavioral consistency"],
  tagline: "작게라도 약속하면 그에 맞게 행동하려 한다",
  summary:
    "지난 결정·행동과 맞게 행동하려는 경향(NN/g의 '행동 일관성' 정의). 치알디니(Robert Cialdini)가 든 설득의 여섯 원리 가운데 '약속과 일관성(Commitment & consistency)'이다 — NN/g가 옮긴 그의 말로는, 한번 선택하거나 입장을 정하면 그 약속에 맞게 행동하라는 개인적·대인적 압력을 받는다. The Decision Lab은 이와 가까운 것으로, 지난 행동, 특히 남들 앞에서 한 행동에 결과가 나빠도 매달리는 '약속 편향'(commitment bias — 같은 글은 약속 확대 escalation of commitment라고도 부른다)을 따로 다루고, 치알디니가 설득의 여섯 원리에서 이 편향을 다룬다고 쓴다.",
  usage: [
    "UX에서(NN/g): 처음 약속은 부담이 적고(개인 정보를 내주지 않아도 됨) 쉬워야 한다. Fitbit은 첫 실행 때 운동 목표를 적게 하고 그 목표와 진행을 대시보드에 늘 보여 주며, 23andMe는 짧은 필수 설문 뒤 '계속 답하기' 링크와 남은 문항을 보여 주는 진행 막대를 둔다. Yelp는 계정 없이 후기를 쓰기 시작하게 하고 쓰는 동안 격려 문구를 보여 준다.",
    "처음부터 계정 만들기를 요구하는 것은 버튼 한 번이어도 개인 정보가 걸린 부담 큰 약속이라 역효과가 나기 쉽다(NN/g). 신뢰가 쌓이기 전에는 이메일 주소 하나도 큰 약속으로 느껴진다. '전부 아니면 전무' 설계는 대부분의 사용자에게서 아무것도 얻지 못한다.",
    "기법: 작은 요청을 들어준 사람에게 더 큰 요청을 하는 'foot-in-the-door'가 대표 예다(The Decision Lab — 할인 코드를 받으려 이메일을 준 뒤 구매로 이어지게).",
    "윤리: The Decision Lab은 치알디니가 이 원리들을 '윤리적으로 쓸 때' 설득력을 높인다고 했다고 쓰고, 결과가 나빠도 지난 결정에 매달리게 되는 함정도 짚는다. NN/g의 Yelp 예에는 계정을 만들어야 다 쓴 후기가 저장되는 단계도 있는데 이는 잃기 싫은 마음까지 이용한다 — 사용자가 쓴 글은 임시 저장해 두고 가입은 고를 수 있게 하는 편이 정직하다(이 사전의 설명).",
  ],
  confusables: [
    { slug: "goal-gradient-effect", diff: "목표 기울기 효과는 목표에 가까워질수록 더 힘을 내는 것이고, 일관성 원리는 이미 한 약속·행동과 맞게 계속하려는 것이다. NN/g의 23andMe 예처럼 진행 막대는 둘 다를 건드린다." },
    { slug: "wizard", diff: "위저드는 긴 작업을 순서 있는 단계로 나눈 화면 흐름이고, 일관성 원리는 첫 단계의 작은 약속이 다음 단계로 이어지게 하는 원리다. 첫 단계를 쉽고 부담 적게 두면 이 원리가 돕는다 — 이 사전의 설명." },
  ],
  prompts: {
    ko: "운동 앱 첫 실행을 일관성 원리에 맞게 바꿔 줘. 가입부터 요구하지 말고 '이번 주 몇 번 운동할까요?'(1~5회)만 묻고, 고른 목표와 이번 주 진행(예: 3회 중 2회)을 첫 화면 위에 늘 보여 줘. 기록을 다른 기기에서도 보고 싶을 때만 가입을 권해 줘.",
    en: "Rework the fitness app's first run around commitment and consistency: don't ask for sign-up first — just ask 'How many workouts this week?' (1–5), keep the chosen goal and this week's progress (e.g. 2 of 3) at the top of the home screen, and suggest an account only when the user wants their history on other devices.",
    wrong: [
      { text: "후기를 다 쓰면 가입해야 저장된다고 해 줘", why: "쓴 글을 볼모로 잡는 셈이라 잃기 싫은 마음까지 이용한다 — 임시 저장해 두고 가입은 고르게 한다(이 사전의 설명)." },
      { text: "진행 막대를 넣어서 끝까지 가게 해 줘", slug: "goal-gradient-effect", why: "끝이 가까울수록 힘을 내는 목표 기울기 효과다. 일관성 원리는 처음의 작은 약속에서 시작한다." },
    ],
  },
  anatomy: {
    markup: ["UI 구성 요소가 아니라 설득 원리다. 화면에서는 처음의 가벼운 선택(목표 고르기), 그 약속을 다시 보여 주는 진행 표시, '계속하기' 같은 이어 가기 버튼으로 나타난다."],
    aria: ["진행 표시는 role=\"progressbar\"와 aria-valuenow·aria-valuetext('3회 중 2회')로 글로도 알린다."],
    keyboard: ["키 조작은 없다. 목표 고르기는 라디오 묶음으로 두어 화살표 키로 고를 수 있게 한다."],
  },
  sources: [
    { title: "Nielsen Norman Group — The Principle of Commitment and Behavioral Consistency", url: "https://www.nngroup.com/articles/commitment-consistency-ux/" },
    { title: "The Decision Lab — Commitment Bias", url: "https://thedecisionlab.com/biases/commitment-bias" },
  ],
};

export default term;
