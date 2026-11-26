import type { Term } from "../schema";

const term: Term = {
  slug: "hard-to-cancel",
  nameKo: "해지 방해",
  nameEn: "Hard to cancel",
  category: "ux-principles",
  subcategory: "deceptive-pattern",
  aliases: ["해지 방해", "해지 어렵게 하기", "탈퇴 방해", "hard to cancel", "roach motel", "roadblocks to cancellation"],
  tagline: "가입은 몇 초, 해지는 숨기고 늘이고 돌려보낸다",
  summary:
    "가입·구독은 쉬운데 해지는 매우 어렵게 만든 다크 패턴. 해지 메뉴를 숨기거나, 고객 센터에 전화해야만 해지되게 하거나, 해지 과정을 지나치게 복잡하고 오래 걸리게 만들어 사용자가 포기하고 계속 돈을 내게 한다(deceptive.design — 'Roach Motel'이라고도 부른다). FTC 보고서 부록 A는 'Roadblocks to Cancellation' — 가입은 쉽게 하고 해지는 지루하고 시간이 드는 절차를 거치게 하는 것 — 이라고 부른다.",
  usage: [
    "FTC 부록 A의 예: 온라인으로 가입시키고 해지는 다른 수단으로만 받기. 전화로만 해지하게 하고는 번호를 숨기거나, 해지 전화 인력을 줄이거나, 받는 시간을 좁히거나, 해지하려는 사람에게 판매 권유·상향 판매를 듣게 하기.",
    "FTC 보고서 본문: 미국 ROSCA에 따라 정기 결제 판매자는 해지 수단을 가입·구매 방법만큼 쉽게 두어야 하고, 가입한 매체(웹사이트·앱)로 해지할 수 있어야 하며, 해지를 부당하게 늦추는 새 제안이나 비슷한 붙잡기 시도를 하지 말아야 한다(FTC 집행 정책 성명 인용).",
    "deceptive.design의 예: 뉴욕타임스 구독은 가입이 몇 초인데, 한 시험에서는 해지에 상담원과 약 8분 대화가 걸렸다. 참고 이름으로 Roach motel(Brignull, 2010)과 obstruction(Gray 외 2018, Mathur 외 2019)을 든다. NN/g도 '방해(obstruction)'의 예로 FTC가 아마존 프라임 해지 과정을 문제 삼아 소송을 낸 일을 든다.",
    "한국 법(현행 본문, 2026-07-21 시행): 전자상거래법 제21조의2 제1항 제4호는 '정당한 사유 없이' 가목(구매·가입·계약 절차보다 취소·탈퇴·해지 절차를 복잡하게 설계) 또는 나목(구매·가입·계약 방법과는 다른 방법으로만 취소·탈퇴·해지를 할 수 있게 제한)의 방법으로 소비자의 구매취소·회원탈퇴·계약해지 등을 방해하는 행위를 정한다. 어떤 화면이 이에 해당하는지는 이 사전이 판단하지 않는다(법률 자문 아님).",
  ],
  confusables: [
    { slug: "dark-pattern", diff: "다크 패턴은 속이는 설계 전체의 이름이고, 해지 방해는 그중 '나가는 길'을 막는 유형 하나다." },
    { slug: "confirm", diff: "컨펌은 되돌리기 어려운 동작 전에 한 번 묻는 창이다. 해지 방해는 확인을 겹겹이 늘리거나 붙잡는 제안을 끼워 해지를 늦추는 설계다 — FTC는 해지를 부당하게 늦추는 붙잡기 시도를 하지 말라고 쓴다." },
    { slug: "wizard", diff: "위저드는 긴 입력을 단계로 나눠 돕는 흐름이다. 해지를 가입보다 많은 단계로 늘어놓으면 FTC가 말한 '지루하고 시간이 드는 해지 절차'가 된다 — 이 사전의 설명." },
    { slug: "hidden-subscription", diff: "숨은 구독은 모르게 정기 결제에 '들어가게' 하는 것이고, 해지 방해는 알고 나가려 할 때 '못 나가게' 하는 것이다. deceptive.design은 숨은 구독이 대개 해지 방해와 짝을 이룬다고 쓴다." },
    { slug: "sludge", diff: "슬러지는 이로운 선택을 어렵게 만드는 마찰 전반을 가리키는 행동과학의 말이다. The Decision Lab은 지루한 해지 전화를 슬러지의 예로 든다." },
  ],
  prompts: {
    ko: "구독 해지 흐름을 정직하게 만들어 줘. 가입한 곳(웹·앱)과 같은 '구독 관리' 화면에 '구독 해지' 버튼을 바로 보이게 두고, 확인 창 한 번으로 끝내. 확인 창에는 남은 이용 기간과 다음 결제가 없다는 것을 적고, 해지를 늦추는 설문·혜택 제안 단계는 넣지 마.",
    en: "Make the subscription cancellation flow honest: put a visible 'Cancel subscription' button in the same 'Manage subscription' screen of the same channel (web or app) people signed up on, and finish with a single confirmation. State the remaining access period and that no further charges will be made; add no surveys or retention offers that delay cancelling.",
    wrong: [
      { text: "해지는 고객센터 전화로만 받게 해 줘", why: "FTC 부록 A가 해지 방해의 예로 드는 방식이다. 전자상거래법 제21조의2 제1항 제4호도 '정당한 사유 없이' 나목(가입과 다른 방법으로만 해지하게 제한)의 방법으로 해지를 방해하는 행위를 정한다 — 이 화면이 해당하는지는 이 사전이 판단하지 않는다(법률 자문 아님)." },
      { text: "해지 전에 '정말 해지할까요?'를 한 번 물어 줘", slug: "confirm", why: "되돌리기 어려우면 확인 한 번은 컨펌이다. 확인을 여러 번 겹치거나 혜택 제안을 끼우면 그때 해지 방해가 된다 — 이 사전의 설명." },
    ],
  },
  anatomy: {
    markup: ["해지는 가입과 같은 곳(계정·구독 관리)에 보이는 <button>으로 둔다. 해지는 확인 한 번으로 끝내고 결과(남은 이용 기간)를 바로 보여 준다 — 이 사전의 설명."],
    aria: ["해지 버튼의 이름은 '구독 해지'처럼 결과를 그대로 말한다. 다른 버튼과 같은 역할(button)로 만든다 — 이 사전의 설명."],
    keyboard: ["해지까지 모든 단계가 키보드만으로 끝나야 한다 — 마우스로만 닿는 숨은 메뉴에 두지 않는다."],
  },
  sources: [
    { title: "Deceptive Patterns (deceptive.design) — Hard to cancel", url: "https://www.deceptive.design/types/hard-to-cancel" },
    { title: "FTC Staff Report (2022) — Bringing Dark Patterns to Light (Roadblocks to Cancellation, Appendix A)", url: "https://www.ftc.gov/system/files/ftc_gov/pdf/P214800%20Dark%20Patterns%20Report%209.14.2022%20-%20FINAL.pdf" },
    { title: "FTC — Bringing Dark Patterns to Light (보고서 쪽, 2022년 9월)", url: "https://www.ftc.gov/reports/bringing-dark-patterns-light" },
    { title: "Nielsen Norman Group — Deceptive Patterns in UX (Obstruction)", url: "https://www.nngroup.com/articles/deceptive-patterns/" },
    { title: "국가법령정보센터 — 전자상거래법 제21조의2 제1항 제4호", url: "https://www.law.go.kr/%EB%B2%95%EB%A0%B9/%EC%A0%84%EC%9E%90%EC%83%81%EA%B1%B0%EB%9E%98%EB%93%B1%EC%97%90%EC%84%9C%EC%9D%98%EC%86%8C%EB%B9%84%EC%9E%90%EB%B3%B4%ED%98%B8%EC%97%90%EA%B4%80%ED%95%9C%EB%B2%95%EB%A5%A0/%EC%A0%9C21%EC%A1%B0%EC%9D%982" },
  ],
};

export default term;
