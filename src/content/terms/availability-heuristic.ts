import type { Term } from "../schema";

const term: Term = {
  slug: "availability-heuristic",
  nameKo: "가용성 어림법",
  nameEn: "Availability heuristic",
  category: "ux-principles",
  subcategory: "cognitive-bias",
  aliases: ["가용성 어림법", "availability heuristic", "가용성 편향", "availability bias"],
  tagline: "쉽게 떠오르는 것을 더 흔하다고 여긴다",
  summary:
    "빨리, 쉽게 떠오르는 정보로 판단하는 경향(The Decision Lab). NN/g는 '사람들은 가장 손쉽게 얻을 수 있는 정보로 결정한다'고 요약한다. 트버스키·카너먼(Amos Tversky & Daniel Kahneman)의 1973년 연구가 바탕을 놓았고, 처음 정의는 '사례나 연상이 얼마나 쉽게 떠오르는지로 빈도나 확률을 어림하는 것'이었다(The Decision Lab).",
  usage: [
    "원전 실험(The Decision Lab): 유명한 사람 이름이 섞인 명단을 준 뒤 남자 이름과 여자 이름 중 어느 쪽이 많았는지 묻자, 유명한 여성이 더 많이 들어 있을 때 여자 이름이 전체로 더 많았다고 믿는 경향이 있었다. 1973년 연구에서는 K로 시작하는 낱말과 셋째 글자가 K인 낱말 중 어느 쪽이 많은지 묻자 약 70%가 떠올리기 쉬운 'K로 시작하는 쪽'을 골랐다.",
    "왜 생기나(The Decision Lab): 자주 일어나는 것 같거나 강한 인상을 남긴 기억은 저절로 떠오른다. 그래서 생생한 뉴스 한 장면이 확률을 부풀린다 — 큰 비행기 사고 기사를 읽은 뒤 사고 확률을 크게 어림하거나, 1975년 영화 「죠스」 뒤 바다 수영을 겁낸 일처럼.",
    "UX에서: NN/g는 이 어림법이 어떻게 작동하는지 알면 사람들이 생각하는 방식에 맞춰 설계할 수 있다고 쓴다. The Decision Lab 예: 쇼핑 때 떠오르기 쉬운 브랜드를 고르고, 몇 주 전 광고에서 본 운동화를 산다. 판단에 필요한 정보(실제 비율, 가격 비교)를 결정하는 자리에 함께 보여 주면 떠오르는 사례에만 기대지 않게 돕는다 — 이 사전의 설명.",
  ],
  confusables: [
    { slug: "anchoring", diff: "앵커링은 먼저 본 숫자가 뒤의 수치 어림의 기준점이 되는 것이고, 가용성 어림법은 머리에 쉽게 떠오르는 사례로 빈도·확률을 어림하는 것이다. 둘 다 트버스키·카너먼의 연구(앵커링 1974, 가용성 1973)에서 나왔다." },
  ],
  prompts: {
    ko: "여행자 보험 가입 화면에서 위험을 사고 사진으로 부풀리지 말고, 실제 통계를 결정하는 자리에 보여 줘. 보장 항목마다 옆에 '지난해 가입자 100명 중 3명이 이 보장을 받았어요'처럼 비율을 글로 적고, 같은 비율을 아이콘 100개 중 3개 칠한 그림으로 함께 보여 줘.",
    en: "On the travel-insurance signup screen, don't inflate risk with accident photos — put the real numbers where the decision is made: next to each coverage item write the rate in words, like '3 in 100 policyholders used this last year', and show the same rate as 3 of 100 icons filled in.",
    wrong: [
      { text: "사고 장면 사진을 크게 넣어서 위험하게 느끼게 해 줘", why: "생생한 장면으로 확률을 부풀리게 하는 쪽이다 — The Decision Lab이 드는 뉴스 장면의 예와 같은 원리다." },
      { text: "정가를 먼저 크게 보여 줘", slug: "anchoring", why: "먼저 본 숫자가 기준이 되는 앵커링이다." },
    ],
  },
  anatomy: {
    markup: ["UI 구성 요소가 아니라 판단 현상이다. 화면에서는 눈에 띄는 사례(후기 한 편, 사진, 최근 본 상품)와 실제 비율·통계를 어떻게 함께 보여 주느냐로 나타난다."],
    aria: ["비율 그림(아이콘 100개 중 3개 칠하기 등)은 aria-hidden으로 두고 같은 내용을 글('100명 중 3명')로 읽히게 한다."],
    keyboard: ["키 조작은 없다."],
  },
  sources: [
    { title: "Nielsen Norman Group — The Availability Heuristic (영상)", url: "https://www.nngroup.com/videos/availability-heuristic/" },
    { title: "The Decision Lab — Availability Heuristic", url: "https://thedecisionlab.com/biases/availability-heuristic" },
  ],
};

export default term;
