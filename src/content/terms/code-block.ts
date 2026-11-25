import type { Term } from "../schema";

const term: Term = {
  slug: "code-block",
  nameKo: "코드 블록",
  nameEn: "Code block (code snippet)",
  category: "components",
  subcategory: "content",
  aliases: ["코드 상자", "코드 박스", "코드 영역", "코드 조각", "코드 스니펫", "소스 코드 블록", "명령어 상자", "code block", "code snippet", "snippet", "pre code", "syntax highlighting"],
  tagline: "코드·명령어를 고정폭 글꼴 그대로 보여 주고 복사하게 하는 상자",
  summary:
    "프로그램 코드나 터미널 명령어를 줄 바꿈·들여쓰기 그대로 고정폭 글꼴로 보여 주는 상자. 보통 오른쪽 위에 복사 버튼, 위에 언어 이름, 왼쪽에 줄 번호를 두고 낱말 종류마다 색을 입힌다. HTML은 <pre>(서식 그대로) 안에 <code>를 넣는다. 카본 디자인 시스템은 코드 조각을 글 속 한 낱말(인라인)·한 줄·여러 줄 세 가지로 나누고, 복사 버튼에는 '복사됨' 확인을 띄우며 긴 코드는 '더 보기'로 접게 한다. 긴 줄이 옆으로 넘치면 상자 안에서만 가로로 스크롤되게 하고, 그 상자에 tabindex=\"0\"을 줘 키보드로도 옆으로 밀 수 있게 한다.",
  usage: [
    "개발 문서·설치 안내의 명령어, 설정 예시, API 사용 예.",
    "복사해 붙여 쓰게 할 코드는 복사 버튼을 두고, '$' 같은 프롬프트 기호는 복사에서 뺀다.",
    "넘치는 긴 줄은 상자 안 가로 스크롤(코드는 WCAG 1.4.10 재배치 예외) 또는 줄 바꿈 켜기 버튼.",
  ],
  confusables: [
    { slug: "copy-button", diff: "복사 버튼은 클립보드에 넣고 '복사됨'으로 바뀌는 버튼 하나다. 코드 블록은 코드를 보여 주는 상자 전체이고, 그 오른쪽 위에 복사 버튼을 단다." },
    { slug: "textarea", diff: "텍스트 영역은 여러 줄 글을 '입력'하는 칸이다. 코드 블록은 이미 쓰인 코드를 '보여 주는' 읽기 전용 상자다." },
    { slug: "kbd", diff: "키보드 키 표시(<kbd>)는 사용자가 누를 키 하나하나를 글 안에 작게 보인다. 코드 블록은 프로그램 코드를 여러 줄로 보이는 상자다." },
    { slug: "highlight", diff: "하이라이트(<mark>)는 관련 있는 낱말을 칠한다. 코드의 문법 색칠은 <mark>가 아니라 <span>과 CSS로 한다(MDN)." },
  ],
  prompts: {
    ko: "설치 안내에 코드 블록을 넣어 줘. <pre><code>로 고정폭 글꼴, 위에 'bash' 언어 이름, 오른쪽 위 '코드 복사' 버튼(누르면 2초간 '복사됨'), 긴 줄은 상자 안에서만 가로 스크롤 + tabindex=\"0\"과 aria-label=\"설치 명령어\". 다크 모드에서도 글자 대비 4.5:1 이상.",
    en: "Add a code block to the install guide: <pre><code> in a monospace font, a 'bash' language label on top, a 'Copy code' button at the top right (shows 'Copied' for 2 seconds), long lines scroll horizontally inside the box only, with tabindex=\"0\" and aria-label=\"Install command\". Keep 4.5:1 text contrast in dark mode too.",
    wrong: [
      { text: "명령어 입력창에 보여 줘", slug: "textarea", why: "고칠 수 있는 입력칸이 나와 사용자가 실수로 지우거나 폼에 섞인다. 보여 주고 복사하게 하려면 '코드 블록'." },
      { text: "명령어 옆에 복사 아이콘만 붙여 줘", slug: "copy-button", why: "글자가 보통 글꼴로 줄 바꿈돼 명령어가 깨질 수 있다. <pre><code> 상자 + 복사 버튼이면 '코드 블록'." },
    ],
  },
  anatomy: {
    markup: ["<figure>(선택) > 언어 이름 + <pre tabindex=\"0\"><code>…</code></pre> + 복사 <button>.", "색 입히기는 <span> 글자 색으로만 — 색만으로 뜻을 전하지 않는다."],
    aria: ["스크롤되는 <pre>에 tabindex=\"0\"과 이름(aria-label 또는 aria-labelledby)을 줘 키보드 사용자가 옆으로 밀 수 있게.", "복사 결과는 버튼 글자 변화 + role=\"status\"로 알린다."],
    keyboard: ["Tab으로 코드 상자에 멈춰 ←/→로 가로 스크롤, 다음 Tab에 복사 버튼, Enter·Space로 복사."],
  },
  sources: [
    { title: "Carbon Design System — Code snippet", url: "https://carbondesignsystem.com/components/code-snippet/usage/" },
    { title: "MDN — <pre>: The Preformatted Text element", url: "https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/pre" },
    { title: "MDN — <code>: The Inline Code element", url: "https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/code" },
    { title: "Deque axe rule — Scrollable region must have keyboard access", url: "https://dequeuniversity.com/rules/axe/4.10/scrollable-region-focusable" },
    { title: "WCAG 2.2 — Understanding 1.4.10 Reflow", url: "https://www.w3.org/WAI/WCAG22/Understanding/reflow.html" },
  ],
};

export default term;
