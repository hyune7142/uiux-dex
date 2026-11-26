import type { Term } from "../schema";

const term: Term = {
  slug: "preselection",
  nameKo: "사전 선택",
  nameEn: "Preselection",
  category: "ux-principles",
  subcategory: "deceptive-pattern",
  aliases: ["사전 선택", "미리 골라 두기", "미리 체크해 두기", "preselection", "pre-selection", "bad defaults", "deceptive snugness"],
  tagline: "회사에 이로운 보기를 미리 체크해 둔다",
  summary:
    "결정에 영향을 주려고 이미 골라 둔 기본 보기를 내미는 다크 패턴(deceptive.design). 사람들이 골라 둔 보기를 그대로 두는 디폴트 효과를 이용한다 — 미리 체크된 칸이 흔하고, 장바구니에 상품을 넣어 두거나 여러 단계에서 보기를 미리 골라 두기도 한다. FTC 부록 A는 '회사에 좋고 사용자에게는 좋지 않은 기본값을 미리 고르는 것', EDPB는 'Deceptive snugness'(개인정보를 가장 많이 쓰는 기능·설정을 기본으로 켜 둠)라고 부른다.",
  usage: [
    "FTC 부록 A의 예: 여행자 보험·연장 보증 같은 부가 상품이 고객이 알아채고 빼지 않으면 자동으로 붙는다. 추적 쿠키 허용 칸이 미리 체크돼 있다. 싸거나 무료인 보기 대신 가장 비싼 보기를 먼저 보여 준다.",
    "deceptive.design: 알아채고, 읽고, 뜻을 파악해야 하는 짐이 사용자에게 넘어가서 강력하다 — 못 보면 그대로 지나간다. 예로 한 선거 캠프 기부 화면의 미리 체크된 '매달 반복 기부' 칸을 든다(뉴욕타임스 보도). 참고 이름: Bad defaults(Bösch 외, 2016), interface interference(Gray 외, 2018).",
    "EDPB 'Deceptive snugness': 디폴트 효과 때문에 사용자는 바꿀 수 있어도 미리 고른 보기를 잘 바꾸지 않는다. 같은 지침은 개인정보 설정에서 하나를 강조한다면 가장 적게 수집하는 쪽이어야 한다고 쓴다. NN/g는 '몰래 넣기·사전 선택(Sneaking or preselection)'을 함께 묶어, 필요 없는 보기를 미리 골라 두면 사용자가 찾아서 체크를 풀어야 한다고 쓴다.",
    "모든 기본값이 나쁜 것은 아니다 — FTC의 정의대로 회사에만 좋은 쪽을 미리 고를 때가 문제다. 사용자에게 이로운 쪽(보호 설정 켜기 등)을 기본으로 두는 것은 디폴트 효과 항목을 보라.",
    "한국 법(현행 본문, 2026-07-21 시행): 전자상거래법 제21조의2 제1항 제2호는 구매·이용, 회원가입, 계약체결 등이 진행되는 중에 다른 재화등의 구매·이용·가입·계약에 관한 청약 의사를 묻는 선택 항목을 줄 때, 소비자가 직접 고르기 전에 미리 청약 의사가 있다는 표시를 해 두는 방법으로 다른 거래의 청약을 유인하는 행위를 정한다. 해당 여부 판단은 하지 않는다(법률 자문 아님).",
  ],
  confusables: [
    { slug: "dark-pattern", diff: "다크 패턴은 속이는 설계 전체이고, 사전 선택은 그중 기본값으로 몰아가는 유형이다." },
    { slug: "default-effect", diff: "디폴트 효과는 사람들이 기본값을 대부분 그대로 두는 경향이고, 사전 선택은 그 경향을 회사에 이롭게 쓰는 다크 패턴이다 — deceptive.design과 EDPB 모두 디폴트 효과를 이용한다고 쓴다." },
    { slug: "checkbox", diff: "체크박스는 켜고 끄는 입력 부품이다. 광고 수신·추적 쿠키·부가 상품 칸을 미리 체크해 두면 사전 선택이 된다(FTC 예)." },
    { slug: "sneak-into-basket", diff: "몰래 장바구니 담기는 고르지 않은 상품을 이미 장바구니에 넣어 두는 것이고, 사전 선택은 보기를 미리 골라 두는 것이다. FTC는 미리 체크된 칸으로 원치 않는 상품을 사게 하는 것도 Sneak-into-Basket의 한 형태로 들고, NN/g는 둘을 'Sneaking or preselection'으로 함께 묶는다." },
  ],
  prompts: {
    ko: "결제 화면의 선택 항목을 정직하게 바꿔 줘. 여행자 보험·연장 보증·광고 수신 동의 칸은 모두 체크하지 않은 채 시작하고, 각 칸 옆에 값과 내용을 적어 줘. 고른 것만 합계에 더하고, 합계 옆에 무엇이 더해졌는지 보여 줘.",
    en: "Make the checkout options honest: start the travel insurance, extended warranty and marketing consent checkboxes unchecked, with the price and what each includes next to it. Add only what the user ticks to the total and show what was added next to the total.",
    wrong: [
      { text: "보험 칸은 체크된 채로 두자. 원하면 빼겠지", why: "FTC 부록 A가 사전 선택의 예로 드는 그대로다 — 알아채고 빼지 않으면 자동으로 붙는다." },
      { text: "2단계 인증을 켜진 채로 시작해 줘", slug: "default-effect", why: "사용자를 보호하는 쪽을 기본으로 두는 것은 디폴트 효과를 이롭게 쓰는 것이다. 회사에만 좋은 기본값이 사전 선택이다." },
    ],
  },
  anatomy: {
    markup: ["부가 상품·마케팅 동의는 <input type=\"checkbox\">를 checked 없이 둔다. 한 칸에는 한 가지만 묶는다 — 이 사전의 설명."],
    aria: ["칸의 이름에 값과 결과를 담는다('여행자 보험 추가, 5,000원'). 처음 체크 상태는 칸마다 사용자에게 이로운 쪽으로 하나하나 정한다 — 이 사전의 설명."],
    keyboard: ["모든 칸에 Tab이 닿고 Space로 바뀐다 — 바꾸기 어렵게 만든 기본값은 속임수다."],
  },
  sources: [
    { title: "Deceptive Patterns (deceptive.design) — Preselection", url: "https://www.deceptive.design/types/preselection" },
    { title: "FTC Staff Report (2022) — Bringing Dark Patterns to Light (Preselection, Appendix A)", url: "https://www.ftc.gov/system/files/ftc_gov/pdf/P214800%20Dark%20Patterns%20Report%209.14.2022%20-%20FINAL.pdf" },
    { title: "FTC — Bringing Dark Patterns to Light (보고서 쪽, 2022년 9월)", url: "https://www.ftc.gov/reports/bringing-dark-patterns-light" },
    { title: "EDPB — Guidelines 03/2022 (Deceptive snugness, 4.2.1)", url: "https://www.edpb.europa.eu/system/files/documents/2023-02/edpb_03-2022_guidelines_on_deceptive_design_patterns_in_social_media_platform_interfaces_v2_en_0.pdf" },
    { title: "Nielsen Norman Group — Deceptive Patterns in UX (Sneaking or preselection)", url: "https://www.nngroup.com/articles/deceptive-patterns/" },
    { title: "국가법령정보센터 — 전자상거래법 제21조의2 제1항 제2호", url: "https://www.law.go.kr/%EB%B2%95%EB%A0%B9/%EC%A0%84%EC%9E%90%EC%83%81%EA%B1%B0%EB%9E%98%EB%93%B1%EC%97%90%EC%84%9C%EC%9D%98%EC%86%8C%EB%B9%84%EC%9E%90%EB%B3%B4%ED%98%B8%EC%97%90%EA%B4%80%ED%95%9C%EB%B2%95%EB%A5%A0/%EC%A0%9C21%EC%A1%B0%EC%9D%982" },
  ],
};

export default term;
