import type { Term } from "../schema";

const term: Term = {
  slug: "snackbar",
  nameKo: "스낵바",
  nameEn: "Snackbar",
  category: "components",
  subcategory: "feedback",
  aliases: ["스낵 바", "snackbar", "snack bar", "실행 취소 알림", "undo 알림", "하단 알림 바"],
  tagline: "버튼 하나(실행 취소 등)를 담은 하단 알림 띠",
  summary:
    "화면 아래쪽에 잠깐 나타나는 알림 띠. 짧은 문구와 함께 '실행 취소' 같은 동작 버튼을 하나 담을 수 있고, 하던 일을 막지 않는다.",
  usage: [
    "삭제 뒤 '실행 취소', 전송 실패 뒤 '다시 시도'처럼 바로 이어서 할 동작이 하나 있을 때.",
    "동작은 하나만 둔다. 둘 이상이면 다른 방식(창)을 쓴다.",
    "버튼이 있으면 사용자가 누를 시간이 충분해야 한다 — 마우스·초점이 있는 동안은 사라지지 않게.",
  ],
  confusables: [
    { slug: "toast", diff: "스낵바는 동작 버튼을 담을 수 있고, 토스트는 글만 보여 주고 저절로 사라진다." },
    { slug: "bottom-sheet", diff: "둘 다 아래에 나타나지만 스낵바는 흐름을 막지 않는 알림 띠, 바텀시트는 선택지를 담는 판이다." },
    { slug: "floating-action-button", diff: "플로팅 버튼은 화면 구석에 떠 있는 대표 동작 버튼이다. 스낵바가 뜨면 겹치지 않게 플로팅 버튼을 위로 비켜 준다." },
    { slug: "confirm", diff: "컨펌은 실행 전에 묻고 흐름을 막는다. 스낵바의 실행 취소는 먼저 실행하고 되돌릴 기회를 줘 흐름을 막지 않는다." },
    { slug: "swipe-actions", diff: "스와이프 액션은 줄을 밀어 지우는 동작 자체다. 스낵바는 지운 뒤 '실행 취소'를 주는 짧은 알림이다." },
    { slug: "undo", diff: "실행 취소는 방금 한 일을 되돌리는 흐름 자체다(버튼·단축키·메뉴). 스낵바는 그 '실행 취소' 버튼을 담아 잠깐 보여 주는 알림 띠다." },
  ],
  prompts: {
    ko: "메모를 삭제하면 화면 아래에 '메모를 삭제했어요' 스낵바를 띄우고 '실행 취소' 버튼을 하나 넣어 줘. 미리 둔 role=\"status\" 영역으로 읽어 주고, 마우스를 올리거나 초점이 있는 동안에는 사라지지 않게 해 줘.",
    en: "When a note is deleted, show a snackbar at the bottom saying 'Note deleted' with a single 'Undo' action. Announce it through a role=\"status\" region that already exists, and keep it visible while it is hovered or focused.",
    wrong: [
      { text: "삭제되면 토스트로 알려 줘", slug: "toast", why: "버튼 없는 알림이 나와 되돌릴 방법이 없다. 되돌리기가 필요하면 '실행 취소가 있는 스낵바'라고 말한다." },
      { text: "아래에서 올라오는 창에 실행 취소 넣어 줘", slug: "bottom-sheet", why: "뒤 화면을 막는 바텀시트가 나올 수 있다. 흐름을 막지 않는 띠면 스낵바라고 말한다." },
    ],
  },
  anatomy: {
    markup: [
      "알림 영역(role=\"status\")을 미리 두고 문구와 버튼을 그 안에 넣는다.",
      "동작은 진짜 <button> 하나.",
    ],
    aria: ["role=\"status\"로 읽힌다. 떠도 초점을 옮기지 않는다."],
    keyboard: [
      "동작 버튼은 Tab으로 닿아야 한다.",
      "초점이나 마우스가 있는 동안에는 사라지지 않아야 한다(WCAG 2.2.1 시간 조절).",
    ],
  },
  sources: [
    { title: "Material Design 3 — Snackbar", url: "https://m3.material.io/components/snackbar/overview" },
    { title: "WAI-ARIA 1.2 — status role", url: "https://www.w3.org/TR/wai-aria-1.2/#status" },
    { title: "WCAG 2.2 — Understanding 2.2.1 Timing Adjustable", url: "https://www.w3.org/WAI/WCAG22/Understanding/timing-adjustable.html" },
  ],
};

export default term;
