import type { Term } from "../schema";

const term: Term = {
  slug: "inattentional-blindness",
  nameKo: "무주의 맹시",
  nameEn: "Inattentional blindness",
  category: "ux-principles",
  subcategory: "attention",
  aliases: ["무주의 맹시", "inattentional blindness"],
  tagline: "다른 데 몰두하면 눈앞에 있는 것도 안 보인다",
  summary:
    "주의가 다른 곳에 쏠려 있어 눈앞에 버젓이 있는 것을 놓치는 현상(NN/g 요약). The Decision Lab은 '주의가 다른 곳을 향해 있어 시야 안의 예상치 못한 것을 알아채지 못하는 것'이라고 쓴다. 이름은 맥·록(Arien Mack, Irvin Rock)이 1998년 책에서 정식으로 붙였고, 사이먼스·차브리스(Simons & Chabris)의 1999년 '보이지 않는 고릴라' 실험 — 흰 옷 선수의 패스를 세는 동안 고릴라 옷을 입은 사람이 9초 가까이 지나가도 약 절반이 못 봄 — 으로 널리 알려졌다(The Decision Lab).",
  usage: [
    "변화 맹시와 다르다: 무주의 맹시는 아무것도 바뀌지 않아도 생긴다 — 거기 있는 것을 그냥 못 본다(The Decision Lab). 보인다는 것이 곧 지각했다는 뜻은 아니다(The Decision Lab).",
    "인지 부하가 높을수록, 예상 밖의 것일수록 놓치기 쉽다(The Decision Lab). 비행 중 고장 난 착륙 장치 표시등에 몰두한 조종실이 자동 조종이 풀려 서서히 내려가는 것을 알아채지 못한 1972년 이스턴 항공 401편 사고는 무주의 맹시가 유일한 원인은 아니었지만, 인적 요인·시스템 설계 분야의 기초 사례가 되었다(The Decision Lab).",
    "이 사전의 설명: 화면에서는 사용자가 한 과제에 몰두해 있는 동안 다른 곳에 띄운 새 기능 안내·경고가 같은 이유로 보이지 않을 수 있다. 꼭 봐야 할 것은 사용자가 하고 있는 일의 흐름 안에 둔다.",
  ],
  confusables: [
    { slug: "change-blindness", diff: "변화 맹시는 무언가 바뀐 것을 못 알아채는 것이고, 무주의 맹시는 바뀐 것이 없어도 주의가 다른 데 있어 거기 있는 것을 못 보는 것이다(The Decision Lab)." },
    { slug: "selective-attention", diff: "선택적 주의는 목표와 관련된 것만 골라 보는 과정이고, 무주의 맹시는 그렇게 주의가 쏠린 결과 예상 못 한 것을 놓치는 현상이다. 이 사전의 설명: 골라 보는 만큼 놓치는 것도 생긴다." },
  ],
  prompts: {
    ko: "송금 금액을 입력하는 동안 무주의 맹시로 수수료 안내를 놓치지 않게 해 줘. 화면 위 띠에 따로 두지 말고, 금액 입력칸 바로 아래에 '수수료 500원 · 받는 분은 9,500원을 받아요'를 입력하는 대로 바꿔 보여 주고, 같은 내용을 '보내기' 버튼 위 확인 줄에도 넣어 줘.",
    en: "Keep the fee notice from being missed to inattentional blindness while the user types a transfer amount: instead of a separate strip at the top, show 'Fee ₩500 · Recipient gets ₩9,500' right under the amount field, updating as they type, and repeat it on the confirmation line above the 'Send' button.",
    wrong: [
      { text: "수수료 안내는 화면 맨 위에 공지로 걸어 줘", why: "금액 입력에 몰두한 사용자는 그 흐름 밖의 공지를 못 볼 수 있다." },
      { text: "안내를 번쩍이게 해서 눈에 띄게 해 줘", why: "깜빡임은 1초에 3번 이하여야 하고(WCAG 2.3.1) 산만해진다. 안내는 하고 있는 일의 흐름 안에 둔다." },
    ],
  },
  anatomy: {
    markup: ["UI 구성 요소가 아니라 지각 현상이다. 화면에서는 꼭 봐야 할 정보를 사용자가 하고 있는 일의 흐름(입력칸 곁, 확인 단계) 안에 두는 것으로 나타난다."],
    aria: ["입력하는 대로 바뀌는 안내는 입력칸에 aria-describedby로 이어, 화면 낭독기도 그 칸에서 함께 읽게 한다."],
    keyboard: ["키 조작은 없다."],
  },
  sources: [
    { title: "Nielsen Norman Group — Inattentional Blindness in Interfaces (video)", url: "https://www.nngroup.com/videos/inattentional-blindness-in-interfaces/" },
    { title: "The Decision Lab — Inattentional Blindness", url: "https://thedecisionlab.com/reference-guide/psychology/inattentional-blindness" },
    { title: "The Decision Lab — Change Blindness", url: "https://thedecisionlab.com/reference-guide/psychology/change-blindness" },
  ],
};

export default term;
