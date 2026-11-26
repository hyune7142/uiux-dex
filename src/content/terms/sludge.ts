import type { Term } from "../schema";

const term: Term = {
  slug: "sludge",
  nameKo: "슬러지",
  nameEn: "Sludge",
  category: "ux-principles",
  subcategory: "deceptive-pattern",
  aliases: ["슬러지", "sludge"],
  tagline: "넛지의 반대 — 이로운 선택에 마찰을 쌓는다",
  summary:
    "사람들이 원하는(자기에게 이로운) 선택을 하기 어렵게 만드는 마찰·장벽을 가리키는 행동과학의 말(The Decision Lab). 좋은 선택을 쉽게 만드는 넛지(nudge)의 반대다(NN/g·The Decision Lab). 탈러와 선스타인(Thaler & Sunstein)은 '자기 기준으로 더 나아질 결과를 얻기 어렵게 만드는 마찰로 이루어진 선택 설계의 모든 측면'이라고 정의한다(NN/g 인용). NN/g는 '어떤 다크 패턴은 슬러지'라고 쓴다 — 다만 다크 패턴에는 마찰 말고도 속임·감정 조종이 있고, 마찰이 늘 나쁜 것도 아니다(The Decision Lab).",
  usage: [
    "NN/g의 예: 광고·맞춤 쿠키를 거부하려면 여러 화면을 눌러 지나가야 하는 쿠키 동의 창. The Decision Lab의 예: 가입은 정보 입력과 결제 수단 고르기로 끝나는데, 해지는 지루한 전화를 걸어 이유를 설명하고 붙잡는 말을 들어야 하는 구독 — 이 번거로움은 실수가 아니라 의도된 설계라고 쓴다.",
    "말의 유래(The Decision Lab): 탈러는 『넛지』 10년 뒤 글 'Nudge, not sludge'에서 '사실상 나쁜 쪽으로 하는 넛지'를 슬러지라 불렀고, 선스타인은 2021년 책 『Sludge』에서 행정 절차의 번거로움을 다뤘다. 탈러는 슬러지가 환급·세액 공제 신청처럼 이로운 행동을 막거나, 너무 좋아 보이는 거래에 투자하는 것처럼 스스로를 해치는 행동을 부추기는 두 형태라고 썼다.",
    "마찰이 늘 나쁜 것은 아니다(The Decision Lab): 개인정보 보호 절차처럼 일부러 둔 마찰은 무엇을 내주는지 한 번 더 생각하게 할 수 있다. 그래서 슬러지를 '나쁜 넛지'로 쓰는 뜻과, 좋든 나쁘든 결정을 더 번거롭게 하는 과정으로 쓰는 뜻이 함께 쓰인다.",
    "NN/g(2024)는 탈러(2021)의 말 '넛지를 만드는 데서 슬러지를 줄이는 쪽으로 옮겨 가는 편이 더 생산적일 수 있다'를 인용하며, 결정 흐름을 단순하게 하면 만족·재방문이 늘고 고객 문의·환불이 줄 수 있다고 쓴다. The Decision Lab은 슬러지를 찾아내는 '슬러지 감사(sludge audit)'를 소개한다.",
    "정직한 대안: 사용자가 원하는 쪽(거부·해지·환급 신청)의 단계 수를 반대쪽(허용·가입·구매)과 같게 맞춘다. 마찰을 일부러 둔다면 사용자를 보호하는 곳(되돌릴 수 없는 삭제 등)에만 — 이 사전의 설명.",
  ],
  confusables: [
    { slug: "dark-pattern", diff: "다크 패턴은 회사에 이롭게 속이거나 몰아가는 설계이고, 슬러지는 이로운 선택에 쌓인 마찰이다. NN/g는 어떤 다크 패턴은 슬러지지만 다크 패턴에는 속임·감정 조종도 있다고 쓰고, The Decision Lab은 해지를 어렵게 하거나 거부 버튼을 숨기는 것을 다크 패턴이 된 슬러지의 예로 든다." },
    { slug: "hard-to-cancel", diff: "해지 방해는 가입은 쉽고 해지는 어렵게 하는 다크 패턴이다. The Decision Lab은 지루한 해지 전화를 슬러지의 예로 든다 — 해지 방해는 슬러지가 해지에 쌓인 경우다." },
    { slug: "default-effect", diff: "디폴트 효과는 기본값을 그대로 두는 경향으로, The Decision Lab은 원하는 선택을 기본값으로 두는 것을 선택 설계(choice architecture)의 예로 든다 — 선택을 쉽게 하는 넛지 쪽이다(이 사전의 설명). 슬러지는 그 반대로, 원하는 쪽에 마찰을 더한다." },
  ],
  prompts: {
    ko: "쿠키 동의 창의 거부 흐름에서 슬러지를 없애 줘. 첫 화면에 '모두 허용'과 '모두 거부'를 같은 크기·같은 모양 버튼으로 나란히 두고, 항목별로 고르는 '설정'은 세 번째 선택으로 둬. 거부까지 누르는 횟수가 허용과 같은 1번이 되게 해.",
    en: "Remove the sludge from the cookie dialog's reject flow: put 'Accept all' and 'Reject all' side by side as equal buttons on the first screen, with 'Settings' for per-category choices as a third option. Rejecting should take one click, the same as accepting.",
    wrong: [
      { text: "쿠키 거부는 설정 화면 세 개를 지나야 하게 해 줘", why: "NN/g가 슬러지의 예로 드는 '여러 화면을 지나야 거부되는 쿠키 동의 창' 그대로다." },
      { text: "알림 수신을 기본으로 켜 둬", slug: "default-effect", why: "기본값으로 선택을 이끄는 디폴트 효과(넛지 쪽)다. 이로운 쪽인지는 따로 따져야 하고, 마찰을 쌓는 슬러지와는 방향이 반대다." },
    ],
  },
  anatomy: {
    markup: ["UI 부품이 아니라 흐름의 성질이다. 화면에서는 반대쪽보다 긴 단계, 숨긴 메뉴, 전화·우편 같은 다른 수단 요구로 나타난다 — 이 사전의 설명."],
    aria: ["사용자가 원하는 쪽 버튼에도 같은 역할(button)과 결과를 말하는 이름을 준다 — 이 사전의 설명."],
    keyboard: ["원하는 쪽까지 가는 키 입력 수를 반대쪽과 견줘 본다. 키보드 사용자에게는 단계 하나하나가 더 큰 마찰이 된다 — 이 사전의 설명."],
  },
  sources: [
    { title: "Nielsen Norman Group — Deceptive Patterns in UX (Sludge)", url: "https://www.nngroup.com/articles/deceptive-patterns/" },
    { title: "Nielsen Norman Group — Clean the Sludge from Decision-Making Workflows", url: "https://www.nngroup.com/articles/sludge-decisions/" },
    { title: "The Decision Lab — Sludge", url: "https://thedecisionlab.com/reference-guide/psychology/sludge" },
  ],
};

export default term;
