import type { Term } from "../schema";

const term: Term = {
  slug: "trick-wording",
  nameKo: "헷갈리는 문구",
  nameEn: "Trick wording",
  category: "ux-principles",
  subcategory: "deceptive-pattern",
  aliases: ["헷갈리는 문구", "속임수 문구", "트릭 질문", "trick wording", "trick questions", "trick question"],
  tagline: "훑어 읽으면 반대로 고르게 되는 말",
  summary:
    "헷갈리거나 오해하기 쉬운 말로, 사용자가 원하지 않은 행동을 하게 만드는 다크 패턴(deceptive.design). 사람들은 온라인에서 글을 다 읽지 않고 훑어 읽는데, 이 패턴은 그 습관을 노려 한 가지를 말하는 것처럼 보이게 하고 실제로는 사용자에게 이롭지 않은 다른 것을 말한다. FTC 부록 A는 'Trick Questions' — 모호하거나 헷갈리는 말, 흔히 이중 부정으로 원하지 않는 쪽으로 이끄는 것으로 정의한다.",
  usage: [
    "FTC 부록 A의 예: '이메일 소식을 받고 싶지 않으면 체크를 해제하세요', 체크하지 않으면 대출 자동 연장에 동의한 것으로 보는 '대출 연장 옵션을 거절합니다' 칸, 구독을 해지하려는데 '아니요, 해지'라고 적혀 있지만 실제로는 해지하지 않고 해지 과정에서 빠져나가게 하는 버튼.",
    "deceptive.design의 예: 2010~2013년 라이언에어(Ryanair)는 항공권 예약 중 드롭다운에 '거주 국가를 고르세요'를 크게 적었다. 거기서 나라를 고르면 여행자 보험을 함께 사게 됐고, 보험을 빼는 'No travel insurance required'는 나라 목록 사이(라트비아와 리투아니아 사이)에 들어 있었다 — 헷갈리는 문구에 시각적 방해를 더한 예다.",
    "NN/g는 '시각·문구 속임수'의 예로 질문과 답의 보기를 오해하게 쓰는 것(이중 부정 등)을 든다. EDPB 지침 03/2022의 가까운 유형 'Ambiguous wording or information'은 개인정보를 어떻게 처리하는지 모호하고 흐릿한 말로 알려 사용자가 확신하지 못하게 하는 것이다(예: '여러분의 데이터는 서비스 개선에 쓰일 수 있습니다').",
    "deceptive.design의 참고 이름: Trick questions(Brignull, 2010; Mathur 외, 2019).",
    "정직한 대안: 칸 하나에 동작 하나, 체크하면 '받는다'처럼 모든 칸을 같은 방향(긍정형)으로 쓰고 부정어를 겹치지 않는다. 버튼 이름은 누르면 일어나는 일 그대로('해지하기'·'구독 유지') — 이 사전의 설명.",
  ],
  confusables: [
    { slug: "dark-pattern", diff: "다크 패턴은 속이는 설계 전체이고, 헷갈리는 문구는 그중 말(이중 부정·모호한 보기)로 오해하게 만드는 유형이다." },
    { slug: "checkbox", diff: "체크박스는 켜고 끄는 입력이다. 칸마다 '체크 = 받기'와 '체크 = 받지 않기'를 섞어 쓰면 헷갈리는 문구가 된다 — FTC 예 '받고 싶지 않으면 체크를 해제하세요'." },
    { slug: "framing-effect", diff: "프레이밍 효과는 같은 사실을 이득·손실 어느 틀로 말하느냐에 따라 선택이 바뀌는 경향이다. 헷갈리는 문구는 사실 자체를 잘못 알게 하는 말이다 — 이 사전의 설명." },
    { slug: "forced-action", diff: "강제 행동은 원하는 것을 얻으려면 다른 일을 꼭 해야 하게 만드는 것이다. deceptive.design은 선택인 행동을 헷갈리는 문구로 필수처럼 보이게 하기도 한다고 쓴다." },
  ],
  prompts: {
    ko: "가입 화면의 수신 동의 칸을 정리해 줘. 칸마다 '체크하면 받는다'로 같은 방향으로 쓰고, 처음에는 모두 비워 둬. '않으면'·'해제하세요' 같은 부정어를 쓰지 말고, 아래 버튼 이름은 누르면 일어나는 일 그대로 적어.",
    en: "Clean up the consent checkboxes on the sign-up screen. Phrase every box the same way ('check to receive') and leave them all unchecked. Avoid negatives like 'uncheck if you don't…', and label the buttons with exactly what happens when pressed.",
    wrong: [
      { text: "'받고 싶지 않으면 체크 해제'로 써서 그냥 넘기게 해 줘", why: "FTC 부록 A가 Trick Questions의 예로 드는 문구 그대로다." },
      { text: "'30% 할인'보다 '3만 원 아껴요'로 바꿔 줘", slug: "framing-effect", why: "같은 사실을 다른 틀로 말하는 프레이밍이다. 사실을 잘못 알게 하지 않으면 헷갈리는 문구가 아니다." },
    ],
  },
  anatomy: {
    markup: ["동의 칸은 <input type=\"checkbox\">와 <label>을 짝지어, 라벨이 '체크하면 무엇이 되는지'를 긍정형으로 말하게 한다 — 이 사전의 설명."],
    aria: ["라벨과 버튼 이름이 화면 낭독기로도 똑같이 읽힌다. 보이는 글과 다른 aria-label을 붙여 뜻을 바꾸지 않는다 — 이 사전의 설명."],
    keyboard: ["체크박스는 Space로 켜고 끈다. 문구가 헷갈리면 키보드 사용자도 똑같이 반대로 고르게 된다."],
  },
  sources: [
    { title: "Deceptive Patterns (deceptive.design) — Trick wording", url: "https://www.deceptive.design/types/trick-wording" },
    { title: "FTC Staff Report (2022) — Bringing Dark Patterns to Light (Trick Questions, Appendix A)", url: "https://www.ftc.gov/system/files/ftc_gov/pdf/P214800%20Dark%20Patterns%20Report%209.14.2022%20-%20FINAL.pdf" },
    { title: "Nielsen Norman Group — Deceptive Patterns in UX (Visual or wording tricks)", url: "https://www.nngroup.com/articles/deceptive-patterns/" },
    { title: "EDPB — Guidelines 03/2022 (Ambiguous wording or information, 4.6.2)", url: "https://www.edpb.europa.eu/system/files/documents/2023-02/edpb_03-2022_guidelines_on_deceptive_design_patterns_in_social_media_platform_interfaces_v2_en_0.pdf" },
  ],
};

export default term;
