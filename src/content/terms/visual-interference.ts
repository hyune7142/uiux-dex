import type { Term } from "../schema";

const term: Term = {
  slug: "visual-interference",
  nameKo: "시각적 방해",
  nameEn: "Visual interference",
  category: "ux-principles",
  subcategory: "deceptive-pattern",
  aliases: ["시각적 방해", "잘못된 위계", "거짓 위계", "visual interference", "false hierarchy", "misdirection", "pressured upselling"],
  tagline: "크기·색·자리로 중요한 선택을 묻는다",
  summary:
    "사용자는 정보가 분명하고 예상한 대로 보이길 기대하는데, 그것을 숨기거나 흐리거나 다른 것처럼 꾸민 다크 패턴(deceptive.design). 작고 대비 낮은 글자, 정신없이 복잡한 화면, 예상 못 한 모양·자리에 둔 중요한 정보가 그 방법이다. FTC 부록 A는 'Misdirection'(한쪽에 주의를 모아 다른 쪽에서 눈을 돌림)과 'False Hierarchy'(대비되는 눈에 띔으로 특정 선택으로 몰아감)로, EDPB는 'Hidden in plain sight'로 부른다.",
  usage: [
    "FTC 부록 A의 예 — False Hierarchy: 해지 중 '구독 유지'는 밝은 주황 버튼으로, '구독 해지'는 그 아래 작고 옅은 회색 링크로 숨긴다. Misdirection: 소계는 밝은 초록 상자로 강조하고, 꼭 내야 하는 세금·수수료는 강조 없는 아래쪽에 두어 최종 금액이 더 크다는 것을 못 보게 한다.",
    "deceptive.design의 예: 테슬라 앱 구매 화면에서 '업그레이드는 환불되지 않는다'는 문구가 그 화면에서 가장 대비가 낮은 글자였다. 참고 이름으로 Misdirection(Brignull, 2010), False hierarchy(Gray 외, 2018), Visual interference(Mathur 외, 2019)를 든다.",
    "EDPB 'Hidden in plain sight': 개인정보 관련 정보·설정을 눈에 덜 띄는 모양(작은 글자, 읽기 어려운 낮은 대비 등)으로 두어 더 많이 수집하는 쪽으로 이끄는 것. 같은 지침은 모든 선택지가 똑같이 생길 필요는 없지만, 하나를 강조한다면 개인정보를 가장 적게 쓰는 쪽이어야 한다고 쓴다(개인정보 설정 맥락).",
    "주 버튼을 하나 두는 위계 자체는 정상 설계다. 문제는 사용자가 찾는 선택(거절·해지·필수만)을 버튼이 아닌 것처럼 낮추거나 묻는 것이다 — 이 사전의 설명.",
    "한국 법(현행 본문, 2026-07-21 시행): 전자상거래법 제21조의2 제1항 제3호는 구매·이용, 회원가입, 계약체결 또는 구매취소·회원탈퇴·계약해지에 관한 선택 항목들 사이에 크기·모양·색깔 등 시각적으로 현저한 차이를 두어 표시하는 행위로서, 가목(특정 항목만 선택할 수 있는 것처럼 잘못 알게 할 우려) 또는 나목(특정 항목을 반드시 선택해야만 하는 것으로 잘못 알게 할 우려)에 해당하는 경우를 정한다. 해당 여부 판단은 하지 않는다(법률 자문 아님).",
  ],
  confusables: [
    { slug: "dark-pattern", diff: "다크 패턴은 속이는 설계 전체이고, 시각적 방해는 그중 '보이는 모양'으로 속이는 유형이다." },
    { slug: "button", diff: "버튼은 누르는 부품이고 주·보조 버튼으로 무게를 나누는 것은 정상 설계다. 시각적 방해는 사용자가 찾는 '해지·거절' 쪽을 옅은 글자 링크로 낮춰 다른 쪽으로 모는 것이다(FTC False Hierarchy 예)." },
    { slug: "visual-hierarchy", diff: "시각적 위계는 무엇을 먼저 보게 할지 정하는 원리이고, 시각적 방해는 그 위계를 사용자에게 불리하게 짜는 것 — FTC는 'False Hierarchy'라고 부른다." },
    { slug: "von-restorff-effect", diff: "폰 레스토프 효과는 하나만 다른 것이 눈과 기억에 남는 현상이다. FTC의 Misdirection은 그렇게 한쪽에 주의를 모아 다른 쪽(수수료·조건)에서 눈을 돌린다 — 원리를 악용한 형태라는 것은 이 사전의 설명." },
  ],
  prompts: {
    ko: "쿠키 동의 창의 버튼을 정직하게 정리해 줘. '모두 허용'과 '필수만 허용'을 같은 크기·같은 모양의 버튼으로 나란히 두고, 둘 다 4.5:1 이상 대비로. 거절 쪽을 작은 회색 링크로 낮추지 말고, 무엇을 고르면 무엇이 켜지는지 버튼 아래 한 줄로 적어 줘.",
    en: "Make the cookie consent buttons honest: put 'Allow all' and 'Only necessary' side by side as buttons of the same size and style, both with at least 4.5:1 contrast. Don't demote the decline option to a small grey link, and add one line under the buttons saying what each choice turns on.",
    wrong: [
      { text: "'구독 해지'는 작은 회색 링크로 아래에 숨겨 줘", why: "FTC 부록 A가 False Hierarchy의 예로 드는 바로 그 모양이다." },
      { text: "주 버튼 하나만 강조해 줘", slug: "visual-hierarchy", why: "다음 단계로 가는 주 버튼을 강조하는 것은 시각적 위계다. 사용자가 고를 수 있는 다른 선택을 숨기지 않으면 속임이 아니다." },
    ],
  },
  anatomy: {
    markup: ["사용자가 고를 수 있는 선택지는 같은 종류의 요소(<button> 둘, 또는 같은 묶음의 라디오)로 만든다. 조건·수수료·환불 불가 같은 중요한 정보는 본문 크기와 대비로, 누르는 버튼 가까이 둔다 — 이 사전의 설명."],
    aria: ["거절 쪽을 role 없는 글자로 만들지 않는다. 두 선택 모두 결과를 그대로 말하는 이름('필수만 허용')을 준다 — 이 사전의 설명."],
    keyboard: ["두 선택 모두 Tab 순서 안에 있어야 한다. 화면에서 낮춘 쪽이 Tab에서도 빠지면 키보드 사용자는 고를 수 없다 — 이 사전의 설명."],
  },
  sources: [
    { title: "Deceptive Patterns (deceptive.design) — Visual interference", url: "https://www.deceptive.design/types/visual-interference" },
    { title: "FTC Staff Report (2022) — Bringing Dark Patterns to Light (Misdirection, False Hierarchy, Appendix A)", url: "https://www.ftc.gov/system/files/ftc_gov/pdf/P214800%20Dark%20Patterns%20Report%209.14.2022%20-%20FINAL.pdf" },
    { title: "FTC — Bringing Dark Patterns to Light (보고서 쪽, 2022년 9월)", url: "https://www.ftc.gov/reports/bringing-dark-patterns-light" },
    { title: "EDPB — Guidelines 03/2022 (Hidden in plain sight, 4.3.2)", url: "https://www.edpb.europa.eu/system/files/documents/2023-02/edpb_03-2022_guidelines_on_deceptive_design_patterns_in_social_media_platform_interfaces_v2_en_0.pdf" },
    { title: "국가법령정보센터 — 전자상거래법 제21조의2 제1항 제3호", url: "https://www.law.go.kr/%EB%B2%95%EB%A0%B9/%EC%A0%84%EC%9E%90%EC%83%81%EA%B1%B0%EB%9E%98%EB%93%B1%EC%97%90%EC%84%9C%EC%9D%98%EC%86%8C%EB%B9%84%EC%9E%90%EB%B3%B4%ED%98%B8%EC%97%90%EA%B4%80%ED%95%9C%EB%B2%95%EB%A5%A0/%EC%A0%9C21%EC%A1%B0%EC%9D%982" },
  ],
};

export default term;
