import type { Term } from "../schema";

const term: Term = {
  slug: "password-input",
  nameKo: "비밀번호 입력",
  nameEn: "Password input",
  category: "components",
  subcategory: "input",
  aliases: ["비밀번호 입력칸", "비번 입력", "패스워드 입력", "비밀번호 보기", "비밀번호 표시 버튼", "눈 아이콘 비밀번호", "password input", "password field", "show password", "reveal password"],
  tagline: "가려서 받고, 버튼으로 잠깐 보여 주는 칸",
  summary:
    "친 글자를 ●로 가려 받는 비밀번호 칸. 잘못 친 글자를 확인할 수 있게 '보기' 버튼을 붙여 누르면 글자로 보이고 다시 누르면 가린다. 붙여넣기와 비밀번호 관리자의 자동 채우기를 막지 않는 것이 요즘 기준이다(WCAG 3.3.8).",
  usage: [
    "로그인·가입·비밀번호 바꾸기 화면.",
    "'보기' 버튼을 붙이면 '비밀번호 확인' 칸을 따로 두지 않아도 된다.",
    "붙여넣기를 막지 말고 autocomplete=\"current-password\"(로그인)·\"new-password\"(가입)로 관리자가 채우게 한다.",
  ],
  confusables: [
    { slug: "text-field", diff: "텍스트 필드는 친 글자가 그대로 보인다. 비밀번호 입력은 기본으로 가리고, 보기 버튼으로 잠깐 드러낸다." },
    { slug: "otp-input", diff: "인증번호 입력은 문자로 받은 짧은 숫자를 칸마다 한 자씩 넣고 다 차면 바로 확인한다. 비밀번호는 사용자가 정한 긴 글자를 칸 하나에 가려서 넣는다." },
    { slug: "login-screen", diff: "로그인 화면은 비밀번호 칸과 아이디 칸·비밀번호 찾기·계정 만들기 링크를 담은 화면 전체다. 비밀번호 입력은 그 안의 칸 하나다." },
    { slug: "password-reset", diff: "비밀번호 재설정 흐름은 요청·링크 받기·새 비밀번호까지 여러 화면이고, 비밀번호 입력은 칸 하나다." },
  ],
  prompts: {
    ko: "로그인 폼의 비밀번호 칸을 만들어 줘. <input type=\"password\" autocomplete=\"current-password\">에 <label>, 오른쪽에 '보기' 버튼을 붙여 누르면 type=\"text\"로 바뀌고 버튼 글자가 '숨기기'가 되며, 바뀐 상태를 role=\"status\"로 알려 줘. 붙여넣기는 막지 마.",
    en: "Build the login password field: <input type=\"password\" autocomplete=\"current-password\"> with a <label> and a 'Show' button on the right that switches the type to text, relabels itself 'Hide' and announces the change via role=\"status\". Do not block paste.",
    wrong: [
      { text: "비밀번호 입력칸 만들어 줘", slug: "text-field", why: "보기 버튼 없이 가리기만 하거나, 거꾸로 글자가 그대로 보이는 칸이 나올 수 있다. '보기/숨기기 버튼이 있는 비밀번호 입력'까지 말한다." },
      { text: "비밀번호 확인 칸 하나 더 넣어 줘", why: "같은 걸 두 번 치게 해 귀찮기만 하다. 보기 버튼이 있으면 확인 칸 없이 바로 눈으로 확인한다." },
    ],
  },
  anatomy: {
    markup: ["<label for> + <input type=\"password\" autocomplete> + 옆에 <button type=\"button\">보기</button>.", "보기를 누르면 input type을 text로 바꾸고, 제출할 때는 다시 password로."],
    aria: ["보기 버튼은 글자를 '보기'↔'숨기기'로 바꾸고 바뀐 상태를 알린다(aria-pressed를 쓰면 글자는 그대로 둔다).", "비밀번호 규칙(8자 이상 등)은 aria-describedby로 칸과 잇는다."],
    keyboard: ["Tab: 칸 → 보기 버튼. Space/Enter: 보기·숨기기 바꾸기(초점은 버튼에 남음)."],
  },
  sources: [
    { title: "MDN — <input type=\"password\">", url: "https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/input/password" },
    { title: "GOV.UK Design System — Password input", url: "https://design-system.service.gov.uk/components/password-input/" },
    { title: "WCAG 2.2 — Understanding 3.3.8 Accessible Authentication (Minimum)", url: "https://www.w3.org/WAI/WCAG22/Understanding/accessible-authentication-minimum" },
  ],
};

export default term;
