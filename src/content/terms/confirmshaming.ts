import type { Term } from "../schema";

const term: Term = {
  slug: "confirmshaming",
  nameKo: "거절 망신 주기",
  nameEn: "Confirmshaming",
  category: "ux-principles",
  subcategory: "deceptive-pattern",
  aliases: ["거절 망신 주기", "컨펌셰이밍", "컨펌 셰이밍", "confirmshaming", "confirm shaming", "manipulink", "toying with emotion"],
  tagline: "거절 문구로 죄책감·수치심을 건드린다",
  summary:
    "죄책감·수치심 같은 불편한 감정을 건드려, 그러지 않았을 행동을 하게 만드는 다크 패턴(deceptive.design). 흔히 거절 버튼·링크의 문구를 사용자를 깎아내리는 말로 써서 거절하는 쪽이 나쁜 사람처럼 느끼게 한다. FTC 부록 A는 'Confirm Shaming' — 다른 보기를 나쁜 결정처럼 틀 지어 수치심으로 몰아가는 것 — 으로, NN/g는 '감정을 조종하는 설계'의 한 예로 든다.",
  usage: [
    "예(출처 원문을 옮김): 일회 구매 대신 정기 구매를 고르게 하려고 거절 쪽에 '아니요, 저는 돈 아끼기 싫어요'를 쓴다(FTC). 할인 코드를 받으려 이메일을 묻는 창에서 거절 링크를 '괜찮아요, 저는 돈 아끼는 게 싫어요'로 쓴다 — NN/g는 이런 링크를 'manipulink'라고 부른다. 구급용품 쇼핑몰이 알림 허용을 묻는 창의 거절 링크를 '아니요, 저는 살고 싶지 않아요'로 썼다(deceptive.design).",
    "NN/g: 감정을 조종하는 설계는 사용자를 겁주거나, 죄책감을 주거나, 망신 줘서 회사가 원하는 선택을 하게 한다. 점검 질문 — 거절할 때 부끄럽거나 불안하거나 죄책감을 느낄 수 있나?",
    "EDPB 'Emotional Steering'(지침 각주: 'Toying with Emotions'와 밀접): 말이나 그림·색으로 지나치게 긍정적(안전하다·보상받는다)이거나 지나치게 부정적(두렵다·죄책감·벌받는다)인 분위기를 만들어 개인정보에 불리한 행동을 하게 한다. 예로 계정을 지우려는 사람에게 '모든 것을 영원히 잃습니다', '친구들이 당신을 잊을 거예요'처럼 부정적 결과만 강조하는 것을 든다. deceptive.design은 참고 이름으로 Confirmshaming(Anon, 2016)과 Toying with emotion(Gray 외, 2018)을 든다.",
    "정직한 대안: 거절 보기는 '괜찮아요', '다음에 할게요'처럼 중립적인 말로, 수락 보기와 같은 종류의 버튼으로 둔다 — 이 사전의 설명.",
  ],
  confusables: [
    { slug: "dark-pattern", diff: "다크 패턴은 속이는 설계 전체이고, 거절 망신 주기는 그중 거절 문구로 감정을 건드리는 유형이다." },
    { slug: "confirm", diff: "컨펌은 실행 전에 '정말 할까요?'를 묻는 창이다. 영어 이름이 비슷하지만 거절 망신 주기(confirmshaming)는 거절 보기의 문구로 수치심을 건드리는 것이다 — 확인 창의 취소 버튼을 깎아내리는 말로 쓰면 둘이 겹친다(이 사전의 설명)." },
    { slug: "button", diff: "버튼 문구는 누르면 일어날 일을 그대로 말한다. 거절 망신 주기는 거절 버튼·링크의 문구를 사용자를 깎아내리는 말로 쓰는 것이다(deceptive.design)." },
    { slug: "loss-aversion", diff: "손실 회피는 잃는 아픔을 크게 느끼는 경향이다. 거절을 '돈 아끼기 싫어요'처럼 손해로 틀 짓는 FTC의 예나, 계정 삭제 때 '모든 것을 잃는다'만 강조하는 EDPB의 예가 그 경향을 건드린다 — 손실 회피와 잇는 것은 이 사전의 설명." },
  ],
  prompts: {
    ko: "뉴스레터 가입 창의 문구를 정직하게 바꿔 줘. 수락은 '가입하기', 거절은 '괜찮아요'처럼 중립적인 말로 쓰고, 두 버튼을 같은 크기·같은 모양으로 나란히 둬. 거절했을 때 사용자를 깎아내리거나 겁주는 말은 어디에도 쓰지 마.",
    en: "Rewrite the newsletter sign-up copy honestly: use 'Sign up' to accept and a neutral 'No thanks' to decline, as two buttons of the same size and style side by side. Never use wording that belittles or scares people for declining.",
    wrong: [
      { text: "거절 버튼은 '아니요, 저는 할인 싫어요'로 해 줘", why: "FTC·NN/g가 거절 망신 주기의 예로 드는 문구 그대로다." },
      { text: "삭제 전에 '정말 삭제할까요?' 물어봐 줘", slug: "confirm", why: "되돌리기 어려운 동작 전에 묻는 컨펌이다. 보기 문구가 중립적이면 거절 망신 주기가 아니다." },
    ],
  },
  anatomy: {
    markup: ["수락·거절 모두 <button>으로, 같은 크기 규칙을 쓴다. 문구는 결과를 그대로 말한다('가입하기'·'괜찮아요') — 이 사전의 설명."],
    aria: ["버튼 이름이 곧 문구라 깎아내리는 문구는 화면 낭독기 사용자에게도 그대로 전달된다. 이름을 중립적으로 쓴다 — 이 사전의 설명."],
    keyboard: ["두 버튼 모두 Tab으로 닿고, Esc로 창을 닫으면 거절과 같게 처리한다 — 이 사전의 설명."],
  },
  sources: [
    { title: "Deceptive Patterns (deceptive.design) — Confirmshaming", url: "https://www.deceptive.design/types/confirmshaming" },
    { title: "FTC Staff Report (2022) — Bringing Dark Patterns to Light (Confirm Shaming, Appendix A)", url: "https://www.ftc.gov/system/files/ftc_gov/pdf/P214800%20Dark%20Patterns%20Report%209.14.2022%20-%20FINAL.pdf" },
    { title: "FTC — Bringing Dark Patterns to Light (보고서 쪽, 2022년 9월)", url: "https://www.ftc.gov/reports/bringing-dark-patterns-light" },
    { title: "Nielsen Norman Group — Deceptive Patterns in UX (Emotionally manipulative designs)", url: "https://www.nngroup.com/articles/deceptive-patterns/" },
    { title: "EDPB — Guidelines 03/2022 (Emotional Steering, 4.3.1)", url: "https://www.edpb.europa.eu/system/files/documents/2023-02/edpb_03-2022_guidelines_on_deceptive_design_patterns_in_social_media_platform_interfaces_v2_en_0.pdf" },
  ],
};

export default term;
