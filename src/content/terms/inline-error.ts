import type { Term } from "../schema";

const term: Term = {
  slug: "inline-error",
  nameKo: "인라인 오류 메시지",
  nameEn: "Inline error message (inline validation)",
  category: "components",
  subcategory: "feedback",
  aliases: ["인라인 오류", "입력 오류 메시지", "에러 메시지", "오류 문구", "빨간 오류 글", "유효성 검사 메시지", "실시간 검증", "인라인 검증", "inline error", "inline validation", "error message", "field error", "validation message", "오류 상태", "유효하지 않음", "invalid state", "error state", ":invalid", ":user-invalid"],
  tagline: "틀린 입력칸 바로 옆에 '무엇이 틀렸고 어떻게 고칠지' 쓰는 글",
  summary:
    "폼에서 잘못 넣은 칸 바로 곁(GOV.UK는 라벨·도움말 아래, 입력칸 위)에 붙어 무엇이 틀렸는지와 어떻게 고치는지를 알려 주는 글. 칸 테두리도 함께 바뀌고, 화면 낭독기에는 칸에 이어진 설명으로 읽힌다. WCAG 3.3.1은 오류가 난 칸을 알아볼 수 있게 글로 알리라고 요구하며, 색만으로 알리면 안 된다. '필수 항목입니다'처럼 뭉뚱그리지 말고 '이메일에 @를 넣어 주세요'처럼 고치는 방법을 말한다. 칸을 떠날 때(blur) 검사하고, 고치는 중에는 맞게 고쳐지면 바로 지운다 — 다 쓰기도 전에 빨간 글을 띄우지 않는다.",
  usage: [
    "가입·결제 폼에서 형식이 틀리거나 빠진 칸을 알려 줄 때. 넣은 값은 지우지 않는다.",
    "문구는 질문의 말을 그대로 써서 고칠 방법을: 빈 칸이면 '이름을 넣어 주세요', 형식이면 '휴대폰 번호는 숫자 10~11자리예요'.",
    "제출할 때 오류가 여러 개면 페이지 위에 오류 요약도 두고 같은 문구로 각 칸을 잇는다(GOV.UK).",
    "오류 상태(invalid): WAI-ARIA 1.2 — 사용자가 아직 입력하지 않았다는 이유만으로 필수 칸에 aria-invalid를 붙이지 않는다. MDN :user-invalid는 유효하지 않은 값에 사용자가 상호작용한 뒤에야 맞는다.",
  ],
  confusables: [
    { slug: "character-count", diff: "글자 수 세기는 치는 동안 늘 남은 양을 보여 준다. 인라인 오류는 틀린 뒤(넘친 채 보냈을 때 등) 칸 곁에 붙는 글이다." },
    { slug: "text-field", diff: "텍스트 필드는 값을 넣는 칸이다. 인라인 오류 메시지는 그 칸 곁에 붙어 틀린 이유를 말하는 글로, 칸과 aria-describedby로 이어진다." },
    { slug: "toast", diff: "토스트는 화면 구석에 잠깐 떴다 사라져 어느 칸이 틀렸는지 알 수 없다. 인라인 오류는 틀린 칸 바로 곁에 고칠 때까지 남는다." },
    { slug: "alert", diff: "알럿은 화면을 막고 확인을 눌러야 하는 창이다. 입력 실수 하나에 알럿을 띄우면 창을 닫고 칸을 다시 찾아야 한다. 인라인 오류는 막지 않고 칸 곁에서 알린다." },
    { slug: "callout", diff: "콜아웃은 오류가 나기 전에 미리 알려 두는 안내 상자다. 인라인 오류는 입력이 틀린 뒤 그 칸에 붙는 결과다." },
    { slug: "error-summary", diff: "오류 요약은 페이지 위쪽에 틀린 곳들을 모아 그 칸으로 가는 링크로 보인다. 인라인 오류는 틀린 칸 바로 곁에 붙는다. GOV.UK는 둘을 함께 보이라고 한다." },
    { slug: "error-page", diff: "오류 페이지는 페이지 자체가 없거나(404) 서비스가 멈췄을 때 보이는 화면 한 장이다. USWDS는 폼 검사 오류에는 404 템플릿 대신 칸 오류·알럿을 쓰라고 한다." },
    { slug: "change-blindness", diff: "변화 맹시는 주의 밖에서 생긴 변화를 못 알아채는 현상이다 — NN/g는 오류 메시지·알림도 그렇게 놓칠 수 있다고 쓴다. 이 사전의 설명: 인라인 오류 메시지는 사용자가 보고 있는 칸 곁에 떠 그 위험을 줄인다." },
    { slug: "slips-and-mistakes", diff: "실수와 착오는 오류의 원인 구분이고, 인라인 오류는 그 결과를 칸 옆에 알리는 UI다. NN/g는 다 쓴 뒤가 아니라 쓰는 동안 미리 경고하라고 한다." },
    { slug: "shake", diff: "흔들기는 틀린 칸에 눈을 끄는 움직임이고(클라우드스케이프: 오류 때 작은 흔들림), 인라인 오류 메시지는 무엇이 틀렸는지 알리는 글이다. 둘을 함께 쓴다." },
    { slug: "postels-law", diff: "포스텔의 법칙은 입력을 너그럽게 받으라는 원리라 오류로 돌려보낼 입력이 줄어든다. 그래도 받을 수 없는 입력은 인라인 오류 메시지로 무엇이 틀렸는지 알린다 — 이 사전의 설명." },
  ],
  prompts: {
    ko: "가입 폼의 이메일 칸에 인라인 오류 메시지를 붙여 줘. 칸을 떠날 때 검사해서 @가 없으면 라벨 아래·칸 위에 '이메일에 @를 넣어 주세요'(⚠ 아이콘 + 글), 칸에 aria-invalid=\"true\"와 aria-describedby로 오류 글 연결, 테두리는 두껍게. 고쳐지면 입력하는 즉시 오류를 지우고 넣은 값은 절대 지우지 마.",
    en: "Add an inline error message to the sign-up email field: validate on blur; if there's no @, show '⚠ Include an @ in the email address' below the label and above the input, set aria-invalid=\"true\" and link the message via aria-describedby, and thicken the border. Clear the error as soon as the value becomes valid while typing, and never clear the user's input.",
    wrong: [
      { text: "이메일 틀리면 알림 띄워 줘", slug: "toast", why: "화면 구석에 잠깐 뜨는 토스트가 나와 어느 칸이 틀렸는지 모르고 금방 사라진다. 칸 곁이면 '인라인 오류 메시지'." },
      { text: "잘못 입력하면 경고창 띄워 줘", slug: "alert", why: "확인을 눌러야 닫히는 알럿 창이 나와 흐름이 끊긴다." },
    ],
  },
  anatomy: {
    markup: [
      "<label> · (도움말) · 오류 글 <p id> · <input>. 오류 글 앞에 숨은 '오류:' 글(GOV.UK)이나 ⚠ 아이콘으로 색 말고도 알린다.",
      "제출 때 막았다면 첫 오류 칸(또는 위쪽 오류 요약)으로 초점을 옮긴다.",
    ],
    aria: [
      "칸에 aria-invalid=\"true\" + aria-describedby=\"오류 글 id\". 고쳐지면 둘 다 지운다.",
      "칸을 떠날 때 생긴 오류는 aria-describedby만으로 다시 칸에 오면 읽힌다. 매 글자마다 알리는 실시간 영역은 쓰지 않는다.",
    ],
    keyboard: ["키 조작은 없다. 제출 때 첫 오류 칸으로 초점이 가고, Tab으로 다른 칸을 오가며 고친다."],
  },
  sources: [
    { title: "GOV.UK Design System — Error message", url: "https://design-system.service.gov.uk/components/error-message/" },
    { title: "WCAG 2.2 — Understanding 3.3.1 Error Identification", url: "https://www.w3.org/WAI/WCAG22/Understanding/error-identification.html" },
    { title: "Nielsen Norman Group — 10 Design Guidelines for Reporting Errors in Forms", url: "https://www.nngroup.com/articles/errors-forms-design-guidelines/" },
    { title: "MDN — aria-invalid", url: "https://developer.mozilla.org/en-US/docs/Web/Accessibility/ARIA/Reference/Attributes/aria-invalid" },
    { title: "W3C — WAI-ARIA 1.2: aria-invalid", url: "https://www.w3.org/TR/wai-aria-1.2/#aria-invalid" },
    { title: "MDN — :user-invalid", url: "https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Selectors/:user-invalid" },
  ],
};

export default term;
