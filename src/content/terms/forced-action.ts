import type { Term } from "../schema";

const term: Term = {
  slug: "forced-action",
  nameKo: "강제 행동",
  nameEn: "Forced action",
  category: "ux-principles",
  subcategory: "deceptive-pattern",
  aliases: ["강제 행동", "강제 가입", "강제 등록", "forced action", "forced registration", "forced enrollment"],
  tagline: "원하는 것을 주는 대신 원치 않는 일을 시킨다",
  summary:
    "사용자가 원하는 것을 주는 대가로, 원하지 않는 다른 일을 반드시 하게 만드는 다크 패턴(deceptive.design). sneaking(사용자가 알아채지 못하게)이나 헷갈리는 문구(더 바람직해 보이게)와 함께 쓰이기도 하고, 사실은 선택인 행동을 시각적 방해나 헷갈리는 문구로 필수처럼 보이게 하기도 한다. FTC 부록 A는 'Forced Registration or Enrollment' — 과업을 마치려면 계정을 만들거나 정보를 내놓게 하는 것으로 정의한다(예: '구매를 계속하려면 계정을 만드세요').",
  usage: [
    "deceptive.design: 쿠키 동의 화면에서는 '묶음 동의(bundled consent)'로 나타나기도 한다 — 여러 동의를 한 번의 행동으로 묶어, 골라서 동의하기 어렵거나 불가능하게 한다.",
    "deceptive.design의 예: 2015년 링크트인(LinkedIn)은 가입 단계에 '이메일 주소를 추가해 시작하세요'라는 무해해 보이는 화면과 눈에 띄는 '계속' 버튼을 두었다. 실제로는 이메일함에 들어가 찾을 수 있는 주소를 모두 가져가는 기능이었고, 설명 글은 파란 바탕에 회색이라 대비가 낮았으며, '이 단계 건너뛰기' 링크는 오른쪽 아래에 작게 있었다.",
    "deceptive.design의 참고 이름: Forced disclosure·privacy zuckering·friend spam(Brignull, 2010), forced registration(Bösch 외, 2016), forced action(Gray 외, 2018), forced enrollment(Mathur 외, 2019).",
    "정직한 대안: 과업에 꼭 필요하지 않은 가입·정보 제공은 건너뛸 수 있게 하고, 건너뛰기를 '계속'과 같은 무게로 둔다. 주문이라면 비회원 주문을 두고 가입은 끝난 뒤에 권한다 — 이 사전의 설명.",
  ],
  confusables: [
    { slug: "dark-pattern", diff: "다크 패턴은 속이는 설계 전체이고, 강제 행동은 그중 원하는 것의 대가로 다른 일(가입·정보 제공·묶음 동의)을 시키는 유형이다." },
    { slug: "login-screen", diff: "로그인·가입 화면은 계정으로 들어가거나 계정을 만드는 화면이다. 과업을 마치려면 반드시 이 화면을 거치게 하면 강제 행동이 된다 — FTC 예 '구매를 계속하려면 계정을 만드세요'." },
    { slug: "guest-checkout", diff: "게스트 체크아웃은 가입 없이 주문하게 하는 선택지다. 주문 전에 가입을 꼭 하게 만드는 강제 행동(FTC Forced Registration)을 피하는 정직한 대안이 된다 — 이 사전의 설명." },
    { slug: "trick-wording", diff: "헷갈리는 문구는 말로 오해하게 만드는 것이고, 강제 행동은 원하는 것의 대가로 다른 일을 시키는 것이다. deceptive.design은 둘이 함께 쓰이기도 한다고 쓴다." },
  ],
  prompts: {
    ko: "쇼핑몰 주문 흐름에서 가입을 강요하지 않게 바꿔 줘. 장바구니 다음 화면에 '비회원으로 주문'과 '로그인·가입하고 주문'을 같은 크기의 버튼으로 나란히 두고, 가입 권유는 주문이 끝난 확인 화면에서 한 번만 해. 마케팅 수신 동의는 가입 약관과 묶지 말고 따로, 비워 둔 칸으로.",
    en: "Stop forcing sign-up in the checkout flow. After the cart, show 'Check out as guest' and 'Sign in or create account' as equal-sized buttons side by side, and suggest creating an account only once on the order confirmation screen. Keep marketing consent separate from the terms, as its own unchecked box.",
    wrong: [
      { text: "주문하려면 무조건 가입하게 해 줘", why: "FTC 부록 A가 Forced Registration의 예로 드는 '구매를 계속하려면 계정을 만드세요' 모양이다." },
      { text: "가입 없이 주문하는 길도 만들어 줘", slug: "guest-checkout", why: "가입을 미루고 주문하게 하는 게스트 체크아웃이다. 강제 행동을 피하는 쪽이다." },
    ],
  },
  anatomy: {
    markup: ["필수가 아닌 단계에는 '건너뛰기'를 버튼으로, '계속'과 같은 크기·대비로 둔다. 동의는 항목마다 따로 체크박스로 받는다 — 이 사전의 설명."],
    aria: ["건너뛰기 버튼의 이름에 결과를 담는다('가입 없이 주문하기'). 필수 표시는 정말 필수인 칸에만 required로 붙인다 — 이 사전의 설명."],
    keyboard: ["건너뛰기도 Tab으로 닿고 Enter로 눌린다. 키보드 순서에서 '계속' 뒤 멀리 밀어 두지 않는다 — 이 사전의 설명."],
  },
  sources: [
    { title: "Deceptive Patterns (deceptive.design) — Forced action", url: "https://www.deceptive.design/types/forced-action" },
    { title: "FTC Staff Report (2022) — Bringing Dark Patterns to Light (Forced Registration or Enrollment, Appendix A)", url: "https://www.ftc.gov/system/files/ftc_gov/pdf/P214800%20Dark%20Patterns%20Report%209.14.2022%20-%20FINAL.pdf" },
  ],
};

export default term;
