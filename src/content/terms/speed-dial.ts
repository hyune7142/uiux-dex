import type { Term } from "../schema";

const term: Term = {
  slug: "speed-dial",
  nameKo: "스피드 다이얼",
  nameEn: "Speed dial",
  category: "components",
  subcategory: "action",
  aliases: ["FAB 메뉴", "펼치는 플로팅 버튼", "플로팅 메뉴", "speed dial", "FAB menu", "expanding FAB"],
  tagline: "플로팅 버튼을 누르면 관련 동작 몇 개가 펼쳐짐",
  summary:
    "화면 구석의 플로팅 버튼(+)을 누르면 그 위로 작은 동작 버튼 3~6개가 부채처럼 펼쳐지는 것. '새로 만들기' 아래에 '글·사진·일정'처럼 같은 종류의 만들기 동작을 묶는다. 펼쳐지면 +가 ×로 바뀌어 닫기 버튼이 되고, 각 동작에는 이름표를 붙인다. MUI는 Speed dial, 머티리얼 디자인 3은 FAB 메뉴라고 부른다.",
  usage: [
    "대표 동작이 하나가 아니라 같은 종류 2~6개일 때(새 글·새 사진·새 일정).",
    "펼친 동작마다 글 이름표를 보여 준다. 아이콘만으로는 무엇인지 헷갈린다.",
    "동작이 서로 관련 없으면 스피드 다이얼이 아니라 메뉴나 도구 막대에 둔다.",
  ],
  confusables: [
    { slug: "floating-action-button", diff: "플로팅 버튼은 누르면 대표 동작 하나를 바로 한다. 스피드 다이얼은 그 버튼이 관련 동작 몇 개를 펼치는 메뉴 역할을 한다." },
    { slug: "menu-button", diff: "메뉴 버튼은 제자리 아래로 글 목록을 펼친다. 스피드 다이얼은 화면에 떠 있는 둥근 버튼 위로 작은 동작 버튼들이 솟아오른다." },
  ],
  prompts: {
    ko: "메모 앱 오른쪽 아래에 스피드 다이얼을 만들어 줘. + 버튼(aria-label=\"새로 만들기\", aria-expanded, aria-haspopup=\"menu\")을 누르면 위로 '글·사진·음성' 작은 버튼이 이름표와 함께 펼쳐지고 +는 ×로 돈다. 열리면 첫 동작에 초점, ↑/↓로 이동, Esc나 바깥을 누르면 닫히고 + 버튼으로 초점이 돌아가게.",
    en: "Add a speed dial at the bottom-right of a notes app. The + button (aria-label=\"Create\", aria-expanded, aria-haspopup=\"menu\") fans out small 'Note / Photo / Voice' buttons with labels above it and rotates into ×. Focus the first action on open, move with ↑/↓, and close on Esc or outside click, returning focus to the + button.",
    wrong: [
      { text: "플로팅 버튼 하나 넣어 줘", slug: "floating-action-button", why: "누르면 바로 한 가지 일을 하는 버튼이 나온다. 여러 동작을 펼치려면 '스피드 다이얼(FAB 메뉴)'." },
      { text: "+ 누르면 메뉴 나오게", slug: "menu-button", why: "버튼 아래로 글 목록이 떨어지는 보통 메뉴가 나올 수 있다. 떠 있는 버튼 위로 솟는 모양이면 '스피드 다이얼'." },
    ],
  },
  anatomy: {
    markup: ["떠 있는 <button>(+) + 그 위에 쌓인 작은 동작 <button> 목록. 각 동작 옆에 글 이름표.", "닫혀 있을 때 동작들은 hidden으로 숨긴다(초점이 가지 않게)."],
    aria: ["여는 버튼에 aria-expanded, aria-controls(또는 aria-haspopup=\"menu\").", "동작 목록을 메뉴로 만들면 role=\"menu\"/\"menuitem\", 이름은 이름표 글."],
    keyboard: ["Enter·Space로 펼치고 첫 동작에 초점, ↑/↓로 이동.", "Esc로 닫고 여는 버튼으로 초점."],
  },
  sources: [
    { title: "MUI — Speed Dial", url: "https://mui.com/material-ui/react-speed-dial/" },
    { title: "Material Design 3 — FAB menu", url: "https://m3.material.io/components/fab-menu/overview" },
    { title: "WAI-ARIA APG — Menu Button Pattern", url: "https://www.w3.org/WAI/ARIA/apg/patterns/menu-button/" },
  ],
};

export default term;
