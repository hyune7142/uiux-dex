import type { Term } from "../schema";

const term: Term = {
  slug: "authority-principle",
  nameKo: "권위 원리",
  nameEn: "Authority principle",
  category: "ux-principles",
  subcategory: "cognitive-bias",
  aliases: ["권위 원리", "권위 편향", "authority principle", "authority bias"],
  tagline: "권위 있어 보이는 사람의 말을 더 따른다",
  summary:
    "정부 지도자, 경찰, 의사, 변호사, 교수 등 권위 있는 자리에 있다고 여겨지는 사람의 말을 따르는 경향(NN/g). The Decision Lab은 권위자의 의견·판단에 더 영향을 받아 내용을 따져 보지 않고 받아들이거나 따르는 '권위 편향'으로 설명한다. 치알디니(Robert Cialdini)가 든 설득의 여섯 원리 가운데 하나다(NN/g).",
  usage: [
    "실험(NN/g): 빅먼(Leonard Bickman, 1974) 연구에서 경비원 제복을 입은 사람이 '저 사람에게 10센트를 줘라'고 하자 92%가 따랐지만, 같은 사람이 평상복이면 42%였다. 밀그램(Stanley Milgram)의 복종 실험에서는 참가자 65%가 가장 높은 전압까지 갔다(NN/g) — The Decision Lab은 이 실험이 1961년 예일대에서 이루어졌고, 속임수와 참가자의 고통 때문에 윤리 논란이 컸다고 쓴다.",
    "UX에서(NN/g): 금융·법률·의료처럼 전문 지식이 필요한 결정에서 사용자는 권위자에게 기댄다. 신뢰를 높이는 요소 — 권위 있는 사람의 사진(흰 가운의 의사, 정장의 변호사), 권위의 상징(의료의 지팡이 문장, 법의 저울), 이름난 기관의 로고, 전문가·유명인의 인용과 추천.",
    "윤리(NN/g): 권위를 내세운다고 거짓 권위로 속여도 되는 것은 아니다. 유명 성악가가 수학 과외 앱을 추천했다는 식으로 다른 분야의 권위를 빌리면, 사실이어도 제품 품질에 대한 전문 평가가 아니다. 고객사 로고는 공개해도 된다는 동의를 받고 싣는다. The Decision Lab은 '피부과 의사 승인'·'임상으로 입증' 같은 문구가 거짓이거나 부풀려지면 소비자의 신뢰를 잃는다며 미국 FTC가 2014년 거버 분유의 거짓 광고를 문제 삼은 일을 든다.",
  ],
  confusables: [
    { slug: "social-proof", diff: "사회적 증거는 '많은 사람이 골랐다'는 신호로 따르는 것이고, 권위 원리는 '전문가·권위자가 권했다'는 신호로 따르는 것이다. NN/g의 예처럼 한 화면에 함께 쓰이기도 한다(경제 매체 인용 + 아마존 별점)." },
    { slug: "testimonials", diff: "고객 후기 구역은 고객의 말을 싣는 화면 구역이고, 권위 원리는 그중 전문가·권위자의 추천이 더 무겁게 들리는 원리다. NN/g는 추천한 사람이 제품과 같은 분야의 권위인지 따지라고 쓴다." },
  ],
  prompts: {
    ko: "건강 보조제 상세 화면에 권위 요소를 정직하게 넣어 줘. 실제로 받은 인증은 이름·번호·발급 기관을 글로 적고 인증서 원문 링크를 달고, 전문가 추천은 그 사람의 실명·전공·소속과 함께 실어 줘. 다른 분야 유명인의 추천과 근거 없는 '의사 추천' 문구는 넣지 마.",
    en: "Add authority cues honestly to the supplement product page: list each certification actually received with its name, number and issuing body plus a link to the certificate, and show expert endorsements with the person's real name, specialty and affiliation. No celebrity endorsements from unrelated fields and no unsupported 'doctor recommended' claims.",
    wrong: [
      { text: "흰 가운 입은 모델 사진을 넣어서 의사가 추천하는 것처럼 보이게 해 줘", why: "NN/g는 거짓 권위로 사용자를 속이는 것을 윤리 문제로 짚는다." },
      { text: "구매자 수와 별점을 크게 보여 줘", slug: "social-proof", why: "많은 사람의 선택을 보여 주는 사회적 증거다. 권위 원리는 전문가·권위자의 판단을 보여 준다." },
    ],
  },
  anatomy: {
    markup: ["UI 구성 요소가 아니라 설득 원리다. 화면에서는 전문가 소개·추천, 인증 표시, 기관 로고, 언론 보도 인용으로 나타난다."],
    aria: ["인증 마크·기관 로고는 이름을 대체 글(alt)로 주고, 마크만이 아니라 무엇을 인증받았는지 글로 적는다."],
    keyboard: ["키 조작은 없다. 인증서 원문 링크에는 어디로 가는지 알 수 있는 이름을 붙인다."],
  },
  sources: [
    { title: "Nielsen Norman Group — The Authority Principle", url: "https://www.nngroup.com/articles/authority-principle/" },
    { title: "The Decision Lab — Authority Bias", url: "https://thedecisionlab.com/biases/authority-bias" },
  ],
};

export default term;
