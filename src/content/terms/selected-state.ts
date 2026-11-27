import type { Term } from "../schema";

const term: Term = {
  slug: "selected-state",
  nameKo: "선택됨 상태",
  nameEn: "Selected / checked state",
  category: "components",
  subcategory: "states",
  aliases: ["선택됨", "선택 상태", "고른 상태", "체크됨", "체크 상태", "selected", "selected state", "checked state", "aria-selected", "aria-checked", ":checked"],
  tagline: "고르거나 체크한 뒤에도 남아 있는 표시",
  summary:
    "사용자가 고른 것이 조작이 끝난 뒤에도 남아 보이는 상태. 닐슨 노먼 그룹: 선택 상태는 체크박스·라디오 버튼에 붙어 그 보기를 골랐음을 알린다 — 버튼 상태는 아니지만 버튼의 눌림 상태와 헷갈려 함께 다룬다. WAI-ARIA 1.2는 이를 셋으로 나눈다: aria-selected(여러 위젯의 '선택' 상태), aria-checked(체크박스·라디오 등의 체크 — true·false·mixed), aria-pressed(토글 버튼 — aria-checked와 비슷하지만 같지 않다). 플루언트는 조작할수록 어두워져 '가장 어두운 선택 상태'에 이른다고 쓰고, 머티리얼 3는 선택이 호버·초점과 겹칠 수 있다고 쓴다.",
  kinds: {
    parent: "선택됨 상태",
    children: [
      { name: "고름 (selected)", note: "탭·목록 상자·그리드 칸에서 고른 것 — aria-selected." },
      { name: "체크 (checked)", note: "체크박스·라디오 — HTML :checked, 직접 만들면 aria-checked. 체크박스는 '일부'(mixed)도 있다." },
      { name: "눌린 토글 (pressed)", note: "토글 버튼이 켜진 채 남은 것 — aria-pressed(토글 버튼 그룹 항목)." },
    ],
  },
  usage: [
    "초점과 고름을 구분한다: 초점은 지금 키보드가 있는 곳, 고름은 고른 결과다. 애플: 많은 경우 초점을 옮기면 선택도 되지만, 새 화면이 열리는 것처럼 주의를 흩뜨리는 변화가 생기면 따로 고르게 한다.",
    "색 하나만으로 알리지 않는다 — 체크 표시·밑줄·테두리처럼 다른 단서와 함께(이 사전의 '상호작용 상태 색'에 실은 애틀래시안 권고).",
    "조작 종류에 맞는 속성을 쓴다: 탭이면 aria-selected, 체크박스면 checked·aria-checked, 켜고 끄는 버튼이면 aria-pressed(WAI-ARIA 1.2).",
    "MDN :checked는 체크했거나 켜진 라디오·체크박스·<option>에 맞는다.",
  ],
  confusables: [
    { slug: "interaction-states", diff: "상호작용 상태는 상태 전체이고, 선택됨은 조작이 끝난 뒤에도 남는 상태다. 닐슨 노먼 그룹은 버튼 상태 밖의 추가 상태로 든다." },
    { slug: "focus-visible", diff: "초점 표시는 지금 키보드가 있는 위치이고 Tab으로 옮기면 사라진다. 선택됨은 고른 결과라 초점이 떠나도 남는다." },
    { slug: "checkbox", diff: "체크박스는 컴포넌트이고, 체크됨(checked)·일부(mixed)는 그 체크박스가 가지는 선택 상태다." },
    { slug: "toggle-button-group", diff: "토글 버튼의 켜짐은 선택됨의 한 종류(aria-pressed)다. WAI-ARIA 1.2: aria-pressed는 aria-checked와 비슷하지만 같지 않다." },
    { slug: "pressed-state", diff: "눌림 상태는 누르는 순간 잠깐 보이는 반응이고, 선택됨은 고른 뒤 남는 표시다. 닐슨 노먼 그룹: 체크박스·라디오의 선택 상태는 버튼의 눌림 상태와 같지 않다." },
  ],
  prompts: {
    ko: "보기 방식 탭(목록·격자·지도)에 선택됨 상태를 넣어 줘: 고른 탭은 aria-selected=\"true\"로 알리고, 진한 글자 + 아래 3px 막대로 보이게(색만으로 구분하지 않게). 초점 윤곽은 선택 표시와 따로 그려서, 선택된 탭에 초점이 와도 둘 다 보이게 해 줘.",
    en: "Add a selected state to the view tabs (List, Grid, Map): mark the chosen tab with aria-selected=\"true\" and show it with bold text plus a 3px underline bar, not color alone. Draw the focus ring separately from the selection so both show when the selected tab has focus.",
    wrong: [
      { text: "고른 탭은 초점 색으로 표시해 줘", slug: "focus-visible", why: "고름과 초점이 같은 모양이 되어, Tab으로 옮기면 무엇을 골랐는지 사라진 것처럼 보인다. 둘을 따로 그린다." },
      { text: "고른 버튼은 눌린 상태로 보여 줘", slug: "pressed-state", why: "누르는 순간만 보이는 :active 반응으로 알아듣기 쉽다. 남아 있어야 하면 '선택됨'이나 '눌린 채 남는 토글(aria-pressed)'이라고 말한다." },
    ],
  },
  anatomy: {
    markup: ["탭: role=\"tab\" aria-selected. 체크박스·라디오: <input type=\"checkbox\"> checked(CSS :checked). 토글 버튼: <button aria-pressed>."],
    aria: [
      "aria-selected: '여러 위젯의 현재 선택 상태'(WAI-ARIA 1.2).",
      "aria-checked: true·false·mixed — mixed는 라디오·메뉴 라디오·스위치에는 쓰지 않는다(WAI-ARIA 1.2).",
    ],
    keyboard: ["탭·목록 상자는 화살표로 옮기면 선택도 따라가거나(자동), Enter·Space로 고른다(수동). 체크박스·토글 버튼은 Space로 바꾼다(이 사전의 설명)."],
  },
  sources: [
    { title: "Nielsen Norman Group — Button States: Communicate Interaction (Selected)", url: "https://www.nngroup.com/articles/button-states-communicate-interaction/" },
    { title: "W3C — WAI-ARIA 1.2: aria-selected", url: "https://www.w3.org/TR/wai-aria-1.2/#aria-selected" },
    { title: "W3C — WAI-ARIA 1.2: aria-checked", url: "https://www.w3.org/TR/wai-aria-1.2/#aria-checked" },
    { title: "MDN — :checked", url: "https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Selectors/:checked" },
    { title: "Fluent 2 — Color (Interaction States)", url: "https://fluent2.microsoft.design/color" },
    { title: "Apple HIG — Focus and selection", url: "https://developer.apple.com/design/human-interface-guidelines/focus-and-selection" },
  ],
};

export default term;
