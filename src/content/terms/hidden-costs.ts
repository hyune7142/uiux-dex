import type { Term } from "../schema";

const term: Term = {
  slug: "hidden-costs",
  nameKo: "숨은 비용",
  nameEn: "Hidden costs",
  category: "ux-principles",
  subcategory: "deceptive-pattern",
  aliases: ["숨은 비용", "숨은 수수료", "순차 공개 가격", "드립 프라이싱", "hidden costs", "hidden fees", "drip pricing"],
  tagline: "싼 값으로 부르고 결제 직전에 수수료를 붙인다",
  summary:
    "낮은 광고 가격으로 끌어들이고, 시간과 품을 들여 결제 단계에 와서야 예상 못 한 수수료·요금을 알게 하는 다크 패턴(deceptive.design). 이미 들인 시간과 수고 때문에 사용자는 그대로 결제하기 쉽다. FTC 부록 A는 'Hidden Costs'(사람들이 모르는 수수료를 더함)와 'Drip Pricing'(처음에는 총가격의 일부만 광고하고 다른 필수 요금은 구매 과정 늦게 붙임)으로 나눠 부른다.",
  usage: [
    "FTC 부록 A의 예: 체크아웃 화면에 가서야 나타나는 '편의 수수료'(Drip Pricing), 대출금에서 알리지 않고 떼는 취급 수수료(Hidden Costs). FTC 본문은 순차 공개 가격이 가격 비교를 방해하고, 이미 상품을 고르는 데 시간을 들인 뒤에야 수수료를 보게 한다고 쓴다.",
    "수치(출처별로 나란히): 티켓 판매 사이트에서 수수료를 처음부터 보여 주지 않은 사용자는 돈을 약 21% 더 썼고 구매를 마칠 가능성이 14.1% 높았다(deceptive.design — Blake 외 2021 인용). FTC 본문은 Blake 외(2020)를 인용해 약 20% 더 쓰고 14% 더 구매를 마쳤다고 적는다.",
    "deceptive.design의 참고 이름: Hidden costs(Brignull, 2010), Drip pricing(FTC, 2022), hidden legalese stipulations(Bösch 외, 2016), Misleading reference pricing(OECD, 2019).",
    "정직한 대안: 상품 목록·상세의 첫 가격부터 꼭 내야 하는 배송비·수수료를 포함한 총액을 보여 주고, 결제 단계에서 처음 보는 필수 금액이 없게 한다 — 이 사전의 설명.",
    "한국 법(현행 본문, 2026-07-21 시행): 전자상거래법 제21조의2 제1항 제1호는 사이버몰에서 가격을 알리는 표시·광고의 첫 화면에, 소비자가 꼭 내야 하는 총금액(재화등의 가격 외에 제공에 필수적으로 따르는 비용까지 포함) 중 일부 금액만 표시·광고하는 방법으로 소비자를 유인하거나 거래하는 행위를 정한다. 단서: 총금액을 표시·광고할 수 없는 정당한 사유가 있고 그 사유를 총리령에 따라 소비자에게 알린 경우는 제외. 해당 여부 판단은 하지 않는다(법률 자문 아님).",
  ],
  confusables: [
    { slug: "dark-pattern", diff: "다크 패턴은 속이는 설계 전체이고, 숨은 비용은 그중 필수 금액을 늦게 보여 주는 유형이다." },
    { slug: "checkout-flow", diff: "체크아웃 흐름은 배송·결제·검토 단계 전체이고, 숨은 비용은 그 마지막 단계에서야 필수 수수료를 붙이는 것이다(FTC 예: 체크아웃 화면에서야 나타나는 '편의 수수료')." },
    { slug: "pricing-table", diff: "가격표는 요금제를 값 중심으로 비교하게 하는 구역이다. 거기에 필수 비용을 뺀 일부 금액만 적고 나중에 붙이면 숨은 비용이 된다 — FTC는 순차 공개 가격이 가격 비교를 방해한다고 쓴다." },
    { slug: "sneak-into-basket", diff: "몰래 장바구니 담기는 고르지 않은 '상품'을 넣는 것이고, 숨은 비용은 피할 수 없는 '수수료·요금'을 늦게 보여 주는 것이다. deceptive.design은 둘 다 'Sneaking'의 참고 이름으로 든다." },
    { slug: "comparison-prevention", diff: "비교 방해는 단위·묶음을 섞어 처음부터 견주기 어렵게 하는 다크 패턴이고, 숨은 비용은 필수 수수료를 늦게 보여 주는 것이다. FTC 본문은 drip pricing(순차 공개 가격)도 가격 비교를 방해한다고 쓴다." },
  ],
  prompts: {
    ko: "상품 목록과 상세 화면의 가격을 총액으로 바꿔 줘. 꼭 내야 하는 배송비·서비스 수수료를 포함한 금액을 크게 보여 주고, 그 아래에 '상품가 + 배송비 + 수수료' 내역을 적어 줘. 결제 단계에서 새로 나타나는 필수 금액이 없게 해.",
    en: "Show total prices on the product list and detail screens: display the amount including mandatory shipping and service fees prominently, with a 'price + shipping + fee' breakdown underneath. No mandatory charge should appear for the first time at checkout.",
    wrong: [
      { text: "목록엔 상품가만 크게, 수수료는 결제 단계에서 보여 줘", why: "FTC 부록 A가 Drip Pricing으로 정의하는 모양 — 처음엔 총가격의 일부만 보이고 필수 요금은 늦게 붙는다." },
      { text: "요금제 세 개를 나란히 비교하는 표 만들어 줘", slug: "pricing-table", why: "요금제를 고르게 하는 가격표다. 표에 적는 값이 꼭 내야 할 총액이면 숨은 비용이 아니다." },
    ],
  },
  anatomy: {
    markup: ["가격은 총액 하나를 크게, 내역은 바로 아래 <dl>(항목·금액)로 둔다. 결제 요약에도 같은 내역을 그대로 보여 준다 — 이 사전의 설명."],
    aria: ["총액과 내역을 같은 순서로 읽히게 둔다. 수수료를 tooltip(마우스를 올려야 보이는 글)에만 두지 않는다 — FTC는 마우스를 올려야 보이는 팝업 속 정보 숨기기를 'Hidden Information'의 예로 든다."],
    keyboard: ["키 조작은 없다. 내역을 펼치는 버튼을 둔다면 Enter·Space로 열린다."],
  },
  sources: [
    { title: "Deceptive Patterns (deceptive.design) — Hidden costs", url: "https://www.deceptive.design/types/hidden-costs" },
    { title: "FTC Staff Report (2022) — Bringing Dark Patterns to Light (Hidden Costs, Drip Pricing)", url: "https://www.ftc.gov/system/files/ftc_gov/pdf/P214800%20Dark%20Patterns%20Report%209.14.2022%20-%20FINAL.pdf" },
    { title: "FTC — Bringing Dark Patterns to Light (보고서 쪽, 2022년 9월)", url: "https://www.ftc.gov/reports/bringing-dark-patterns-light" },
    { title: "국가법령정보센터 — 전자상거래법 제21조의2 제1항 제1호", url: "https://www.law.go.kr/%EB%B2%95%EB%A0%B9/%EC%A0%84%EC%9E%90%EC%83%81%EA%B1%B0%EB%9E%98%EB%93%B1%EC%97%90%EC%84%9C%EC%9D%98%EC%86%8C%EB%B9%84%EC%9E%90%EB%B3%B4%ED%98%B8%EC%97%90%EA%B4%80%ED%95%9C%EB%B2%95%EB%A5%A0/%EC%A0%9C21%EC%A1%B0%EC%9D%982" },
  ],
};

export default term;
