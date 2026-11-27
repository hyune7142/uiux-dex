import type { Term } from "../schema";

const term: Term = {
  slug: "toggle-button-group",
  nameKo: "토글 버튼 그룹",
  nameEn: "Toggle button group",
  category: "components",
  subcategory: "action",
  aliases: ["토글 버튼", "누름 버튼 묶음", "서식 버튼", "토글 그룹", "툴바 토글", "toggle button", "toggle button group", "toggle group", "pressed button", "aria-pressed", "icon toggle"],
  tagline: "눌린 채로 남는 버튼들 — 각각 켜고 끔",
  summary:
    "누르면 눌린 모양으로 남고 다시 누르면 풀리는 버튼(토글 버튼)을 몇 개 붙여 둔 묶음. 글쓰기 도구의 굵게·기울임·밑줄처럼 버튼마다 따로 켜고 끄며, 여러 개를 함께 켤 수 있다. WAI-ARIA APG에서 토글 버튼은 <button>에 aria-pressed=\"true|false\"를 붙인 것이고, 상태가 바뀌어도 버튼 이름(굵게)은 그대로여야 한다 — 이름이 '굵게 켜기 ↔ 굵게 끄기'로 바뀌면 화면 낭독기가 상태를 헷갈린다. 섀드씨엔(shadcn/ui)은 이런 묶음을 토글 그룹이라 부르고, 동작만 하는 버튼 묶음(버튼 그룹)과 나눈다.",
  usage: [
    "서식(굵게·기울임·밑줄), 보기 옵션(격자선 보이기·자막 켜기)처럼 서로 상관없는 설정 여러 개를 한 줄에서 바로 켜고 끌 때.",
    "그중 하나만 골라야 하면(왼쪽·가운데·오른쪽 정렬) 토글 버튼이 아니라 세그먼트 컨트롤(라디오 묶음)로 만든다.",
    "아이콘만 있는 버튼은 이름(aria-label)과 툴팁을 준다. 눌린 상태는 색만이 아니라 바탕·테두리 모양으로도 구분한다.",
  ],
  confusables: [
    { slug: "segmented-control", diff: "세그먼트 컨트롤은 붙은 버튼 중 '하나만' 고른다(라디오). 토글 버튼 그룹은 모양이 같아도 버튼마다 따로 켜고 꺼서 여럿을 함께 켤 수 있다(aria-pressed)." },
    { slug: "toggle", diff: "토글(스위치)은 설정 하나를 켜고 끄는 미닫이 손잡이로, 바로 저장되는 설정 화면에 쓴다. 토글 버튼은 버튼 모양으로 눌린 채 남고, 도구 막대에서 지금 작업에 바로 적용된다." },
    { slug: "chip", diff: "필터 칩도 여럿을 켜고 끄지만 목록을 거르는 떨어진 알약이다. 토글 버튼 그룹은 붙은 버튼으로 서식·보기 같은 동작을 켠다." },
    { slug: "button-group", diff: "버튼 그룹은 누를 때마다 동작만 하는 버튼 묶음으로 상태가 없다. 토글 버튼 그룹은 버튼이 눌린 채 남아 켜짐·꺼짐을 가진다(aria-pressed)." },
    { slug: "button", diff: "보통 버튼은 누를 때마다 같은 일을 하고 상태가 없다. 토글 버튼은 눌린 채로 남아 켜짐·꺼짐을 가진다(aria-pressed)." },
    { slug: "toolbar", diff: "툴바는 토글 버튼 그룹·보통 버튼·메뉴를 한 줄에 담고 화살표 키로 오가게 묶는 더 큰 막대다." },
    { slug: "rich-text-editor", diff: "리치 텍스트 편집기는 굵게·기울임 토글 버튼에 쓰는 칸·단축키·저장까지 묶은 입력이다." },
    { slug: "pressed-state", diff: "눌림 상태(:active)는 누르는 동안만 잠깐 보이는 반응이다. 토글 버튼은 누른 뒤에도 눌린 채 남아 켜짐을 뜻한다(aria-pressed)." },
    { slug: "selected-state", diff: "선택됨 상태는 고름·체크·눌린 토글을 묶은 말이고, 토글 버튼의 켜짐(aria-pressed)은 그 한 종류다." },
  ],
  prompts: {
    ko: "글쓰기 도구 막대에 굵게·기울임·밑줄 토글 버튼 그룹을 만들어 줘. role=\"group\" aria-label=\"글자 모양\" 안에 <button aria-pressed=\"false\">를 세 개, 아이콘만 보이니 aria-label과 툴팁으로 이름을 주고, 누르면 aria-pressed만 true/false로 바뀌게(이름은 그대로). 눌린 버튼은 바탕색을 채워 구분해.",
    en: "Add a toggle button group to the editor toolbar for Bold, Italic and Underline: three <button aria-pressed=\"false\"> inside role=\"group\" aria-label=\"Text style\". They're icon-only, so give each an aria-label and a tooltip; pressing flips only aria-pressed between true and false (the name stays the same). Show the pressed state with a filled background.",
    wrong: [
      { text: "서식 세그먼트 넣어 줘", slug: "segmented-control", why: "하나만 고르는 라디오 묶음이 나와 굵게와 기울임을 함께 켤 수 없다. 여럿을 따로 켜면 '토글 버튼 그룹(aria-pressed)'이라고 말한다." },
      { text: "굵게 토글 넣어 줘", slug: "toggle", why: "설정 화면식 스위치(role=\"switch\")가 나온다. 도구 막대의 눌린 채 남는 버튼이면 '토글 버튼'이라고 말한다." },
    ],
  },
  anatomy: {
    markup: [
      "<div role=\"group\" aria-label=\"글자 모양\"><button type=\"button\" aria-pressed=\"true\">굵게</button>…</div>",
      "도구 막대 전체를 role=\"toolbar\"로 만들면 Tab 한 번으로 들어가 화살표로 버튼 사이를 옮긴다(APG Toolbar 패턴).",
    ],
    aria: [
      "aria-pressed=\"true|false\" — 상태가 바뀌어도 버튼 이름은 그대로 둔다(이름까지 바꾸면 상태를 두 번 알리거나 헷갈린다).",
      "하나만 고르는 묶음이면 aria-pressed 대신 라디오(role=\"radio\" aria-checked)로 만든다.",
    ],
    keyboard: ["Tab: 버튼마다(도구 막대면 묶음에 한 번 들어간 뒤 ←→)", "Enter·Space: 눌림 ↔ 풀림"],
  },
  sources: [
    { title: "WAI-ARIA APG — Button Pattern (toggle button)", url: "https://www.w3.org/WAI/ARIA/apg/patterns/button/" },
    { title: "MDN — aria-pressed", url: "https://developer.mozilla.org/en-US/docs/Web/Accessibility/ARIA/Reference/Attributes/aria-pressed" },
    { title: "WAI-ARIA APG — Toolbar Pattern", url: "https://www.w3.org/WAI/ARIA/apg/patterns/toolbar/" },
    { title: "shadcn/ui — Button Group (ButtonGroup vs ToggleGroup)", url: "https://ui.shadcn.com/docs/components/base/button-group" },
    { title: "Material Design 3 — Button groups", url: "https://m3.material.io/components/button-groups/overview" },
    { title: "Apple HIG — Toggles", url: "https://developer.apple.com/design/human-interface-guidelines/toggles" },
  ],
};

export default term;
