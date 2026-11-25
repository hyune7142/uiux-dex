import type { Term } from "../schema";

const term: Term = {
  slug: "confirmation-screen",
  nameKo: "완료 화면",
  nameEn: "Confirmation page / Receipt",
  category: "layout-patterns",
  subcategory: "screen-type",
  aliases: ["완료 페이지", "신청 완료", "주문 완료", "주문 완료 화면", "접수 완료", "영수증 화면", "성공 화면", "confirmation page", "order confirmation", "receipt", "receipt page", "success page", "success state", "thank you page"],
  tagline: "일을 마친 뒤 끝났음과 접수 번호·다음 일을 알리는 화면",
  summary:
    "신청·주문을 보내 일이 끝난 뒤 보이는 화면. GOV.UK 디자인 시스템(Confirmation pages)은 절차 끝에 완료 화면을 두고, 접수 번호(있다면), 다음에 무슨 일이 언제 일어나는지, 서비스 연락처, 다음에 필요할 만한 정보·서비스 링크, 의견 남기기 링크, 기록을 저장하는 방법(예: PDF)을 꼭 넣으라고 한다. 베이마드 연구소는 주문이 끝나면 주문 완료 단계와 메일이 따르는데, 이 단계가 흔히 소홀히 다뤄지고 사용자가 구매를 확인하기 어려워하는 문제가 보이며, 주문과 관계없는 부가 동작(예: 나중에 계정 만들기)을 두기에 가장 좋은 곳인 경우가 많다고 한다. 미국 정부 디자인 시스템(USWDS)은 제출한 기록을 내려받거나 인쇄하게 해 제출이 끝났음을 확인하게 하라고 한다. ui-patterns.com의 성공 상태(Success state)는 의미 있는 첫 행동을 마쳤을 때 무엇을 이뤘는지 말하고 다음 할 일을 보여 주라고 한다.",
  usage: [
    "신청·주문·가입 같은 절차의 끝(GOV.UK: \"at the end of a transaction\").",
    "큰 제목(예: '신청이 끝났어요') + 접수 번호 + 다음에 일어날 일과 때 + 연락처 + 기록 저장(PDF·인쇄) + 의견 남기기 링크.",
    "주문 완료 화면은 나중에 계정 만들기 같은 부가 동작을 두기 좋은 곳(베이마드). 사소한 일까지 축하하면 사용자를 어린애 취급하는 느낌을 준다(ui-patterns.com 성공 상태: \"patronizing\").",
  ],
  confusables: [
    { slug: "review-screen", diff: "검토 화면은 보내기 전, 아직 고칠 수 있는 화면이다. 완료 화면은 보낸 뒤 끝났음을 알리는 화면이다 — 베이마드는 검토 화면이 완료 화면으로 착각되기 쉽다고 한다." },
    { slug: "toast", diff: "토스트는 잠깐 떴다 사라지는 짧은 결과 안내다. 완료 화면은 접수 번호·다음 일·기록 저장을 담아 남아 있는 화면 한 장이다." },
    { slug: "checkout-flow", diff: "체크아웃 흐름은 주문을 확정하기까지의 단계다. 완료 화면은 확정한 뒤, 흐름이 끝난 다음에 보인다." },
  ],
  prompts: {
    ko: "신청 완료 화면을 만들어 줘. 위에 큰 판(제목 '신청이 끝났어요', 접수 번호 굵게), 판 바로 아래 '번호 복사' 버튼, 그 아래 '다음에 일어날 일'(언제 무엇을 하는지), 연락처, '기록 저장(PDF)' 버튼, '이 서비스에 대한 의견 남기기' 링크. 판 안에는 글만 두고 버튼·링크는 모두 판 밖에 둬. 화면이 열리면 제목에 초점.",
    en: "Build an application-complete screen: a large panel at the top (heading 'Application complete', the reference number in bold), a 'Copy number' button just below the panel, then 'What happens next' (what happens and when), contact details, a 'Save a record (PDF)' button and a 'What did you think of this service?' link. Keep only text inside the panel and put every button and link outside it. Focus the heading when the screen opens.",
    wrong: [
      { text: "보내면 '완료!' 토스트 띄워 줘", slug: "toast", why: "몇 초 뒤 사라지는 안내만 남아 접수 번호·다음 일을 다시 볼 수 없다. 절차의 끝이면 '완료 화면'." },
      { text: "보내기 전에 확인 화면 보여 줘", slug: "review-screen", why: "보내기 전의 검토 화면이 나온다. 보낸 뒤 끝났음을 알리면 '완료 화면'." },
    ],
  },
  anatomy: {
    markup: [
      "<main> 첫머리에 제목 <h1> + 접수 번호를 담은 판, 그 아래 '다음에 일어날 일' <h2> + 글, 연락처, 기록 저장 버튼, 의견 링크.",
      "GOV.UK는 초록 완료 판 안에 링크·버튼 같은 조작 요소를 넣으면 접근할 수 없게 된다고(\"will not be accessible\") 한다(판이나 초점 모양을 고쳐야 한다는 안내와 함께). 이 사전의 권장: 조작 요소는 판 밖에 둔다.",
    ],
    aria: [
      "이 사전의 체험: 화면이 바뀌면 완료 제목으로 초점을 옮겨 낭독기가 끝났음을 먼저 읽게 한다.",
      "이 사전의 체험: 번호 복사 결과를 role=\"status\"로 읽는다.",
    ],
    keyboard: ["Tab이 번호 복사 → 기록 저장 → 의견 링크 순서로 지난다."],
  },
  sources: [
    { title: "GOV.UK Design System — Confirmation pages", url: "https://design-system.service.gov.uk/patterns/confirmation-pages/" },
    { title: "Baymard Institute — Receipt / Order Confirmation design examples", url: "https://baymard.com/checkout-usability/benchmark/step-type/receipt" },
    { title: "U.S. Web Design System — Keep a record (Complete a complex form)", url: "https://designsystem.digital.gov/patterns/complete-a-complex-form/keep-a-record/" },
    { title: "ui-patterns.com — Success state", url: "https://ui-patterns.com/patterns/SuccessState" },
  ],
};

export default term;
