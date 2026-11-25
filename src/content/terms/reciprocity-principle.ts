import type { Term } from "../schema";

const term: Term = {
  slug: "reciprocity-principle",
  nameKo: "상호성 원리",
  nameEn: "Reciprocity principle",
  category: "ux-principles",
  subcategory: "cognitive-bias",
  aliases: ["상호성 원리", "상호성의 법칙", "reciprocity", "reciprocity principle", "law of reciprocity", "reciprocation"],
  tagline: "먼저 받으면 갚고 싶어진다",
  summary:
    "많은 사회적 상황에서 남에게 받은 것을 갚으려는 경향(NN/g). IxDF는 '먼저 받은 행동·선물·도움을 돌려줘야 한다고 느끼는 규범'이라고 쓴다. 치알디니(Robert Cialdini)가 책 『Influence』에서 든 설득의 여섯 원리 — 상호성, 사회적 증거, 호감, 희소성, 권위, 약속과 일관성 — 가운데 첫째다(NN/g·IxDF).",
  usage: [
    "UI에서(NN/g): 무엇이든 요구하기 전에 먼저 준다. 무료 콘텐츠는 오프라인 무료 샘플의 디지털 판이다. 보고서를 주기 전에 연락처부터 받는 대신, 보고서를 소개하는 글을 먼저 읽게 한 뒤 원하면 양식을 채우게 하는 쪽이 낫다.",
    "연구(NN/g가 소개한 Gamberini 외, 2007): 양식을 먼저 채우고 자료를 받는 '보상' 조건과 자료를 먼저 보고 양식을 채우는 '상호성' 조건을 견주자, 상호성 조건에서 양식에 정보를 더 많이 적었지만 양식을 제출할 가능성은 보상 조건이 더 높았다. NN/g는 오래 가는 관계를 원하면 적어도 일부를 먼저 보여 주라고 쓴다.",
    "앱에서(NN/g): 로그인 벽, 긴 튜토리얼, 위치·알림 권한을 앱을 써 보기도 전에 요구하지 않는다. 권한은 필요한 순간에 묻는다 — 음성 버튼을 눌렀을 때 마이크 권한을 묻는 앱처럼.",
    "윤리(IxDF): 상호성은 진심이어야 한다 — 사용자는 조종하려는 시도를 알아채고 신뢰가 무너진다. 지나친 요구로 의무감을 자극하지 말고, 개인 정보를 이용하지 않는다. The Decision Lab도 상호성이 남에게 죄책감을 지워 원하는 것을 얻는 수단으로 쓰일 수 있다고 쓴다.",
  ],
  confusables: [
    { slug: "guest-checkout", diff: "게스트 체크아웃은 가입 없이 주문하게 하고 가입을 주문 뒤로 미루는 결제 흐름이고, 상호성 원리는 먼저 가치를 준 뒤에 요청하라는 원리다. NN/g는 로그인 벽처럼 써 보기도 전에 요구하는 것을 상호성 원리를 거스르는 예로 든다." },
    { slug: "permission-priming", diff: "권한 요청 사전 안내는 시스템 권한 창 앞에 이유를 설명하는 화면이고, 상호성 원리는 먼저 가치를 준 뒤 요청하라는 원리다. NN/g는 앱을 써 보기도 전에 알림·위치 권한을 묻지 말고 필요한 순간에 물으라고 쓴다." },
  ],
  prompts: {
    ko: "자료실의 보고서 받기 흐름을 상호성 원리에 맞게 바꿔 줘. '받기'를 누르면 바로 연락처 양식을 띄우지 말고 보고서 요약(핵심 3가지와 그림 1장)을 먼저 보여 주고, 그 아래에 '전체 보고서 받기' 양식을 두되 이메일 칸 하나만 받아 줘.",
    en: "Rework the report download flow around reciprocity: instead of opening a contact form as soon as 'Download' is pressed, show a summary of the report first (three key points and one chart), then place a 'Get the full report' form below it that asks only for an email.",
    wrong: [
      { text: "앱을 열자마자 알림 권한부터 받아 줘", slug: "permission-priming", why: "NN/g는 가치를 보기 전에 권한을 묻는 것을 상호성 원리를 거스르는 예로 든다. 권한은 필요한 순간에, 이유와 함께 묻는다." },
      { text: "작은 선물을 주고 안 사면 미안하게 느끼게 해 줘", why: "상호성을 죄책감 주기에 쓰는 것이다 — IxDF는 진심이 아닌 상호성이 신뢰를 무너뜨린다고 쓴다." },
    ],
  },
  anatomy: {
    markup: ["UI 구성 요소가 아니라 설득 원리다. 화면에서는 무료 콘텐츠·체험, 요약 먼저 보여 주기, 뒤로 미룬 가입·권한 요청으로 나타난다."],
    aria: ["먼저 보여 주는 요약에도 제목 구조(h2·h3)를 갖춰 화면 낭독기 사용자가 훑을 수 있게 한다."],
    keyboard: ["요약을 다 읽은 뒤 양식으로 Tab이 자연스럽게 이어지게 화면 순서와 초점 순서를 맞춘다."],
  },
  sources: [
    { title: "Nielsen Norman Group — The Reciprocity Principle: Give Before You Take in Web Design", url: "https://www.nngroup.com/articles/reciprocity-principle/" },
    { title: "Interaction Design Foundation — Reciprocity", url: "https://ixdf.org/literature/topics/reciprocity" },
    { title: "The Decision Lab — Reciprocity", url: "https://thedecisionlab.com/reference-guide/psychology/reciprocity" },
  ],
};

export default term;
