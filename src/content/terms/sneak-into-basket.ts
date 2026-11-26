import type { Term } from "../schema";

const term: Term = {
  slug: "sneak-into-basket",
  nameKo: "몰래 장바구니 담기",
  nameEn: "Sneak into basket",
  category: "ux-principles",
  subcategory: "deceptive-pattern",
  aliases: ["몰래 장바구니 담기", "장바구니 끼워 넣기", "몰래 담기", "sneak into basket", "sneak-into-basket", "sneaking into basket"],
  tagline: "고르지 않은 상품이 장바구니에 들어 있다",
  summary:
    "사용자가 고르지 않은 상품을 허락 없이 장바구니에 넣어, 의도보다 더 사게 만드는 다크 패턴. FTC 부록 A는 'Sneak-into-Basket' — 허락 없이 장바구니에 자동으로 상품을 넣거나, 미리 체크된 칸으로 원치 않는 상품을 사게 하는 것 — 으로 정의하고, IxDF는 '사람들이 의도보다 더 사게 속이는 다크 패턴'이라고 쓴다. deceptive.design은 더 넓은 유형 'Sneaking'(관련 정보를 숨기거나 늦게 보여 거래에 끌어들임) 아래에 참고 이름 'Sneak into basket'(Brignull, 2010)으로 둔다.",
  usage: [
    "deceptive.design의 예: 2015년 영국 스포츠 용품점 sportsdirect.com이 결제 과정에서 1파운드짜리 잡지 구독을 동의도 알림도 없이 장바구니에 넣었다. 알아챈 사람만 직접 빼야 했다.",
    "IxDF: 브리그널은 이를 슈퍼마켓 직원이 몰래 카트에 물건을 넣고 계산대에서야 — 그나마 알아채면 — 보게 되는 것에 빗댄다. 좋은 목적(탄소 상쇄 기부 등)이라도 몰래 넣으면 다크 패턴으로 본다. IxDF는 이 패턴이 요즘은 관심 있을 만한 상품을 '추천'하는 방식으로 바뀌는 일이 많다고 쓴다.",
    "NN/g는 '몰래 넣기·사전 선택(Sneaking or preselection)'을 함께 묶어, 구매 과정에서 상품을 자동으로 더하거나 필요 없는 보기를 미리 골라 두면 사용자가 찾아서 빼거나 체크를 풀어야 한다고 쓴다.",
    "정직한 대안: 장바구니에는 사용자가 담은 것만 두고, 함께 살 만한 상품은 '담기' 버튼이 있는 추천 칸에 따로 보여 준다 — 이 사전의 설명.",
  ],
  confusables: [
    { slug: "dark-pattern", diff: "다크 패턴은 속이는 설계 전체이고, 몰래 장바구니 담기는 그중 고르지 않은 상품을 넣는 유형이다." },
    { slug: "shopping-cart", diff: "장바구니 화면은 담은 상품을 모아 수량·합계를 고치는 화면이다. 몰래 장바구니 담기는 거기에 사용자가 담지 않은 상품을 섞어 두는 것이다." },
    { slug: "preselection", diff: "사전 선택은 보기를 미리 골라 두는 것이고, 몰래 장바구니 담기는 상품을 이미 장바구니에 넣어 두는 것이다. FTC는 미리 체크된 칸으로 원치 않는 상품을 사게 하는 것도 Sneak-into-Basket의 한 형태로 든다." },
    { slug: "hidden-costs", diff: "숨은 비용은 피할 수 없는 수수료·요금을 늦게 보여 주는 것이고, 몰래 장바구니 담기는 뺄 수 있지만 고르지 않은 '상품'을 넣는 것이다. deceptive.design은 둘 다 'Sneaking'의 참고 이름으로 든다." },
  ],
  prompts: {
    ko: "장바구니 화면을 정직하게 바꿔 줘. 장바구니에는 사용자가 직접 담은 상품만 두고, 함께 사면 좋은 상품은 목록 아래 '함께 보면 좋은 상품' 칸에 '담기' 버튼과 값을 달아 따로 보여 줘. 무엇을 담았는지 합계 옆에 개수로 알려 줘.",
    en: "Make the cart honest: the cart holds only what the user added. Show suggested add-ons separately below the list in a 'You might also like' area, each with its price and an 'Add' button. Show the item count next to the total.",
    wrong: [
      { text: "장바구니에 양말 세트를 자동으로 넣어 두자. 원하면 빼겠지", why: "FTC 부록 A의 Sneak-into-Basket 정의 그대로 — 허락 없이 장바구니에 자동으로 넣는 것이다." },
      { text: "결제 화면에 보험 칸을 체크된 채로 둬 줘", slug: "preselection", why: "보기를 미리 골라 두는 사전 선택이다. FTC는 이것도 원치 않는 상품을 사게 하면 Sneak-into-Basket의 한 형태로 든다." },
    ],
  },
  anatomy: {
    markup: ["장바구니 목록(<ul>)은 사용자가 담은 상품만. 추천은 제목이 있는 별도 구역(<section>)에 두고 상품마다 '담기' <button>을 단다 — 이 사전의 설명."],
    aria: ["상품을 담거나 빼면 role=\"status\"로 '양말 세트를 담았어요 · 합계 ○원'처럼 알린다 — 이 사전의 설명."],
    keyboard: ["추천 상품의 '담기'와 장바구니 항목의 '빼기' 모두 Tab으로 닿고 Enter·Space로 눌린다."],
  },
  sources: [
    { title: "FTC Staff Report (2022) — Bringing Dark Patterns to Light (Sneak-into-Basket, Appendix A)", url: "https://www.ftc.gov/system/files/ftc_gov/pdf/P214800%20Dark%20Patterns%20Report%209.14.2022%20-%20FINAL.pdf" },
    { title: "FTC — Bringing Dark Patterns to Light (보고서 쪽, 2022년 9월)", url: "https://www.ftc.gov/reports/bringing-dark-patterns-light" },
    { title: "Interaction Design Foundation — Sneaking Into Basket", url: "https://ixdf.org/literature/topics/sneaking-into-basket" },
    { title: "Deceptive Patterns (deceptive.design) — Sneaking", url: "https://www.deceptive.design/types/sneaking" },
    { title: "Nielsen Norman Group — Deceptive Patterns in UX (Sneaking or preselection)", url: "https://www.nngroup.com/articles/deceptive-patterns/" },
  ],
};

export default term;
