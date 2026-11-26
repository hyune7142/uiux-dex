import type { Term } from "../schema";

const term: Term = {
  slug: "toggle",
  nameKo: "토글",
  nameEn: "Toggle switch",
  category: "components",
  subcategory: "input",
  aliases: ["토글 스위치", "스위치", "온오프 스위치", "toggle", "switch", "toggle switch", "on off", "켜고 끄는 버튼"],
  tagline: "누르는 즉시 켜짐·꺼짐이 적용되는 스위치",
  summary: "한 가지 기능을 켜고 끄는 스위치. 누르는 순간 바로 적용되며 '저장' 버튼을 기다리지 않는다.",
  usage: [
    "와이파이·알림·다크 모드처럼 누르는 순간 반영되는 설정 하나.",
    "상태가 켜짐과 꺼짐 두 가지뿐일 때.",
    "바뀐 결과가 바로 보이거나 쉽게 되돌릴 수 있을 때. 확인이 필요한 일에는 맞지 않는다.",
  ],
  confusables: [
    { slug: "checkbox", diff: "토글은 누르는 즉시 적용되고, 체크박스는 고른 뒤 '저장'이나 '제출'을 눌러야 적용된다." },
    { slug: "segmented-control", diff: "세그먼트는 둘 이상의 보기 중 하나로 전환하고, 토글은 한 기능을 켜고 끈다." },
    { slug: "toggle-button-group", diff: "토글 버튼은 버튼 모양으로 눌린 채 남고 도구 막대에서 지금 작업에 바로 적용된다(aria-pressed). 토글(스위치)은 설정 하나를 켜고 끈다." },
    { slug: "settings-screen", diff: "설정 화면은 켜고 끄기·라디오·선택 상자를 묶음별로 모아 둔 화면 전체다. 토글은 그 안의 켜고 끄는 조작 하나로, 누르는 즉시 적용되는 설정에 쓴다." },
    { slug: "morph", diff: "모핑은 한 모양이 다른 모양으로 이어져 바뀌는 움직임이다. 토글은 켜기/끄기 부품이고, 손잡이가 미끄러지는 것은 모핑이 아니라 자리 이동이다." },
    { slug: "microinteraction", diff: "마이크로인터랙션은 누름 같은 계기에 돌아오는 작은 반응이다. 닐슨 노먼 그룹은 토글 스위치의 약 100ms 반응을 예로 든다 — 토글은 부품, 마이크로인터랙션은 그 반응이다." },
    { slug: "hidden-subscription", diff: "숨은 구독은 모르게 정기 결제에 들게 하는 다크 패턴이다. 자동 갱신을 토글로 보이게 두고 금액·날짜를 옆에 적으면 숨기지 않은 것이다 — 이 사전의 설명." },
  ],
  prompts: {
    ko: "알림 설정 화면에 '푸시 알림' 토글 스위치를 넣어 줘. 누르는 즉시 켜짐/꺼짐이 저장되고, role=\"switch\"와 aria-checked로 상태를 알려 줘. 라벨은 상태와 상관없이 '푸시 알림'으로 고정해 줘.",
    en: "Add a toggle switch labeled 'Push notifications' to the settings screen. It saves immediately when changed. Use role=\"switch\" with aria-checked, and keep the label fixed regardless of state.",
    wrong: [
      { text: "체크 버튼 만들어 줘", slug: "checkbox", why: "체크박스가 나와 '저장'을 눌러야 적용되는 것처럼 보인다. 누르는 즉시 반영이면 '토글 스위치'라고 말한다." },
      { text: "켜짐/꺼짐 글자가 바뀌는 버튼", why: "라벨이 상태에 따라 바뀌는 일반 버튼이 나와 지금 상태인지 누르면 될 상태인지 헷갈린다." },
    ],
  },
  anatomy: {
    markup: [
      "<button role=\"switch\" aria-checked> 또는 <input type=\"checkbox\" role=\"switch\">.",
      "라벨은 기능 이름('푸시 알림')으로 고정하고 상태에 따라 바꾸지 않는다. 상태는 스위치 모양과 aria-checked가 알린다.",
    ],
    aria: [
      "aria-checked는 true/false 두 값만 쓴다(중간 상태 없음).",
      "이름은 보이는 라벨과 연결한다(<label> 또는 aria-labelledby).",
    ],
    keyboard: ["Tab으로 이동, Space로 켜고 끄기.", "Enter로도 바꿀 수 있게 해도 된다(선택 사항)."],
  },
  sources: [
    { title: "WAI-ARIA APG — Switch Pattern", url: "https://www.w3.org/WAI/ARIA/apg/patterns/switch/" },
    { title: "Material Design 3 — Switch", url: "https://m3.material.io/components/switch/guidelines" },
    { title: "Nielsen Norman Group — Toggle-Switch Guidelines", url: "https://www.nngroup.com/articles/toggle-switch-guidelines/" },
  ],
};

export default term;
