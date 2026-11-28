import type { Term } from "../schema";

const term: Term = {
  slug: "form",
  nameKo: "폼",
  nameEn: "Form",
  category: "components",
  subcategory: "input",
  aliases: ["입력 양식", "양식", "입력 폼", "신청서", "form", "web form", "<form>", "form validation", "form submit"],
  tagline: "관련 입력칸을 묶어 한 번에 보내는 양식 전체",
  summary:
    "관련된 입력칸·선택 컨트롤과 보내기 버튼을 하나로 묶어 정보를 받는 양식 전체. 카본: 폼은 페이지·패널·대화 상자에서 사용자가 데이터를 주거나 설정을 바꾸게 하는 관련 입력 컨트롤의 묶음이다 — 글 입력·고르는 컨트롤, 그리고 폼을 보내거나 나가는 버튼으로 이뤄진다. USWDS: 폼은 사용자가 페이지에 정보를 입력하게 한다 — 컨트롤 순서를 CSS로 바꾸지 말고 HTML 순서와 화면 순서를 같게 둔다.",
  table: {
    head: ["정할 것", "출처의 지침"],
    rows: [
      ["필수·선택 표시", "대부분 필수면 선택 칸에만 (optional), 대부분 선택이면 필수 칸에만 (required) — 제품 안에서 일관되게 (카본)"],
      ["첫 초점", "폼을 보여 줄 때 첫 필수 칸에 초점 (카본)"],
      ["묶음", "주제가 같은 컨트롤은 fieldset + legend 하나로 묶는다 (USWDS)"],
      ["순서", "CSS로 순서를 바꾸지 않는다 — 화면 낭독기는 HTML 순서로 읽는다 (USWDS)"],
      ["오류 글", "확인 메시지는 입력칸과 맞춰 붙여 화면 확대 사용자도 바로 읽게 (USWDS)"],
    ],
  },
  usage: [
    "가입·로그인·서비스 신청·설정 바꾸기·설문·구매(카본의 예).",
    "보내기 버튼은 폼 끝에, 무엇을 하는지 말하는 이름으로(이 사전의 설명).",
  ],
  confusables: [
    { slug: "single-column-form", diff: "한 단 폼은 폼 칸을 한 줄로 세로로 쌓는 배치 방법이고, 폼은 칸·버튼·검증을 포함한 양식 전체다." },
    { slug: "fieldset", diff: "필드셋은 폼 안에서 같은 질문의 컨트롤을 묶는 작은 묶음이고, 폼은 그 묶음들과 보내기 버튼을 담은 전체다." },
    { slug: "error-summary", diff: "오류 요약은 보내기 뒤 폼 맨 위에 틀린 칸 목록을 모아 보이는 상자이고, 폼은 그것이 붙는 양식 전체다." },
  ],
  prompts: {
    ko: "회원가입 폼을 만들어 줘: <form>에 이름·이메일·비밀번호 칸(각각 보이는 label·autocomplete), 약관 동의 체크박스는 fieldset+legend로, 맨 아래 '가입하기' 제출 버튼. 대부분 필수라 선택 칸에만 '(선택)'을 붙이고, 제출 때 틀린 칸이 있으면 맨 위 오류 요약 + 칸 아래 오류 글.",
    en: "Build a sign-up form: a <form> with name, email and password fields (each with a visible label and autocomplete), the terms checkbox in a fieldset with legend, and a 'Sign up' submit button at the end. Most fields are required, so mark only optional ones '(optional)'; on submit, show an error summary at the top plus inline errors.",
    wrong: [
      { text: "입력칸 몇 개 놓아 줘", slug: "text-field", why: "칸만 놓이고 <form>·제출·검증이 빠질 수 있다. Enter로 보내고 오류를 알리는 양식 전체면 '폼'." },
      { text: "폼 레이아웃 만들어 줘", slug: "single-column-form", why: "칸을 어떻게 배치할지(한 단)만 정해진다. 검증·제출까지 원하면 '폼'." },
    ],
  },
  anatomy: {
    markup: ["<form> > (label + input)들 · fieldset/legend 묶음 · <button type=\"submit\">. 화면 순서 = HTML 순서(USWDS)."],
    aria: ["칸마다 보이는 label. 오류는 aria-describedby로 칸에 잇고 aria-invalid=\"true\"(이 사전의 설명). 폼에 이름이 있으면 form 랜드마크가 된다(이 사전의 설명)."],
    keyboard: ["Tab으로 칸을 차례로, 한 줄 입력칸에서 Enter는 제출(브라우저 기본). 처음 열면 첫 필수 칸에 초점(카본)."],
  },
  sources: [
    { title: "Carbon Design System — Forms pattern", url: "https://carbondesignsystem.com/patterns/forms-pattern/" },
    { title: "USWDS — Form", url: "https://designsystem.digital.gov/components/form/" },
  ],
};

export default term;
