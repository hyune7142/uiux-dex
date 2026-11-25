import type { Term } from "../schema";

const term: Term = {
  slug: "mental-model",
  nameKo: "멘탈 모델",
  nameEn: "Mental model",
  category: "ux-principles",
  subcategory: "memory-perception",
  aliases: ["멘탈 모델", "mental model", "mental models"],
  tagline: "시스템이 이렇게 움직이겠지 하는 사용자의 머릿속 그림",
  summary:
    "사용자가 시스템에 대해 알고 있다고(또는 안다고 생각하는) 믿는 것. NN/g는 '사용자가 눈앞의 시스템에 대해 믿는 것'으로, 사용자는 이것으로 시스템이 어떻게 움직일지 예측하고 행동을 계획한다고 쓴다. Laws of UX는 '시스템과 그 작동에 대해 안다고 생각하는 것에 바탕을 둔 압축된 모형'이라 정의하고, 심리학자 크레이크(Kenneth Craik)가 1943년 책 『The Nature of Explanation』에서 사람이 세상의 작은 축소 모형을 머릿속에 지닌다고 처음 제안했다고 쓴다.",
  usage: [
    "멘탈 모델은 대부분 다른 사이트·앱 경험과 세상에 대한 지식으로 만들어진다 — 사용자는 대부분의 시간을 다른 사이트에서 보내므로 사이트끼리 비슷하게 움직이길 기대한다(NN/g, 제이콥의 법칙). 사람마다 배경이 달라 같은 시스템에도 다른 멘탈 모델을 가질 수 있고, 경험이 쌓이면 바뀐다(NN/g).",
    "어긋난 예(NN/g): 장바구니는 내가 넣은 것만 담긴다는 모델 — 배송 보험을 저절로 넣으면 어긋나고(몰래 담기 다크 패턴), 뒤로 가기는 바로 전 화면으로 간다는 모델 — 화면 전체를 덮은 오버레이에서 뒤로 가기를 누르면 오버레이만 닫힐 줄 알았는데 두 단계 전 페이지로 가 버린다. 한 페이지에 검색창이 둘이면 엉뚱한 칸에 검색하고 '없다'고 여긴다.",
    "멘탈 모델은 잘 바뀌지 않는다(관성). 새 방식은 옛 방식보다 분명히 나을 때만 들이고, 들일 때는 무엇이 다른지 분명히 설명한다(NN/g). 설계자와 사용자의 멘탈 모델 차이를 줄이는 것이 가장 큰 과제이고, 그래서 인터뷰·페르소나·여정 지도 같은 사용자 조사를 한다(Laws of UX).",
    "개념 모델과 구분: 개념 모델(conceptual model)은 설계자가 시스템의 기능과 동작을 전하려고 만든 표현이고, 멘탈 모델은 사용자가 그 시스템에 대해 믿는 것이다. 둘을 맞추면 쓰기 쉬워진다(IxDF — 개념 모델).",
  ],
  confusables: [
    { slug: "jakobs-law", diff: "제이콥의 법칙은 사용자가 다른 사이트에서 익힌 방식대로 내 사이트도 움직이길 기대한다는 법칙이고, 멘탈 모델은 그 기대를 이루는 머릿속 그림 자체다. Laws of UX는 멘탈 모델을 제이콥의 법칙과 가까운 개념이라 쓴다." },
    { slug: "cognitive-load", diff: "인지 부하는 화면을 쓰는 데 드는 정신적 수고이고, 멘탈 모델은 시스템에 대한 사용자의 믿음이다. 이미 가진 멘탈 모델에 맞추면 배울 것이 줄어 인지 부하가 준다(NN/g)." },
    { slug: "slips-and-mistakes", diff: "착오(mistake)는 멘탈 모델이 틀려 상황에 맞지 않는 목표를 세울 때 생기는 오류다(NN/g)." },
  ],
  prompts: {
    ko: "상품 상세에서 여는 전체 화면 사진 보기를 사용자의 멘탈 모델에 맞춰 줘. 사진 보기를 열 때 브라우저 기록에 한 단계를 넣어, 뒤로 가기(휴대폰 뒤로 제스처 포함)를 누르면 사진 보기만 닫히고 상품 상세로 돌아오게 해 줘. 닫기 버튼과 Esc도 같은 동작을 하게 해 줘.",
    en: "Match the full-screen photo viewer on the product page to users' mental model: push a history entry when it opens so that Back (including the phone's back gesture) closes only the viewer and returns to the product page. The close button and Esc should do the same.",
    wrong: [
      { text: "편하게 배송 보험을 장바구니에 자동으로 넣어 줘", why: "장바구니에는 내가 넣은 것만 담긴다는 멘탈 모델을 어기는 몰래 담기 다크 패턴이다(NN/g)." },
      { text: "다른 사이트와 다르게 우리만의 새 내비게이션을 만들어 줘", slug: "jakobs-law", why: "사용자는 다른 사이트에서 익힌 방식을 기대한다. 새 방식은 분명히 나을 때만, 설명과 함께(NN/g)." },
    ],
  },
  anatomy: {
    markup: ["UI 구성 요소가 아니라 사용자의 머릿속 그림이다. 화면에서는 관례를 따르는 이름표·배치·동작(뒤로 가기, 장바구니, 하나뿐인 검색창)으로 나타난다."],
    aria: ["이 사전의 설명: 화면 낭독기 사용자도 같은 관례에 기대므로 역할(role)·이름은 표준 그대로 쓴다 — 버튼은 button, 링크는 a."],
    keyboard: ["키 조작은 없다. 이 사전의 설명: 키 조작에도 관례가 있다 — 대화 상자는 Esc로 닫힌다(WAI-ARIA 작성 지침의 대화 상자 패턴)."],
  },
  sources: [
    { title: "Laws of UX — Mental Model", url: "https://lawsofux.com/mental-model/" },
    { title: "Nielsen Norman Group — Mental Models and User Experience Design", url: "https://www.nngroup.com/articles/mental-models/" },
    { title: "Interaction Design Foundation — What are Mental Models?", url: "https://ixdf.org/literature/topics/mental-models" },
    { title: "Interaction Design Foundation — What are Conceptual Models?", url: "https://ixdf.org/literature/topics/conceptual-models" },
    { title: "W3C — ARIA Authoring Practices Guide", url: "https://www.w3.org/WAI/ARIA/apg/" },
  ],
};

export default term;
