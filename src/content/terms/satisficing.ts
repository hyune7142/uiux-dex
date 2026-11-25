import type { Term } from "../schema";

const term: Term = {
  slug: "satisficing",
  nameKo: "만족화",
  nameEn: "Satisficing",
  category: "ux-principles",
  subcategory: "cognitive-bias",
  aliases: ["만족화", "satisficing", "satisfice", "satisficer"],
  tagline: "최선이 아니라 '이만하면 됐다'에서 멈춘다",
  summary:
    "최선이 아닐 수 있다는 것을 알면서도 꼭 필요한 조건을 채우는 '이만하면 된' 답에서 멈추는 결정 방식(NN/g). satisfy(만족시키다)와 suffice(충분하다)를 합친 말로, 사회과학자 허버트 사이먼(Herbert A. Simon)이 1956년 논문 「Rational Choice and the Structure of the Environment」에서 처음 썼다. 반대는 모든 정보를 모아 가장 좋은 것을 고르는 최적화·극대화다(The Decision Lab).",
  usage: [
    "웹에서 흔하다(NN/g): 방문자 대부분은 내용을 다 읽지 않고 '이만하면 된' 답을 찾으면 넘어간다 — 페이지 방문은 평균 1분이 안 되고 10초 이하도 많다. 생사가 걸린 결정을 다루는 사이트가 아니라면 사용자 대부분은 만족화한다.",
    "설계(NN/g): 두 길이 있다 — 한 걸음마다 드는 수고(상호작용 비용)를 줄이거나, 꽤 좋은 정보를 빨리 얻게 한다. 내용을 알려 주는 제목·역피라미드·요약을 앞에 두고, 정렬(인기순·낮은 가격순·평점순·최신순)로 '이만하면 된' 보기를 맨 위에 올린다. 기본 정렬은 대부분이 원하는 순서로.",
    "관점 차이(The Decision Lab): 사이먼은 만족화를 인지 한계의 증거로 봤지만, 기거렌처(Gigerenzer) 등은 시간·노력을 아끼는 쓸모 있는 도구로 본다. 무엇이 '만족스러운' 선택인지 정하기 어렵다는 비판도 있다.",
    "주의(The Decision Lab): 기업이 만족화를 이용해 결정을 조종하기도 한다 — 예: '무설탕' 표시만 보고 건강한 음식이라 여기게 하는 식품 마케팅.",
  ],
  confusables: [
    { slug: "choice-overload", diff: "선택 과부하는 보기가 너무 많아 결정을 미루거나 덜 만족하는 것이고, 만족화는 보기가 많을 때 다 비교하지 않고 조건을 채우는 첫 '이만하면 된' 것을 고르는 결정 방식이다. 정렬·거르기는 둘 다를 돕는다 — 이 사전의 설명." },
  ],
  prompts: {
    ko: "숙소 검색 결과를 만족화하는 사용자에게 맞춰 줘. 기본 정렬은 '추천순'으로 두고 '낮은 가격순·평점순·거리순'을 결과 위 한 줄에서 바꾸게 하고, 카드마다 가격·평점·역까지 거리를 같은 자리에 둬서 훑어보기만 해도 비교되게 해 줘.",
    en: "Fit the hotel search results to users who satisfice: default to 'Recommended', let them switch to 'Lowest price · Rating · Distance' in one row above the results, and put price, rating and distance to the station in the same spot on every card so scanning alone is enough to compare.",
    wrong: [
      { text: "보기를 6개로 줄여 줘", slug: "choice-overload", why: "보기 수를 줄이는 것은 선택 과부하 쪽 해법이다. 만족화하는 사용자에게는 정렬·요약으로 괜찮은 보기를 먼저 보여 준다." },
      { text: "모든 상품을 꼼꼼히 비교하게 상세 설명을 길게 써 줘", why: "NN/g는 대부분이 다 읽지 않고 '이만하면 된' 답에서 멈춘다고 쓴다 — 요약을 앞에 둔다." },
    ],
  },
  anatomy: {
    markup: ["UI 구성 요소가 아니라 결정 방식이다. 화면에서는 요약을 앞에 둔 글, 정렬·거르기, 결과 목록의 첫 몇 줄로 나타난다."],
    aria: ["정렬을 바꾸면 결과 위에서 '평점순으로 정렬했어요'처럼 role=\"status\"로 알린다."],
    keyboard: ["정렬은 native <select>나 라디오 묶음으로 두어 키보드만으로 바꿀 수 있게 한다."],
  },
  sources: [
    { title: "Nielsen Norman Group — Satisficing in UX Design: Fast Access to Good-Enough Stuff", url: "https://www.nngroup.com/articles/satisficing/" },
    { title: "The Decision Lab — Satisficing", url: "https://thedecisionlab.com/reference-guide/psychology/satisficing" },
  ],
};

export default term;
