import type { Term } from "../schema";

const term: Term = {
  slug: "toast",
  nameKo: "토스트",
  nameEn: "Toast",
  category: "components",
  subcategory: "feedback",
  aliases: ["토스트 메시지", "토스트 알림", "toast", "toast message", "잠깐 뜨는 알림", "알림 메시지", "flag", "notification"],
  tagline: "읽기만 하고 저절로 사라지는 짧은 알림",
  summary: "방금 한 일의 결과를 짧게 알리고 몇 초 뒤 저절로 사라지는 알림. 버튼이 없고 하던 일을 막지 않는다.",
  usage: [
    "'저장됐어요', '복사됐어요'처럼 결과를 확인시킬 때.",
    "놓쳐도 괜찮은 정보만 담는다. 저절로 사라지므로 꼭 읽어야 할 오류에는 맞지 않는다.",
    "이름의 뿌리는 안드로이드의 Toast. 웹 라이브러리는 버튼이 있는 알림까지 'toast'라고 부르기도 한다.",
  ],
  confusables: [
    { slug: "snackbar", diff: "토스트는 글만 있고 저절로 사라진다. 스낵바는 '실행 취소' 같은 버튼을 하나 담는다." },
    { slug: "alert", diff: "알럿은 '확인'을 눌러야 닫히고 하던 일을 막는다. 토스트는 막지 않고 저절로 사라진다." },
    { slug: "banner", diff: "토스트는 몇 초 뒤 저절로 사라지고, 배너는 문제가 풀리거나 닫을 때까지 남는다." },
    { slug: "copy-button", diff: "복사 버튼은 보통 따로 알림을 띄우지 않고 버튼 자신이 '복사됨'으로 잠깐 바뀐다. 토스트는 화면 구석에 떴다 사라지는 알림이다." },
    { slug: "inline-error", diff: "인라인 오류 메시지는 틀린 칸 바로 곁에 고칠 때까지 남는다. 토스트로 입력 오류를 알리면 어느 칸인지 모르고 금방 사라진다." },
    { slug: "notification-center", diff: "알림 센터는 지나간 알림을 모아 두는 목록이라 나중에 다시 본다. 토스트는 잠깐 떴다 사라진다." },
    { slug: "confirmation-screen", diff: "완료 화면은 접수 번호·다음 일·기록 저장을 담아 남아 있는 화면 한 장이다. 토스트는 잠깐 떴다 사라지는 짧은 결과 안내다." },
    { slug: "added-to-cart", diff: "장바구니 담기 확인은 담긴 상품 정보와 다음 길을 닫을 때까지 보여 준다 — 닐슨 노먼 그룹은 금방 사라지는 겹침 창을 피하라고 한다. 토스트는 한 줄을 띄웠다가 저절로 사라진다." },
    { slug: "change-blindness", diff: "변화 맹시는 주의 밖에서 생긴 변화를 못 알아채는 현상이고, 토스트는 귀퉁이에 잠깐 뜨는 알림 UI다. NN/g는 알림도 변화 맹시로 무시될 수 있다고 쓴다 — 놓치면 안 되는 내용은 토스트에만 맡기지 않는다(이 사전의 설명)." },
  ],
  prompts: {
    ko: "저장 버튼을 누르면 화면 아래 가운데에 '저장됐어요' 토스트를 3초 동안 띄웠다가 사라지게 해 줘. 버튼은 넣지 말고, 미리 둔 role=\"status\" 영역에 문구를 넣어 화면 낭독기가 읽게 해 줘.",
    en: "When Save is pressed, show a 'Saved' toast at the bottom center for 3 seconds, then hide it. No buttons. Put the text into a role=\"status\" region that already exists so screen readers announce it.",
    wrong: [
      { text: "저장되면 팝업으로 알려 줘", slug: "modal", why: "흐름을 막는 모달이 나오기 쉽다. 잠깐 뜨고 사라지는 알림이면 토스트라고 말한다." },
      { text: "토스트에 실행 취소 넣어 줘", slug: "snackbar", why: "버튼이 필요하면 스낵바다. 토스트처럼 3초에 사라지면 누르기 전에 없어진다." },
    ],
  },
  anatomy: {
    markup: [
      "알림이 들어갈 영역(role=\"status\")을 미리 화면에 두고 문구만 바꿔 넣는다. 영역을 문구와 함께 새로 만들면 화면 낭독기가 놓칠 수 있다.",
      "버튼을 넣지 않는다.",
    ],
    aria: [
      "role=\"status\"(차례를 기다려 읽음). 급한 오류만 role=\"alert\".",
      "초점을 옮기지 않는다 — 하던 일을 방해하지 않는 것이 핵심이다(WCAG 4.1.3).",
    ],
    keyboard: ["키 조작이 없다. 그래서 꼭 필요한 정보나 동작은 토스트에만 두지 않는다."],
  },
  sources: [
    { title: "Android Developers — Toasts overview", url: "https://developer.android.com/guide/topics/ui/notifiers/toasts" },
    { title: "WAI-ARIA 1.2 — status role", url: "https://www.w3.org/TR/wai-aria-1.2/#status" },
    { title: "WCAG 2.2 — Understanding 4.1.3 Status Messages", url: "https://www.w3.org/WAI/WCAG22/Understanding/status-messages.html" },
    { title: "WAI-ARIA APG — Alert Pattern", url: "https://www.w3.org/WAI/ARIA/apg/patterns/alert/" },
  ],
};

export default term;
