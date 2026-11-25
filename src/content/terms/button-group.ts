import type { Term } from "../schema";

const term: Term = {
  slug: "button-group",
  nameKo: "버튼 그룹",
  nameEn: "Button group",
  category: "components",
  subcategory: "action",
  aliases: ["버튼 그룹", "버튼 묶음", "붙은 버튼", "버튼 세트", "동작 묶음", "button group", "buttongroup", "button set", "action group"],
  tagline: "관련된 실행 버튼 몇 개를 붙여 한 묶음으로 보인 것",
  summary:
    "보관·신고·삭제처럼 같은 대상에 하는 관련 동작 버튼 몇 개를 붙이거나 나란히 묶어 한 덩어리로 보이게 한 것. component.gallery는 '관련된 버튼을 감싸는 틀 — 관련 동작 여럿을 함께 보일 때 쓴다'고, 섀드씨엔(shadcn/ui)은 '관련 버튼을 같은 모양으로 묶는 틀'이라고 설명한다. 섀드씨엔은 동작을 하는 버튼은 버튼 그룹, 상태를 켜고 끄는 버튼은 토글 그룹으로 나눈다. 버튼마다 Tab이 멈춘다는 점이 화살표로 다니는 툴바와 다르다.",
  usage: [
    "한 대상에 붙는 동작 2~4개(메일 보관·읽음 표시·삭제, 확대·축소).",
    "버튼이 눌린 채 남아야 하면(굵게·기울임) 버튼 그룹이 아니라 토글 버튼 그룹으로 만든다.",
    "버튼이 많아 Tab이 너무 자주 멈추면 툴바(Tab 한 번 + 화살표)로 바꾼다.",
  ],
  confusables: [
    { slug: "toggle-button-group", diff: "토글 버튼 그룹은 버튼이 눌린 채 남아 켜짐·꺼짐 상태를 가진다(aria-pressed). 버튼 그룹은 누를 때마다 동작만 하고 상태가 없다." },
    { slug: "toolbar", diff: "툴바는 Tab 한 번에 들어가 화살표로 도구를 옮긴다(role=\"toolbar\"). 버튼 그룹은 버튼마다 Tab이 멈춘다(role=\"group\")." },
    { slug: "split-button", diff: "분할 버튼은 기본 동작 하나와 나머지 동작을 여는 ▾ 버튼을 붙인 것이다. 버튼 그룹은 동작이 모두 같은 무게로 늘 보인다." },
  ],
  prompts: {
    ko: "메일 읽기 화면 위에 버튼 그룹을 만들어 줘. <div role=\"group\" aria-label=\"메일 동작\"> 안에 '보관'·'읽지 않음 표시'·'삭제' 버튼 세 개를 테두리를 공유하게 붙여서. 눌린 상태는 없고, 누르면 '보관했어요'처럼 role=\"status\"로 알려 줘. 버튼마다 Tab이 멈추게.",
    en: "Add a button group above the mail reader: three buttons — 'Archive', 'Mark unread', 'Delete' — joined with shared borders inside <div role=\"group\" aria-label=\"Mail actions\">. No pressed state; pressing announces 'Archived' via role=\"status\". Each button is its own Tab stop.",
    wrong: [
      { text: "메일 동작 토글 버튼 그룹 넣어 줘", slug: "toggle-button-group", why: "누르면 눌린 채 남는 버튼(aria-pressed)이 나와 '보관이 켜진' 이상한 상태가 생긴다. 실행만 하면 '버튼 그룹'." },
      { text: "메일 동작 세그먼트 컨트롤 넣어 줘", slug: "segmented-control", why: "하나만 고르는 라디오 묶음이 나온다. 동작 버튼이면 '버튼 그룹'." },
    ],
  },
  anatomy: {
    markup: [
      "<div role=\"group\" aria-label=\"메일 동작\"> 안에 <button> 여럿. 붙은 모양은 가운데 버튼 모서리를 없애고 테두리를 공유해 만든다.",
      "아이콘만 있는 버튼은 각자 이름(aria-label)이 있어야 한다.",
    ],
    aria: [
      "묶음에 role=\"group\", 이름은 aria-label이나 aria-labelledby(섀드씨엔).",
      "버튼에는 aria-pressed를 붙이지 않는다 — 붙이면 토글 버튼이 된다.",
    ],
    keyboard: ["Tab: 버튼마다 멈춘다(섀드씨엔). Enter·Space: 그 버튼 실행(APG 버튼 패턴)."],
  },
  sources: [
    { title: "shadcn/ui — Button Group", url: "https://ui.shadcn.com/docs/components/base/button-group" },
    { title: "component.gallery — Button group", url: "https://component.gallery/components/button-group/" },
    { title: "WAI-ARIA APG — Button Pattern", url: "https://www.w3.org/WAI/ARIA/apg/patterns/button/" },
  ],
};

export default term;
