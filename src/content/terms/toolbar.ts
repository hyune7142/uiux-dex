import type { Term } from "../schema";

const term: Term = {
  slug: "toolbar",
  nameKo: "툴바",
  nameEn: "Toolbar",
  category: "components",
  subcategory: "action",
  aliases: ["도구 막대", "도구 모음", "툴 바", "편집 도구 막대", "toolbar", "tool bar", "action bar"],
  tagline: "자주 쓰는 도구 버튼을 한 줄에 모은 막대",
  summary:
    "글쓰기 앱의 굵게·기울임·정렬·링크처럼 지금 작업에 자주 쓰는 도구 버튼을 한 줄에 모은 막대. 버튼이 많아도 키보드로는 Tab 한 번에 막대로 들어가 화살표로 버튼 사이를 옮기고, 다시 Tab 한 번에 빠져나간다(WAI-ARIA APG 툴바 패턴) — 버튼 열 개를 Tab으로 하나하나 지나지 않아도 된다. 안에는 보통 아이콘 버튼·토글 버튼·메뉴 버튼이 구분선으로 묶여 들어간다.",
  usage: [
    "글·그림 편집기, 표 위 도구 줄처럼 한 작업 대상에 쓸 도구가 여럿일 때.",
    "같은 종류끼리 구분선으로 묶는다(글자 모양 | 정렬 | 넣기).",
    "폭이 모자라면 덜 쓰는 도구를 '더보기' 메뉴로 넘긴다.",
    "사이트 전체의 메뉴·로고 줄은 툴바가 아니라 헤더(내비게이션)다.",
  ],
  confusables: [
    { slug: "button-group", diff: "버튼 그룹은 버튼마다 Tab이 멈추는 단순한 묶음(role=\"group\")이다. 툴바는 Tab 한 번에 들어가 화살표로 옮긴다." },
    { slug: "toggle-button-group", diff: "토글 버튼 그룹은 켜고 끄는 버튼 몇 개의 묶음이고, 툴바는 그런 묶음과 보통 버튼·메뉴를 한 줄에 담아 화살표 키로 오가는 더 큰 막대다." },
    { slug: "icon-button", diff: "아이콘 버튼은 막대 안에 놓이는 버튼 하나이고, 툴바는 그 버튼들을 담고 키보드 이동을 묶어 주는 그릇이다." },
    { slug: "header", diff: "헤더는 사이트 맨 위의 로고·메뉴 줄로 다른 페이지로 이동시킨다. 툴바는 지금 편집하는 내용에 쓸 도구를 모은다." },
    { slug: "rich-text-editor", diff: "리치 텍스트 편집기는 서식 툴바와 글 쓰는 칸을 합친 입력 전체다. 툴바는 그 위의 버튼 묶음이다." },
    { slug: "navigation-bar", diff: "내비게이션 바(상단 앱 바)는 화면 제목과 뒤로 가기가 중심이고 동작은 몇 개만 곁들인다. 툴바는 편집 도구 묶음이다." },
    { slug: "menubar", diff: "메뉴바는 메뉴 이름을 늘어놓고 누르면 명령 목록이 열린다. 툴바는 버튼이 바로 실행된다. 둘 다 Tab 한 번 + 화살표 이동이다." },
    { slug: "divider", diff: "구분선(role=\"separator\")은 툴바 안에서 버튼 무리를 나누는 세로 선 하나다. 툴바는 버튼을 담은 막대 전체다." },
    { slug: "settings-screen", diff: "설정 화면은 자주 바꾸지 않는 선호를 모아 두는 곳이다. ui-patterns.com은 자주 쓰는 동작은 설정에 두지 말고 도구 막대로 옮기라고 한다." },
  ],
  prompts: {
    ko: "메모 편집기 위에 툴바를 만들어 줘. role=\"toolbar\" aria-label=\"글 서식\" 안에 굵게·기울임(aria-pressed 토글) | 왼쪽·가운데 정렬 | 링크 넣기 버튼, 구분선으로 묶고. WAI-ARIA 툴바 패턴처럼 Tab은 막대에 한 번만 멈추고(로빙 tabindex) ←/→·Home/End로 버튼 사이를 옮기게.",
    en: "Add a toolbar above the note editor: role=\"toolbar\" aria-label=\"Text formatting\" containing Bold and Italic (aria-pressed toggles) | Align left/center | Insert link, grouped with separators. Follow the WAI-ARIA toolbar pattern: one Tab stop for the whole bar (roving tabindex), ←/→ and Home/End to move between buttons.",
    wrong: [
      { text: "에디터 위에 헤더 넣어 줘", slug: "header", why: "로고·메뉴가 있는 사이트 머리글이 나온다. 편집 도구를 모은 줄이면 '툴바(도구 막대)'." },
      { text: "서식 버튼 그룹", slug: "toggle-button-group", why: "켜고 끄는 버튼 몇 개만 나오고 정렬·링크 넣기, 화살표 키 이동이 빠진다. 도구 전체 막대면 '툴바'." },
    ],
  },
  anatomy: {
    markup: ["<div role=\"toolbar\" aria-label=\"글 서식\"> 안에 <button>들 + role=\"separator\" 구분선.", "가로 막대는 aria-orientation 기본값(horizontal) 그대로."],
    aria: ["툴바에 이름(aria-label)을 준다. 화면에 툴바가 둘 이상이면 이름으로 구분.", "켜고 끄는 도구는 aria-pressed, 메뉴를 여는 도구는 aria-haspopup·aria-expanded."],
    keyboard: ["Tab: 막대에 한 번만 들어가고 한 번에 나간다(마지막 초점 위치를 기억).", "←/→: 버튼 이동(끝에서 처음으로 돌기도 함), Home/End: 처음·끝. Enter·Space: 누름."],
  },
  sources: [
    { title: "WAI-ARIA APG — Toolbar Pattern", url: "https://www.w3.org/WAI/ARIA/apg/patterns/toolbar/" },
    { title: "Material Design 3 — Toolbars", url: "https://m3.material.io/components/toolbars/overview" },
    { title: "Apple HIG — Toolbars", url: "https://developer.apple.com/design/human-interface-guidelines/toolbars" },
    { title: "Radix Primitives — Toolbar", url: "https://www.radix-ui.com/primitives/docs/components/toolbar" },
  ],
};

export default term;
