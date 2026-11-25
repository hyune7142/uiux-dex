import type { Term } from "../schema";

const term: Term = {
  slug: "undo",
  nameKo: "실행 취소",
  nameEn: "Undo / Redo",
  category: "layout-patterns",
  subcategory: "flow",
  aliases: ["되돌리기", "실행 취소하기", "다시 실행", "취소", "언두", "리두", "Ctrl+Z", "Cmd+Z", "undo", "redo", "undo and redo", "multi-level undo"],
  tagline: "방금 한 일을 되돌리고 필요하면 다시 실행하게 하는 흐름",
  summary:
    "사용자가 방금 한 일을 되돌리고(실행 취소), 되돌린 것을 다시 하게(다시 실행) 하는 흐름. ui-patterns.com은 실수로 한 입력을 되돌리고 싶은 문제에 대해 사용자가 자기 동작을 쉽게 되돌리게 하라고 하며, 잃을 데이터가 귀할수록 실행 취소가 더 중요하고, 작업을 잃을 수 있는 곳이면 되돌리기를 주며, '실행 취소를 뜻하면서 경고를 쓰지 말라(Never use a warning when you mean undo)'고 한다. 실수가 영원하지 않다는 믿음을 줘 안심하고 이것저것 해 보게 하며, 여러 단계 실행 취소는 작업 경로를 조금씩 만들고 살펴보게 한다고 한다. 애플 휴먼 인터페이스 가이드라인(Undo and redo)은 되돌릴 결과를 미리 알 수 있게 하고(예: 메뉴 이름 'Undo Typing'), 되돌린 결과가 화면 밖이면 그곳을 보여 주며, 실행 취소 횟수에 쓸데없는 제한을 두지 말라고 한다. macOS에서는 편집 메뉴 맨 위에 두고 Command–Z·Shift–Command–Z를 지원하라고 한다.",
  usage: [
    "지우기·옮기기·덮어쓰기처럼 작업을 잃을 수 있는 동작(ui-patterns.com). '정말 지울까요?' 경고 대신 먼저 실행하고 되돌리게 한다.",
    "무엇을 되돌리는지 이름을 붙인다('실행 취소: 장보기 삭제'). 되돌린 결과를 눈에 보이게 한다(애플 HIG).",
    "여러 번 되돌릴 수 있게 하고, 표준 단축키(Command–Z·Shift–Command–Z)를 지원한다(애플 HIG, macOS).",
  ],
  confusables: [
    { slug: "snackbar", diff: "스낵바는 화면 아래에 잠깐 뜨는 알림 띠로, '실행 취소' 버튼을 담는 그릇이 될 수 있다. 실행 취소는 그 버튼·단축키가 하는 일, 곧 방금 한 일을 되돌리는 흐름 자체다." },
    { slug: "confirm", diff: "컨펌은 실행하기 전에 '정말 할까요?'를 묻고 흐름을 막는다. 실행 취소는 먼저 실행하고 나중에 되돌리게 한다 — ui-patterns.com은 실행 취소를 뜻하면서 경고를 쓰지 말라고 한다." },
    { slug: "usability-heuristics", diff: "닐슨의 휴리스틱 3번 '사용자 통제와 자유'가 실행 취소의 근거다 — NN/g는 이 원칙의 팁으로 실행 취소·다시 실행 지원을 든다." },
    { slug: "slips-and-mistakes", diff: "실수와 착오는 오류가 왜 생기는지의 구분이고, 실행 취소는 이미 낸 오류를 싸게 되돌리는 안전망이다(NN/g)." },
  ],
  prompts: {
    ko: "메모 목록에 실행 취소·다시 실행을 넣어 줘. 메모마다 '지우기' 버튼, 지우면 바로 사라지고 위 도구 막대의 '실행 취소: ‘장보기’ 지우기' 버튼으로 되돌려. 여러 번 되돌릴 수 있게 하고, '다시 실행'도. Ctrl+Z(⌘Z)·Shift+Ctrl+Z(⇧⌘Z) 단축키, 되살린 메모는 잠깐 강조하고 그 메모로 초점.",
    en: "Add undo and redo to a notes list: each note has a 'Delete' button; deleting removes it at once and a toolbar button 'Undo: delete “Groceries”' restores it. Support multiple undos and a 'Redo' button, Ctrl+Z (⌘Z) and Shift+Ctrl+Z (⇧⌘Z), briefly highlight the restored note and move focus to it.",
    wrong: [
      { text: "지우기 전에 정말 지울지 물어봐 줘", slug: "confirm", why: "흐름을 막는 확인 창이 나온다. 바로 지우고 되돌릴 수 있게 하려면 '실행 취소'라고 말한다." },
      { text: "지우면 아래에 알림 띄워 줘", slug: "snackbar", why: "알림 띠만 나오고 되돌리는 동작이 빠질 수 있다. '실행 취소 버튼이 있는 스낵바'처럼 되돌리기를 함께 말한다." },
    ],
  },
  anatomy: {
    markup: [
      "도구 막대: '실행 취소: (무엇)' <button>·'다시 실행: (무엇)' <button>(할 것이 없으면 disabled) → 목록 <ul>(항목마다 '지우기' <button>).",
      "단축키를 쓴다면 버튼에 aria-keyshortcuts로 알린다.",
    ],
    aria: [
      "이 사전의 체험: 지우기·되돌리기·다시 실행 결과를 role=\"status\"로 읽는다.",
      "이 사전의 체험: 되살린 항목을 잠깐 강조하고 그 항목의 버튼으로 초점을 옮긴다(애플 HIG의 '결과를 보여 주라'를 따른 것).",
    ],
    keyboard: [
      "이 사전의 체험: 체험 영역 안에서 Ctrl+Z(⌘Z)로 실행 취소, Shift+Ctrl+Z(⇧⌘Z)로 다시 실행. 버튼은 Tab으로 가서 Enter·Space.",
    ],
  },
  sources: [
    { title: "ui-patterns.com — Undo", url: "https://ui-patterns.com/patterns/undo" },
    { title: "Apple Human Interface Guidelines — Undo and redo", url: "https://developer.apple.com/design/human-interface-guidelines/undo-and-redo" },
  ],
};

export default term;
