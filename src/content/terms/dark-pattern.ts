import type { Term } from "../schema";

const term: Term = {
  slug: "dark-pattern",
  nameKo: "다크 패턴",
  nameEn: "Deceptive pattern (dark pattern)",
  category: "ux-principles",
  subcategory: "deceptive-pattern",
  aliases: ["다크 패턴", "속임수 설계", "기만적 디자인 패턴", "dark pattern", "dark patterns", "deceptive pattern", "deceptive design pattern"],
  tagline: "회사에 이롭게, 사용자를 속이거나 몰아가는 설계",
  summary:
    "사용자를 속이거나, 엉뚱한 데로 이끌거나, 망신 주거나, 막아서 회사에 이로운(사용자에게는 이롭지 않은) 행동을 하게 만드는 설계(NN/g). FTC 직원 보고서(2022)는 '사람들이 그러지 않았을 선택을 하도록 속이거나 조종하는 설계 관행'이라고 정의한다. 해리 브리그널(Harry Brignull)이 2010년 'dark patterns'라는 말을 만들었고(NN/g), 그가 만든 사이트(옛 darkpatterns.org)는 지금 deceptive.design에서 'deceptive pattern'이라고 부른다. 이 분류는 따라 할 기법이 아니라 알아보고 피해야 할 설계를 모은 것이다.",
  table: {
    head: ["이 사전 항목", "deceptive.design", "FTC 부록 A (유형)", "EDPB 지침 03/2022", "전자상거래법 제21조의2 ①"],
    rows: [
      ["해지 방해", "Hard to cancel (aka Roach Motel)", "Roadblocks to Cancellation (Obstruction)", "—", "4호"],
      ["시각적 방해", "Visual interference (참고 이름: Misdirection, False hierarchy)", "Misdirection · False Hierarchy or Pressured Upselling (Interface Interference)", "Hidden in plain sight", "3호"],
      ["반복 간섭", "Nagging", "Nagging (Coerced Action)", "Continuous prompting — 각주: 'Nagging'과 밀접", "5호"],
      ["사전 선택", "Preselection", "Preselection (Asymmetric Choice)", "Deceptive snugness", "2호"],
      ["숨은 비용", "Hidden costs (참고 이름: Drip pricing)", "Hidden Costs · Drip Pricing (Sneaking or Information Hiding)", "—", "1호"],
      ["숨은 구독", "Hidden subscription (참고 이름: Forced continuity)", "Hidden Subscription or Forced Continuity (Sneaking or Information Hiding)", "—", "—"],
      ["몰래 장바구니 담기", "Sneaking (참고 이름: Sneak into basket)", "Sneak-into-Basket (Sneaking or Information Hiding)", "—", "—"],
      ["거절 망신 주기", "Confirmshaming (참고 이름: Toying with emotion)", "Confirm Shaming (Asymmetric Choice)", "Emotional Steering — 각주: 'Toying with Emotions'와 밀접", "—"],
    ],
  },
  usage: [
    "표는 이름의 대응이다: 같은 줄에 놓은 것은 출처마다 이름이 다른 비슷한 유형이고, 법 칸은 그 행위를 정한 호를 가리킬 뿐이다. 조문과 화면이 맞는지, 위법인지는 이 사전이 판단하지 않는다 — 법률 자문이 아니다(deceptive.design도 같은 면책을 적는다).",
    "흔한 이유(NN/g): 전환율을 올리는 데 효과가 커서 웹에 널리 퍼졌다. A/B 시험으로 전환만 좇는 문화와, 남의 디자인을 따라 하며 속이는 패턴까지 '표준'처럼 퍼진 것을 원인으로 든다. 2019년 프린스턴·시카고대 연구는 인기 쇼핑 사이트 약 1만 1천 곳 중 10% 넘는 곳에서, 같은 해 취리히대 연구는 구글 플레이 무료 인기 앱 240개 중 95%에서 다크 패턴을 찾았다(NN/g 인용).",
    "피해(NN/g): 돈을 잃고, 개인정보와 법적 통제권을 잃는다. 시간에 쫓기거나 문해력·디지털 문해력이 낮은 취약한 사용자에게 더 잘 먹힌다. 가벼운 다크 패턴은 사용자 시험에서도 잘 드러나지 않는다(Luguri & Strahilevitz, NN/g 인용).",
    "설득과의 경계(NN/g): 사회적 증거·희소성도 내용이 진짜면 설득이다 — 남은 객실 수와 후기가 진짜라면 설득, 꾸몄거나 나쁜 후기를 찾기 어렵게 숨기면 속임이다.",
    "점검 질문(NN/g에서 고름): 사용자가 의도보다 돈·데이터를 더 쓰게 되나? 선택지를 잘못 이해하기 쉽게 보여 주나? 원하는 선택을 쓸데없는 단계 없이 바로 할 수 있나? 거절할 때 부끄럽거나 불안하거나 죄책감을 느낄 수 있나?",
    "한국 법(현행 본문, 2026-07-21 시행): 전자상거래법 제21조의2 제1항은 온라인 인터페이스(웹사이트·모바일 앱 등 소비자와 사업자 사이의 매개 소프트웨어)를 운영하는 전자상거래 사업자·통신판매업자가 해서는 안 되는 행위로 1호(첫 화면에 총금액 중 일부만 표시)·2호(다른 거래의 청약 의사를 미리 표시)·3호(선택 항목 사이 시각적으로 현저한 차이)·4호(취소·탈퇴·해지 방해)·5호(이미 한 선택을 바꾸라고 팝업 등으로 반복 요구)를 정한다. 각 호의 단서·목은 해당 항목에 원문대로 적었다.",
  ],
  confusables: [
    { slug: "hard-to-cancel", diff: "해지 방해는 다크 패턴의 한 유형 — 가입은 쉽고 해지는 어렵게 만드는 것이다." },
    { slug: "visual-interference", diff: "시각적 방해는 다크 패턴의 한 유형 — 크기·색·위치로 정보를 가리거나 한쪽 선택으로 눈을 끄는 것이다." },
    { slug: "nagging", diff: "반복 간섭은 다크 패턴의 한 유형 — 거절해도 같은 요청으로 계속 끼어드는 것이다." },
    { slug: "preselection", diff: "사전 선택은 다크 패턴의 한 유형 — 회사에 이로운 보기를 미리 골라 두는 것이다." },
    { slug: "hidden-costs", diff: "숨은 비용은 다크 패턴의 한 유형 — 싼 값으로 끌어들이고 결제 직전에 수수료를 붙이는 것이다." },
    { slug: "hidden-subscription", diff: "숨은 구독은 다크 패턴의 한 유형 — 분명히 알리지 않고 정기 결제에 들게 하는 것이다." },
    { slug: "sneak-into-basket", diff: "몰래 장바구니 담기는 다크 패턴의 한 유형 — 고르지 않은 상품을 장바구니에 넣어 두는 것이다." },
    { slug: "confirmshaming", diff: "거절 망신 주기는 다크 패턴의 한 유형 — 거절 문구로 죄책감·수치심을 건드리는 것이다." },
    { slug: "scarcity-effect", diff: "희소성 효과는 드문 것을 더 값지게 보는 판단 경향이다. NN/g는 남은 객실 수가 진짜면 설득, 꾸몄다면 속임이라고 가른다 — 경향 자체가 다크 패턴은 아니다." },
    { slug: "social-proof", diff: "사회적 증거는 남들의 선택을 따라가는 경향이다. NN/g는 지인이 쓴다는 표시·후기가 진짜면 설득이고, 꾸미거나 나쁜 후기를 숨기면 속임이라고 가른다." },
  ],
  prompts: {
    ko: "이 결제·구독 흐름에서 다크 패턴을 찾아 줘. 화면마다 deceptive.design 유형 이름, 위치, 사용자가 잃는 것(돈·데이터·시간), 정직한 대안을 표로 정리하고, '의도보다 돈·데이터를 더 쓰게 되나, 거절할 때 부끄럽게 만드나, 원하는 선택을 바로 할 수 있나'를 하나씩 확인해 줘.",
    en: "Audit this checkout and subscription flow for deceptive patterns. For each screen list the deceptive.design pattern name, where it is, what the user loses (money, data, time) and an honest alternative, then check: could users spend more money or data than intended, could declining make them feel ashamed, can they act on their choice right away?",
    wrong: [
      { text: "전환율 오르게 다크 패턴 좀 넣어 줘", why: "NN/g는 다크 패턴이 효과가 커서 흔하지만 비윤리적이고 법적으로 문제라고 쓴다. 진짜 정보를 잘 보이게 하는 설득과, 숨기고·꾸미고·막는 속임은 다르다." },
      { text: "'남은 객실 2개' 표시 넣어 줘", slug: "scarcity-effect", why: "실제 남은 수라면 희소성 효과를 쓰는 설득이다(NN/g). 숫자를 꾸미면 그때 다크 패턴이 된다." },
    ],
  },
  anatomy: {
    markup: ["UI 구성 요소가 아니라 피해야 할 설계의 묶음이다. 화면에서는 숨긴 해지 버튼, 미리 체크된 칸, 결제 직전에 붙는 수수료, 망신 주는 거절 문구, 거절해도 다시 뜨는 요청 창 등으로 나타난다."],
    aria: ["선택지마다 같은 역할(button·checkbox)과, 누르면 무엇이 일어나는지 그대로 말하는 이름을 준다. 거절 쪽만 역할 없는 글자로 낮추지 않는다 — 이 사전의 설명."],
    keyboard: ["거절·해지·빼기 같은 사용자 쪽 선택도 수락 쪽과 똑같이 Tab으로 닿고 Enter·Space로 눌려야 한다 — 이 사전의 설명."],
  },
  sources: [
    { title: "Nielsen Norman Group — Deceptive Patterns in UX: How to Recognize and Avoid Them", url: "https://www.nngroup.com/articles/deceptive-patterns/" },
    { title: "Deceptive Patterns (deceptive.design) — Types of deceptive pattern", url: "https://www.deceptive.design/types" },
    { title: "FTC Staff Report (2022) — Bringing Dark Patterns to Light, Appendix A", url: "https://www.ftc.gov/system/files/ftc_gov/pdf/P214800%20Dark%20Patterns%20Report%209.14.2022%20-%20FINAL.pdf" },
    { title: "EDPB — Guidelines 03/2022 on deceptive design patterns in social media platform interfaces, v2.0", url: "https://www.edpb.europa.eu/system/files/documents/2023-02/edpb_03-2022_guidelines_on_deceptive_design_patterns_in_social_media_platform_interfaces_v2_en_0.pdf" },
    { title: "국가법령정보센터 — 전자상거래 등에서의 소비자보호에 관한 법률 제21조의2", url: "https://www.law.go.kr/%EB%B2%95%EB%A0%B9/%EC%A0%84%EC%9E%90%EC%83%81%EA%B1%B0%EB%9E%98%EB%93%B1%EC%97%90%EC%84%9C%EC%9D%98%EC%86%8C%EB%B9%84%EC%9E%90%EB%B3%B4%ED%98%B8%EC%97%90%EA%B4%80%ED%95%9C%EB%B2%95%EB%A5%A0/%EC%A0%9C21%EC%A1%B0%EC%9D%982" },
  ],
};

export default term;
