import type { Term } from "../schema";

const term: Term = {
  slug: "peak-end-rule",
  nameKo: "피크엔드 법칙",
  nameEn: "Peak–end rule",
  category: "ux-principles",
  subcategory: "memory-perception",
  aliases: ["피크엔드 법칙", "피크 엔드 법칙", "절정과 끝 법칙", "정점-종점 규칙", "peak-end rule", "peak end rule", "끝이 좋으면 다 좋다", "마지막 인상"],
  tagline: "경험은 가장 강렬한 순간과 끝으로 기억된다",
  summary:
    "지나간 경험을 평가할 때 모든 순간의 평균이 아니라 가장 강렬했던 순간(절정)과 마지막 순간(끝)으로 판단하고, 얼마나 길었는지는 거의 무시하는 현상. 카너먼과 동료들(Kahneman, Fredrickson, Schreiber & Redelmeier, 1993)이 찬물 실험으로 보였다.",
  usage: [
    "원전 실험: 14°C 찬물에 손을 60초 담그는 경험과, 같은 60초 뒤 물을 15°C로 조금 데우며 30초를 더 담그는 경험을 둘 다 겪게 하자 32명 중 22명(69%)이 더 길고 고통이 많은 두 번째를 다시 하겠다고 골랐다. 대장 내시경에서도 고통이 가장 컸던 순간과 끝의 고통이 나중 평가를 좌우했다(Redelmeier & Kahneman, 1996).",
    "화면에서는 경험의 끝(주문 완료, 업로드 완료, 해지 마지막 단계)과 가장 힘든 순간(오류, 긴 기다림)을 챙긴다 — 완료 화면에서 다음 할 일을 분명히 하고, 오류는 해결 방법과 함께 친절하게 보여 준다(Nielsen Norman Group).",
    "같은 기다림도 끝을 빨리 보이게 하면 덜 길게 느낀다 — 진행 막대가 끝에서 멈칫하지 않게 하고, 끝에서 빨라지게 한다. 단, 나쁜 경험을 좋은 끝으로 덮으려 하지 말고 절정의 고통부터 줄인다.",
  ],
  confusables: [
    { slug: "zeigarnik-effect", diff: "자이가르닉 효과는 '끝나지 않은' 일이 마음에 남는다는 것이고, 피크엔드 법칙은 '끝난' 경험을 절정과 끝으로 평가한다는 것이다." },
    { slug: "von-restorff-effect", diff: "폰 레스토프 효과는 목록 속에서 하나만 다른 '항목'이 기억에 남는 것이고, 피크엔드 법칙은 한 경험의 '순간들' 중 절정과 끝이 평가를 좌우하는 것이다." },
    { slug: "aesthetic-usability-effect", diff: "심미적 사용성 효과는 보기 좋으면 쓰기 쉽다고 느끼는 것이고, 피크엔드 법칙은 경험이 끝난 뒤 절정과 끝으로 전체를 평가하는 것이다. 둘 다 실제와 다른 '느낌'의 평가다." },
    { slug: "serial-position-effect", diff: "계열 위치 효과는 늘어놓은 항목 중 처음과 끝이 잘 기억된다는 것이고, 피크엔드 법칙은 한 경험을 가장 강렬한 순간과 마지막 순간으로 평가한다는 것이다. 하나는 목록의 기억, 하나는 경험의 평가다." },
    { slug: "negativity-bias", diff: "부정성 편향은 나쁜 일에 더 큰 무게를 두는 것이고, 피크엔드 법칙은 경험을 절정과 끝으로 기억하는 것이다. 나쁜 순간이 절정이 되면 둘이 겹친다 — 이 사전의 설명." },
  ],
  prompts: {
    ko: "주문 흐름에 피크엔드 법칙을 적용해 줘. 가장 힘든 순간인 결제 오류는 무엇이 틀렸는지와 고치는 방법을 칸 바로 아래 보여 주고, 마지막 주문 완료 화면은 주문 번호·도착 예정일·다음 할 일 하나를 크게 보여 줘. 끝 화면에 광고 팝업은 띄우지 마.",
    en: "Apply the peak–end rule to the checkout flow: for the worst moment, payment errors, show what went wrong and how to fix it right under the field; make the final confirmation screen show the order number, expected delivery date and one clear next step. No promotional pop-ups on the final screen.",
    wrong: [
      { text: "중간에 할 일 남았다고 계속 알려 줘", slug: "zeigarnik-effect", why: "끝나지 않은 일을 붙잡는 쪽(자이가르닉)이다. 피크엔드는 끝난 경험의 절정과 끝을 챙긴다." },
      { text: "완료 화면만 화려하게 해서 오류 기억 덮어 줘", why: "절정(오류)의 고통은 그대로 기억에 남는다. 오류부터 줄여야 한다." },
    ],
  },
  anatomy: {
    markup: [
      "UI 구성 요소가 아니라 판단 원리다. 화면에서는 완료 화면(확인 메시지·다음 행동), 오류 안내(칸 옆 설명), 기다림의 끝(진행 막대의 마지막 구간)으로 나타난다.",
      "완료 화면 제목은 <h1>으로 '주문이 끝났어요'처럼 결과를 먼저 말한다.",
    ],
    aria: [
      "완료·오류는 화면 낭독기에도 바로 알린다 — 오류는 aria-describedby로 칸과 잇고, 완료는 제목에 초점을 옮기거나 role=\"status\"로 알린다.",
      "축하 효과(색종이 등)는 움직임 줄이기 설정을 따르고, 끝 순간을 소리·깜빡임으로만 알리지 않는다.",
    ],
    keyboard: ["키 조작은 없다. 완료 화면에서 다음 할 일 버튼에 Tab이 먼저 닿게 하고, 오류가 나면 첫 오류 칸으로 초점을 옮긴다."],
  },
  sources: [
    { title: "Nielsen Norman Group — The Peak–End Rule: How Impressions Become Memories", url: "https://www.nngroup.com/articles/peak-end-rule/" },
    { title: "Kahneman, Fredrickson, Schreiber & Redelmeier (1993) — When More Pain Is Preferred to Less: Adding a Better End, Psychological Science 4", url: "https://ius.uzh.ch/dam/jcr:5ae9adc9-61ec-4174-b37c-4b752f36c23b/Kahnemann%20et%20al.%20-%20When%20More%20Pain%20is%20Preferred%20to%20Less%20(1993).pdf" },
    { title: "Redelmeier & Kahneman (1996) — Patients' memories of painful medical treatments, Pain 66", url: "https://doi.org/10.1016/0304-3959(96)02994-6" },
    { title: "Laws of UX — Peak-End Rule", url: "https://lawsofux.com/peak-end-rule/" },
  ],
};

export default term;
