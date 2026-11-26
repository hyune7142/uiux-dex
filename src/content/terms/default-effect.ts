import type { Term } from "../schema";

const term: Term = {
  slug: "default-effect",
  nameKo: "디폴트 효과",
  nameEn: "Default effect",
  category: "ux-principles",
  subcategory: "cognitive-bias",
  aliases: ["디폴트 효과", "기본값 효과", "기본 설정 효과", "default effect", "default bias", "opt-out", "옵트아웃", "옵트인", "opt-in", "미리 체크된 칸", "기본값 그대로 두기"],
  tagline: "사람들은 대부분 기본값을 그대로 둔다",
  summary:
    "처음부터 정해 둔 값(기본값)을 사람들이 대부분 바꾸지 않고 그대로 두어, 기본값이 곧 결과가 되는 현상. 존슨과 골드스타인(Johnson & Goldstein, 2003, Science)의 장기 기증 연구가 대표적이다: 기증을 따로 신청해야 하는 나라(옵트인)와 거부를 따로 해야 하는 나라(옵트아웃)의 동의율이 크게 갈렸다.",
  usage: [
    "원전 자료: 옵트인인 독일의 기증 동의율은 약 12%, 이웃한 옵트아웃 나라 오스트리아는 99.98%였다. 같은 연구의 온라인 실험에서도 기본값이 '기증 안 함'인 조건만 기증 선택이 뚜렷하게 낮았다(Johnson & Goldstein, 2003). 다만 실제 기증 건수까지 그만큼 차이 나는지는 뒤 연구에서 엇갈린다.",
    "화면에서는 대부분이 원할 안전한 값을 기본으로 둔다 — 개인 정보 보호 설정은 켜진 쪽, 배송지는 지난번 주소, 알림은 꼭 필요한 것만(Nielsen Norman Group).",
    "윤리적 사용 주의: 광고 수신·유료 부가 서비스·개인 정보 제공 동의를 미리 체크해 두는 것은 속임수 설계(다크 패턴)이고 여러 나라 법규(예: EU GDPR의 동의 요건)에도 어긋난다. 사용자에게 이로운 쪽만 기본값으로 둔다.",
  ],
  confusables: [
    { slug: "anchoring", diff: "앵커링은 먼저 본 숫자가 어림을 끌어당기는 것이고, 디폴트 효과는 정해 둔 값을 바꾸지 않고 그대로 두는 것이다. 입력칸의 기본 숫자는 둘 다로 작동한다." },
    { slug: "checkbox", diff: "체크박스는 켜고 끄는 입력 UI이고, 디폴트 효과는 그 체크박스가 처음에 체크돼 있느냐가 결과를 좌우한다는 원리다." },
    { slug: "teslers-law", diff: "테슬러의 법칙은 줄일 수 없는 복잡성을 시스템과 사용자 중 누가 떠안느냐의 원리이고, 디폴트 효과는 기본값을 그대로 두는 경향이다. 알맞은 기본값은 결정 하나를 시스템이 대신 떠안는 방법이다 — 이 사전의 설명." },
    { slug: "preselection", diff: "사전 선택은 디폴트 효과를 회사에 이롭게 쓰는 다크 패턴이다 — 광고 수신·부가 상품·추적 쿠키 칸을 미리 체크해 둔다(FTC). deceptive.design과 EDPB(Deceptive snugness) 모두 디폴트 효과를 이용한다고 쓴다." },
    { slug: "sludge", diff: "슬러지는 넛지의 반대 — 원하는 선택에 마찰을 더하는 것이다(NN/g·The Decision Lab). The Decision Lab은 원하는 선택을 기본값으로 두는 것을 선택 설계의 예로 든다." },
  ],
  prompts: {
    ko: "회원 가입 양식의 기본값을 정직하게 정해 줘. 필수 약관 동의만 체크하게 하고, 광고·마케팅 수신 동의는 체크되지 않은 상태로 따로 둬. 2단계 인증 같은 보호 설정은 켜진 채로 시작하고 끄는 방법을 바로 옆에 적어 줘.",
    en: "Set honest defaults on the sign-up form: only the required terms need ticking; leave marketing consent unchecked as a separate checkbox. Start protective settings like two-factor authentication turned on, with how to turn it off right next to it.",
    wrong: [
      { text: "마케팅 동의를 미리 체크해 두면 동의율 오르겠지", why: "미리 체크된 동의는 속임수 설계이고 개인 정보 법규상 유효한 동의로 보기 어렵다." },
      { text: "가격 입력칸에 높은 숫자를 먼저 넣어 줘", slug: "anchoring", why: "먼저 본 숫자로 어림을 끌어당기는 앵커링 요청이다." },
    ],
  },
  anatomy: {
    markup: [
      "UI 구성 요소가 아니라 판단 현상이다. 화면에서는 입력의 처음 값(checked, selected, value), 미리 고른 보기, 설정의 처음 상태로 나타난다.",
      "<input type=\"checkbox\" checked>처럼 기본값은 마크업에 그대로 드러나므로, 기본으로 켜 둘지 하나하나 정해 둔다.",
    ],
    aria: [
      "기본으로 켜진 설정은 화면 낭독기에도 '체크됨'으로 읽힌다 — 무엇이 켜져 있는지 이름만 듣고 알 수 있게 라벨을 분명히 쓴다.",
      "동의는 한 칸에 한 가지만 묶는다. 여러 동의를 한 체크박스에 숨기지 않는다.",
    ],
    keyboard: ["키 조작은 없다. 기본값을 바꾸는 칸에도 Tab이 닿고 Space로 바뀌어야 한다 — 바꾸기 어렵게 만든 기본값은 속임수다."],
  },
  sources: [
    { title: "Nielsen Norman Group — The Power of Defaults", url: "https://www.nngroup.com/articles/the-power-of-defaults/" },
    { title: "Johnson & Goldstein (2003) — Do Defaults Save Lives?, Science 302", url: "https://www.dangoldstein.com/papers/DefaultsScience.pdf" },
    { title: "Mathur 외 (2019) — Dark Patterns at Scale (Princeton)", url: "https://webtransparency.cs.princeton.edu/dark-patterns/" },
  ],
};

export default term;
