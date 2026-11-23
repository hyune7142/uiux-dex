import type { Term } from "../schema";

const term: Term = {
  slug: "toggle-vs-checkbox",
  nameKo: "토글 vs 체크박스",
  nameEn: "Toggle vs Checkbox",
  category: "components",
  subcategory: "input",
  aliases: ["토글", "스위치", "토글 스위치", "체크박스", "체크 박스", "toggle", "switch", "checkbox", "check box", "켜고 끄는 버튼", "온오프"],
  summary:
    "토글(스위치)은 누르는 즉시 켜짐·꺼짐이 적용되는 설정이고, 체크박스는 하나 이상을 고른 뒤 '저장'이나 '제출'로 확정하는 선택이다.",
  usage: [
    "토글: 와이파이·알림처럼 누르는 순간 바로 반영되는 켜기/끄기 하나.",
    "체크박스: 목록에서 여러 개 고르기, 약관 동의처럼 제출 전에 확인받기.",
    "체크박스만 '일부 선택(중간 상태)'을 가질 수 있다 — 하위 항목 일부만 고른 묶음의 전체 선택 칸.",
  ],
  confusions: [
    { term: "라디오 버튼", diff: "라디오는 여러 보기 중 하나만 고르고, 체크박스는 여러 개를 동시에 고른다." },
    { term: "세그먼트 컨트롤", diff: "세그먼트는 두 개 이상 보기 중 하나로 전환하고, 토글은 한 가지 기능을 켜고 끈다." },
  ],
  prompts: {
    ko: "알림 설정 화면에 '푸시 알림' 토글 스위치를 넣어 줘. 누르는 즉시 켜짐/꺼짐이 저장되고, role=\"switch\"와 aria-checked로 상태를 알려 줘. 라벨은 상태와 상관없이 '푸시 알림'으로 고정해 줘.",
    en: "Add a toggle switch labeled 'Push notifications' to the settings screen. It saves immediately when changed. Use role=\"switch\" with aria-checked, and keep the label fixed regardless of state.",
    wrong: [
      { text: "체크 버튼 만들어 줘", why: "체크박스인지 토글인지 정하지 않아, 즉시 반영돼야 할 설정이 '저장' 버튼을 기다리는 체크박스로 나올 수 있다." },
      { text: "켜고 끄는 체크박스 넣어 줘", why: "즉시 반영인지 제출형인지 알 수 없다. 즉시 반영이면 '토글 스위치'라고 말한다." },
    ],
  },
  anatomy: {
    markup: [
      "토글: <button role=\"switch\" aria-checked> 또는 <input type=\"checkbox\" role=\"switch\">. 라벨은 기능 이름('푸시 알림')으로 고정하고 상태에 따라 바꾸지 않는다.",
      "체크박스: <input type=\"checkbox\"> + <label>. 여러 개 묶음은 <fieldset>과 <legend>로 묶는다.",
    ],
    aria: [
      "스위치의 aria-checked는 true/false 두 값만 쓴다(중간 상태 없음).",
      "체크박스는 일부 선택 상태에 aria-checked=\"mixed\"(네이티브는 indeterminate 속성)를 쓸 수 있다.",
    ],
    keyboard: ["Tab으로 이동, Space로 켜고 끄기(체크·해제).", "스위치는 Enter로도 바꿀 수 있게 해도 된다(선택 사항)."],
  },
  sources: [
    { title: "WAI-ARIA APG — Switch Pattern", url: "https://www.w3.org/WAI/ARIA/apg/patterns/switch/" },
    { title: "WAI-ARIA APG — Checkbox Pattern", url: "https://www.w3.org/WAI/ARIA/apg/patterns/checkbox/" },
    { title: "Material Design 3 — Switch", url: "https://m3.material.io/components/switch/guidelines" },
    { title: "Nielsen Norman Group — Toggle-Switch Guidelines", url: "https://www.nngroup.com/articles/toggle-switch-guidelines/" },
  ],
};

export default term;
