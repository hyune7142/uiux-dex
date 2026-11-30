import type { Term } from "../schema";

const term: Term = {
  slug: "comparison-prevention",
  nameKo: "비교 방해",
  nameEn: "Comparison prevention",
  category: "ux-principles",
  subcategory: "deceptive-pattern",
  aliases: ["비교 방해", "가격 비교 방해", "comparison prevention", "price comparison prevention"],
  tagline: "단위·묶음을 섞어 견주기 어렵게 만든다",
  summary:
    "기능과 가격을 복잡하게 섞거나 꼭 필요한 정보를 찾기 어렵게 해, 사용자가 상품을 견주기 힘들게 만드는 다크 패턴(deceptive.design). 견주기가 너무 어려우면 사람들은 포기하고 섣불리 고르기 쉽고, 그럴 때 사회적 증거·권위·디폴트 효과 같은 편향에 더 휩쓸려 회사에 이로운 쪽으로 가게 된다. FTC 부록 A는 'Price Comparison Prevention' — 묶어 팔거나, 서로 다른 단위를 쓰거나(개당 가격 대 온스당 가격), 총 횟수·총액을 밝히지 않고 회당 가격(주 10달러)만 적어 가격을 쉽게 견주지 못하게 하는 것으로 정의한다.",
  usage: [
    "deceptive.design의 예: T-Mobile 요금제 페이지는 요금제마다 기능을 조금씩 다르게 묶었고, 세 요금제 중 둘만 세금·수수료를 포함한 값을 적었다. 가장 싼 요금제는 페이지 아래 '최저가 요금제' 링크 뒤에 숨어 다른 모양의 창으로 열려, 값과 기능을 외운 채 돌아와 견줘야 했다.",
    "FTC 부록 A는 이 유형을 'Obstruction'(방해) 묶음에 넣는다. 같은 보고서 본문은 순차 공개 가격(Drip Pricing)도 소비자의 가격 비교를 방해한다고 쓴다.",
    "deceptive.design의 참고 이름: Price comparison prevention(Brignull, 2010), obstruction(Mathur 외, 2019).",
    "정직한 대안: 견줄 값은 같은 단위(1년 총액, 세금 포함)로 맞추고, 모든 요금제를 한 표에 같은 줄 순서로 둔다. 가장 싼 요금제도 같은 자리에 같은 모양으로 둔다 — 이 사전의 설명.",
  ],
  confusables: [
    { slug: "dark-pattern", diff: "다크 패턴은 속이는 설계 전체이고, 비교 방해는 그중 단위·묶음·숨김으로 견주기를 어렵게 하는 유형이다." },
    { slug: "pricing-table", diff: "가격표는 요금제를 나란히 놓고 고르게 하는 구역이다. 요금제마다 단위(주·월)나 세금 포함 여부를 달리하면 비교 방해가 된다 — FTC Price Comparison Prevention, deceptive.design T-Mobile 예." },
    { slug: "comparison-table", diff: "비교표는 상품을 칸, 속성을 줄로 놓고 견주게 하는 표다. 비교 방해는 그 반대로 같은 줄·같은 단위를 깨뜨려 견주지 못하게 한다 — 이 사전의 설명." },
    { slug: "hidden-costs", diff: "숨은 비용은 필수 수수료를 결제 직전에야 보여 주는 것이다. FTC는 이런 drip pricing(순차 공개 가격)이 가격 비교를 방해한다고 쓰지만, 비교 방해는 처음부터 단위·묶음을 섞어 견주기 어렵게 하는 별도 유형이다." },
  ],
  prompts: {
    ko: "요금제 페이지를 견주기 쉽게 고쳐 줘. 모든 요금제를 한 표에 나란히 두고, 값은 '1년 총액(부가세 포함)'과 '월 환산'을 같은 단위로 같은 줄에 적어. 기능은 줄마다 같은 순서로, 가장 싼 요금제도 표 안 같은 모양으로 넣어.",
    en: "Make the plans page easy to compare: put every plan side by side in one table, show 'yearly total (tax included)' and 'per month' in the same units on the same rows, list features in the same row order, and include the cheapest plan in the table with the same styling.",
    wrong: [
      { text: "A 요금제는 주 단위, B는 월 단위로 적어 줘", why: "FTC 부록 A가 Price Comparison Prevention의 예로 드는 '서로 다른 단위'다." },
      { text: "상품 세 개를 칸으로 놓고 스펙을 줄로 견주는 표 만들어 줘", slug: "comparison-table", why: "견주기를 돕는 비교표다. 같은 단위·같은 줄을 지키면 비교 방해와 반대다." },
    ],
  },
  anatomy: {
    markup: ["요금제 비교는 <table>에 요금제를 열, 값·기능을 행(<th scope=\"row\">)으로 두어 같은 줄끼리 견주게 한다 — 이 사전의 설명."],
    aria: ["값 칸은 단위까지 글로 적는다('1년 157,080원, 부가세 포함'). 단위를 작은 글자나 각주로만 두지 않는다 — 이 사전의 설명."],
    keyboard: ["표 안 '자세히' 링크마다 다른 창을 여는 대신 표에 바로 보여 준다. 창을 연다면 Esc로 닫고 하던 자리로 돌아온다 — 이 사전의 설명."],
  },
  sources: [
    { title: "Deceptive Patterns (deceptive.design) — Comparison prevention", url: "https://www.deceptive.design/types/comparison-prevention" },
    { title: "FTC Staff Report (2022) — Bringing Dark Patterns to Light (Price Comparison Prevention, Appendix A)", url: "https://www.ftc.gov/system/files/ftc_gov/pdf/P214800%20Dark%20Patterns%20Report%209.14.2022%20-%20FINAL.pdf" },
  ],
};

export default term;
