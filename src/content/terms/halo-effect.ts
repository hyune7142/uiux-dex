import type { Term } from "../schema";

const term: Term = {
  slug: "halo-effect",
  nameKo: "후광 효과",
  nameEn: "Halo effect",
  category: "ux-principles",
  subcategory: "cognitive-bias",
  aliases: ["후광 효과", "halo effect", "halo error", "horn effect"],
  tagline: "한 가지 인상이 전체 평가를 물들인다",
  summary:
    "사람이나 사물의 한 가지 특성으로 전체를 판단하는 현상(NN/g). The Decision Lab은 '한 영역의 긍정적 인상이 다른 영역의 느낌에도 긍정적으로 영향을 주는 편향'이라고 쓴다. 손다이크(Edward Thorndike)가 1920년 논문 「A Constant Error in Psychological Ratings」로 처음 학계에 소개했다(NN/g). 그 연구에서 지휘관들이 병사의 지능·기술·신뢰성 등을 매길 때, 그 병사에 대한 전반적인 느낌이 점수에 스며 있었다(The Decision Lab).",
  usage: [
    "양쪽으로 작동한다(NN/g): 한 면이 좋으면 전체를 좋게, 한 면이 나쁘면 전체를 나쁘게 본다. 나쁜 쪽은 'devil effect'·'pitchfork effect'(NN/g)나 'horn effect'(The Decision Lab)라고도 부르지만, NN/g는 둘 다 '후광 효과'로 부르기를 권한다.",
    "웹에서(NN/g): 사이트 안 검색 결과의 질로 사이트 전체와 그 뒤의 브랜드·상품까지 판단한다. 가입이 지독히 복잡하면 나머지 서비스에 대한 기대도 떨어지고, 한 번 나쁜 경험을 한 사용자는 사이트를 고친 뒤에도 나쁜 기대를 가져간다.",
    "보기 좋음이 쓰기 쉬움을 가린다: 린드가드·두덱(Lindgaard & Dudek, 2002) 연구에서 보기 좋다고 평가된 사이트들의 과제 실패율이 평균 50%를 넘었는데도 만족도는 높았다(NN/g). 그래서 사용성 평가는 '보기 좋다'는 말보다 과제 수행과 여러 자료를 맞대어 본다.",
    "윤리: The Decision Lab은 기업이 유명인·매력적인 얼굴로 후광 효과를 노린다고 쓰며 '좋은 마케팅이 늘 좋은 제품을 뜻하지는 않는다'고 짚는다.",
  ],
  confusables: [
    { slug: "aesthetic-usability-effect", diff: "심미적 사용성 효과는 '보기 좋음 → 쓰기 쉬워 보임'이라는 한 방향의 현상이고, 후광 효과는 한 특성(겉모습, 검색 품질, 가입 경험 등)이 다른 특성 전체의 판단으로 번지는 더 넓은 현상이다. NN/g는 보기 좋은 사이트의 높은 만족도를 후광 효과로 설명한다." },
  ],
  prompts: {
    ko: "사용성 시험 기록지를 후광 효과에 덜 흔들리게 바꿔 줘. 과제마다 성공·실패·걸린 시간을 먼저 적는 칸을 두고, '전체적으로 어땠나요?'와 겉모습 평가(1~5점)는 맨 끝에 따로 받게 해 줘. 결과 요약에서도 과제 결과와 겉모습 평가를 나란히 보여 줘.",
    en: "Rework the usability test sheet so it is less swayed by the halo effect: record success/failure and time for each task first, and collect 'How was it overall?' and the visual-appeal rating (1–5) separately at the very end. Show task results and the appeal rating side by side in the summary too.",
    wrong: [
      { text: "화면을 예쁘게 해서 쓰기 쉬워 보이게 해 줘", slug: "aesthetic-usability-effect", why: "보기 좋음과 쓰기 쉬워 보임만 다루는 심미적 사용성 효과다." },
      { text: "'보기 좋다'는 평가가 높으니 사용성은 충분해", why: "NN/g가 든 연구처럼 보기 좋은 사이트도 과제 실패율이 높을 수 있다 — 후광 효과로 생긴 착시다." },
    ],
  },
  anatomy: {
    markup: ["UI 구성 요소가 아니라 판단 현상이다. 화면에서는 첫인상을 만드는 요소(겉모습, 검색 결과의 질, 가입 과정)로 나타난다."],
    aria: ["화면 낭독기 사용자에게는 겉모습 대신 읽히는 순서·라벨·오류 안내가 첫인상이 된다 — 이 사전의 설명."],
    keyboard: ["키 조작은 없다."],
  },
  sources: [
    { title: "Nielsen Norman Group — The Halo Effect", url: "https://www.nngroup.com/articles/halo-effect/" },
    { title: "The Decision Lab — Halo Effect", url: "https://thedecisionlab.com/biases/halo-effect" },
  ],
};

export default term;
