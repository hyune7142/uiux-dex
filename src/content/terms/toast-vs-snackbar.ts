import type { Term } from "../schema";

const term: Term = {
  slug: "toast-vs-snackbar",
  nameKo: "토스트 vs 스낵바",
  nameEn: "Toast vs Snackbar",
  category: "components",
  subcategory: "feedback",
  aliases: ["토스트", "스낵바", "toast", "snackbar", "snack bar", "토스트 메시지", "잠깐 뜨는 알림", "실행 취소 알림"],
  summary:
    "둘 다 화면 가장자리에 잠깐 떴다 사라지며 하던 일을 막지 않는 짧은 알림이다. 토스트는 읽기만 하는 메시지, 스낵바는 '실행 취소' 같은 동작 버튼을 하나 담을 수 있다.",
  usage: [
    "토스트: '저장됐어요', '복사됐어요'처럼 방금 한 일의 결과 확인.",
    "스낵바: 삭제 뒤 '실행 취소', 연결 실패 뒤 '다시 시도'처럼 바로 이어서 할 동작이 하나 있을 때.",
    "이름의 뿌리: 토스트는 안드로이드의 Toast(동작 없음), 스낵바는 머티리얼 디자인의 Snackbar(동작 1개 가능). 웹 라이브러리는 둘을 묶어 'toast'라고 부르기도 한다.",
  ],
  confusions: [
    { term: "알럿·컨펌 창", diff: "알럿·컨펌은 답해야 닫히고 흐름을 막는다. 토스트·스낵바는 흐름을 막지 않고 스스로 사라진다." },
    { term: "배지", diff: "배지는 아이콘 옆에 계속 붙어 있는 상태 표시(새 글 3), 토스트는 잠깐 보였다 사라지는 알림이다." },
  ],
  prompts: {
    ko: "메모를 삭제하면 화면 아래에 '메모를 삭제했어요' 스낵바를 띄우고 '실행 취소' 버튼을 하나 넣어 줘. role=\"status\" 영역으로 읽어 주고, 마우스를 올리거나 초점이 있는 동안에는 사라지지 않게 해 줘.",
    en: "When a note is deleted, show a snackbar at the bottom saying 'Note deleted' with a single 'Undo' action. Announce it through a role=\"status\" region, and keep it visible while it is hovered or focused.",
    wrong: [
      { text: "삭제되면 팝업으로 알려 줘", why: "'팝업'은 흐름을 막는 가운데 창(모달)으로 만들어지기 쉽다. 잠깐 뜨는 알림이면 토스트나 스낵바라고 말한다." },
      { text: "토스트에 실행 취소 넣어 줘", why: "되긴 하지만 보통 3초쯤 뒤 사라지는 토스트가 나와 버튼을 누르기 전에 없어질 수 있다. 시간 조건까지 함께 말한다." },
    ],
  },
  anatomy: {
    markup: [
      "알림이 들어갈 영역(role=\"status\" 또는 aria-live=\"polite\")을 미리 화면에 두고, 메시지만 그 안에 넣는다. 영역을 메시지와 함께 새로 만들면 화면 낭독기가 놓칠 수 있다.",
      "스낵바의 동작은 진짜 <button>이다. 동작은 하나만 둔다.",
    ],
    aria: [
      "일반 알림은 role=\"status\"(차례를 기다려 읽음), 급한 오류만 role=\"alert\"(바로 끊고 읽음).",
      "알림이 떠도 초점을 옮기지 않는다 — 하던 일을 방해하지 않는 것이 핵심이다.",
    ],
    keyboard: [
      "토스트는 키보드 조작 없음.",
      "스낵바 버튼은 Tab으로 닿아야 하고, 초점이나 마우스가 있는 동안에는 사라지지 않아야 한다(WCAG 2.2.1 시간 조절).",
    ],
  },
  sources: [
    { title: "Material Design 3 — Snackbar", url: "https://m3.material.io/components/snackbar/overview" },
    { title: "Android Developers — Toasts overview", url: "https://developer.android.com/guide/topics/ui/notifiers/toasts" },
    { title: "WAI-ARIA 1.2 — status role", url: "https://www.w3.org/TR/wai-aria-1.2/#status" },
    { title: "WAI-ARIA APG — Alert Pattern", url: "https://www.w3.org/WAI/ARIA/apg/patterns/alert/" },
    { title: "WCAG 2.2 — Understanding 2.2.1 Timing Adjustable", url: "https://www.w3.org/WAI/WCAG22/Understanding/timing-adjustable.html" },
  ],
};

export default term;
