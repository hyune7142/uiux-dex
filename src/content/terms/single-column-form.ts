import type { Term } from "../schema";

const term: Term = {
  slug: "single-column-form",
  nameKo: "한 단 폼",
  nameEn: "Single-column form layout",
  category: "layout-patterns",
  subcategory: "arrangement",
  aliases: ["폼 레이아웃", "입력 양식 배치", "한 줄 폼", "1단 폼", "단일 열 폼", "form layout", "single column form", "one column form", "입력칸 세로로"],
  tagline: "입력칸을 위에서 아래로 한 줄씩만 쌓는 폼 배치",
  summary:
    "입력칸을 좌우로 나란히 놓지 않고 위에서 아래로 한 단으로만 쌓고, 이름표를 칸 바로 위에 두는 폼 배치. 닐슨 노먼 그룹(캐스린 화이트넌, 2016)은 '입력칸을 한 단으로 배치하라 — 여러 단은 아래로 내려가는 흐름을 끊는다'고 하며, 시·도·우편번호처럼 짧고 묶인 칸만 한 줄에 둬도 된다고 한다. 베이마드 연구소(2023)도 사용성 시험에서 참가자들이 한 단 폼보다 여러 단 폼에서 자주 헤맸다고 보고했다. 영국 정부 디자인 시스템(GOV.UK)은 더 나아가 한 화면에 질문 하나('한 페이지에 한 가지')로 시작하라고 권한다.",
  usage: [
    "가입·결제·신청서처럼 빠짐없이 채워야 하는 모든 폼의 기본값.",
    "이름표는 칸 위에, 설명·오류는 칸 바로 아래. 주 버튼은 마지막 칸 아래 왼쪽 정렬(GOV.UK).",
    "넓은 화면이어도 폼 폭은 읽기 좋은 폭(그리드의 3분의 2 정도)으로 제한한다. 칸 폭은 들어갈 글 길이를 암시한다(우편번호는 짧게).",
  ],
  confusables: [
    { slug: "text-field", diff: "텍스트 필드는 입력칸 하나의 부품이다. 한 단 폼은 그 칸들을 어떤 순서·방향으로 쌓을지의 배치 규칙이다." },
    { slug: "split-screen", diff: "스플릿 화면은 브랜드 그림 | 폼으로 화면을 반반 나눈 배치다. 그 오른쪽 폼 안에서 칸을 한 단으로 쌓는 것이 한 단 폼이다." },
    { slug: "grid-system", diff: "그리드 시스템이 12단이어도 폼은 그중 몇 단 폭 안에서 한 단으로 쌓는다. 단이 많다고 입력칸을 나란히 놓지 않는다." },
    { slug: "wizard", diff: "위저드는 입력을 여러 화면(단계)으로 나누는 흐름이다. 한 단 폼은 한 화면 안에서 칸을 한 줄로 쌓는 배치로, 위저드의 각 단계 안에도 쓸 수 있다." },
    { slug: "form", diff: "폼은 칸·버튼·검증을 포함한 양식 전체이고, 한 단 폼은 그 칸을 한 줄로 세로로 쌓는 배치 방법이다." },
  ],
  prompts: {
    ko: "회원가입 폼을 한 단 폼으로 만들어 줘. 이름·이메일·비밀번호·휴대폰 번호를 위에서 아래로 한 줄씩, 이름표는 칸 위, 도움말·오류는 칸 바로 아래(aria-describedby). 넓은 화면이어도 폼 폭은 최대 480px, 주 버튼 '가입하기'는 마지막 칸 아래 왼쪽에. 문서 순서 = 보이는 순서 = Tab 순서.",
    en: "Build the sign-up form as a single-column form: name, email, password and phone number stacked one per row, labels above the fields, help and error text directly below each field (aria-describedby). Cap the form at 480px even on wide screens and put the primary 'Sign up' button below the last field, left-aligned. Source order = visual order = Tab order.",
    wrong: [
      { text: "입력칸을 두 줄로 나란히 배치해 줘", why: "두 단 폼이 나와 눈이 지그재그로 오가고 오른쪽 칸을 건너뛰기 쉽다." },
      { text: "가입 화면을 스플릿으로 해 줘", slug: "split-screen", why: "화면을 브랜드 | 폼으로 나누는 배치가 나온다. 폼 안의 칸 배치는 따로 '한 단으로 쌓아 줘'라고 말한다." },
    ],
  },
  anatomy: {
    markup: [
      "<form> 안에 칸마다 <label for> + <input>을 위아래로. display: grid; gap: 20px; max-width: 30rem.",
      "관련 칸 묶음은 <fieldset> + <legend>(예: 주소). 짧고 묶인 칸(시·우편번호)만 한 줄에.",
    ],
    aria: [
      "모든 칸에 보이는 이름표(WCAG 3.3.2). 도움말·오류는 aria-describedby로 칸에 연결, 오류 칸은 aria-invalid=\"true\".",
      "autocomplete 속성(name·email·tel)으로 자동 완성을 돕는다.",
    ],
    keyboard: ["Tab이 위에서 아래로 한 줄씩 간다 — 두 단 폼에서 생기는 지그재그 이동이 없다. Enter로 제출된다."],
  },
  sources: [
    { title: "Nielsen Norman Group — Website Forms Usability: Top 10 Recommendations", url: "https://www.nngroup.com/articles/web-form-design/" },
    { title: "Baymard Institute — Avoid Multi-Column Forms", url: "https://baymard.com/blog/avoid-multi-column-forms" },
    { title: "GOV.UK Design System — Question pages", url: "https://design-system.service.gov.uk/patterns/question-pages/" },
    { title: "WCAG 2.2 — Understanding 3.3.2 Labels or Instructions", url: "https://www.w3.org/WAI/WCAG22/Understanding/labels-or-instructions.html" },
  ],
};

export default term;
