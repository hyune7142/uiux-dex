import type { Term } from "../schema";

const term: Term = {
  slug: "toggletip",
  nameKo: "토글팁",
  nameEn: "Toggletip",
  category: "components",
  subcategory: "overlay",
  aliases: ["토글팁", "토글 팁", "누르는 툴팁", "클릭 툴팁", "toggletip", "toggle tip", "ToggleTip"],
  tagline: "ⓘ 버튼을 눌러야 열리고 다시 눌러 닫는 작은 설명 상자",
  summary:
    "툴팁처럼 작은 설명을 띄우지만, 마우스를 올릴 때가 아니라 버튼을 눌렀을 때 열린다. 카본은 '사용자 동작으로 추가 정보를 보이고 숨기며, 상호작용 요소를 담을 수 있다'고, 차크라 UI는 '툴팁처럼 생겼지만 팝오버처럼 동작한다'고 설명한다. 카본·차크라 모두 팝오버 부품 위에 만든다. 카본 기준으로 다시 누르거나 바깥을 누르거나 Esc로 닫힌다.",
  usage: [
    "설명 안에 링크·버튼이 있어야 할 때 — 카본은 툴팁을 짧고 상호작용 없는 정보에, 토글팁을 상호작용 요소가 필요할 때 쓴다고 나눈다.",
    "입력칸 라벨 옆 ⓘ처럼 원하는 사람만 열어 보는 추가 정보.",
  ],
  confusables: [
    { slug: "tooltip", diff: "툴팁은 마우스를 올리거나 초점이 가면 뜨는 짧은 글이고 누를 것이 없다. 토글팁은 눌러야(클릭·Enter·Space) 열리고 안에 상호작용 요소를 담을 수 있다(카본)." },
    { slug: "popover", diff: "토글팁도 팝오버 부품 위에 만든다(카본·차크라). 팝오버는 설정·폼 같은 아무 내용이나 담는 작은 창이고, 토글팁은 차크라 말로 '툴팁처럼 생긴' 짧은 설명이다." },
    { slug: "hover-card", diff: "호버 카드는 마우스를 올리거나 초점만 가도 뜨는 미리보기다. 토글팁은 버튼을 눌러야 열리고 다시 눌러야 닫힌다." },
    { slug: "usability-heuristics", diff: "닐슨의 휴리스틱 10번 '도움말과 문서'는 도움말을 필요한 순간 그 자리에서 보여 주라고 한다(NN/g) — 토글팁은 그런 맥락 도움말 UI다." },
  ],
  prompts: {
    ko: "결제 폼 '보안 코드' 라벨 옆에 토글팁을 달아 줘. ⓘ 버튼(aria-label=\"보안 코드 설명\", aria-expanded)을 누르면 '카드 뒷면 서명란 옆 숫자 3자리예요' 설명과 '다른 카드 안내' 버튼이 든 작은 상자가 버튼 아래 뜨고, 다시 누르거나 바깥을 누르거나 Esc를 누르면 닫혀 초점은 ⓘ 버튼에 남게. 마우스를 올리기만 해서는 열리지 않게.",
    en: "Add a toggletip next to the 'Security code' label on the checkout form: pressing an ⓘ button (aria-label=\"About security code\", aria-expanded) opens a small box below it with 'The 3 digits next to the signature strip on the back of your card' and an 'Other cards' button. Pressing it again, clicking outside or Esc closes it with focus left on the ⓘ button. Hovering alone does not open it.",
    wrong: [
      { text: "보안 코드에 툴팁 달아 줘", slug: "tooltip", why: "올리거나 초점이 가면 뜨는 글이 나와, 안에 둔 버튼·링크를 쓰기 어렵다. 카본은 상호작용 요소가 필요하면 토글팁을 쓰라고 한다." },
      { text: "ⓘ 누르면 팝오버 띄워 줘", slug: "popover", why: "설정 판 같은 큰 창이 나올 수 있다. 짧은 설명 한두 줄이면 '토글팁'이라고 말한다." },
    ],
  },
  anatomy: {
    markup: [
      "ⓘ <button> + 그 옆에 붙어 뜨는 설명 상자. 카본·차크라는 팝오버 부품으로 만든다.",
      "이 사전의 체험: 상자를 버튼 바로 뒤에 둬 Tab이 버튼 → 상자 안 버튼으로 이어진다.",
    ],
    aria: [
      "ⓘ 버튼에 무엇에 대한 설명인지 이름을 준다(예: aria-label=\"보안 코드 설명\").",
      "이 사전의 체험: 버튼의 aria-expanded로 열림 상태를 알리고, 상자를 aria-controls로 가리킨다.",
    ],
    keyboard: [
      "Enter·Space: 버튼에 초점이 있을 때 연다. Esc: 닫는다(카본).",
      "마우스: 누르면 열리고, 버튼을 다시 누르거나 바깥을 누르면 닫힌다(카본).",
    ],
  },
  sources: [
    { title: "Carbon Design System — Toggletip", url: "https://carbondesignsystem.com/components/toggletip/usage/" },
    { title: "Chakra UI — Toggle Tip", url: "https://chakra-ui.com/docs/components/toggle-tip" },
  ],
};

export default term;
