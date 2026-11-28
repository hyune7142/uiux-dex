import type { Term } from "../schema";

const term: Term = {
  slug: "password-reset",
  nameKo: "비밀번호 재설정 흐름",
  nameEn: "Password reset",
  category: "layout-patterns",
  subcategory: "flow",
  aliases: ["비밀번호 찾기", "비밀번호 재설정", "비번 찾기", "비밀번호 초기화", "비밀번호를 잊으셨나요", "forgot password", "password reset", "reset password", "password recovery", "account recovery"],
  tagline: "잊은 비밀번호를 링크·코드로 새로 정하게 하는 단계들",
  summary:
    "비밀번호를 잊은 사람이 등록한 메일·전화로 받은 링크나 코드로 새 비밀번호를 정하는 흐름. GOV.UK: 비밀번호를 잊은 사용자에게는 재설정을 시작하는 링크나 코드를 보내고, 비밀번호 재설정 질문과 비밀번호 힌트는 피한다 — 메일은 안전한 통로가 아니므로 비밀번호를 메일로 보내지 않는다. OWASP: 비밀번호 찾기 서비스는 사용자가 재설정을 요청하게 하며, 있는 계정과 없는 계정에 같은 메시지를 같은 시간 안에 돌려준다. 카본·패턴플라이 로그인 화면의 '비밀번호 찾기' 링크가 이 흐름의 입구다.",
  table: {
    head: ["단계", "할 일 (출처)"],
    rows: [
      ["1. 요청", "메일·전화 입력 → 계정이 있든 없든 같은 안내('보냈어요')(OWASP)"],
      ["2. 받기", "기한이 있는 재설정 링크나 코드를 등록한 메일·전화로(GOV.UK). 한 번만 쓰고 기한이 지나면 무효(OWASP)"],
      ["3. 새 비밀번호", "새 비밀번호 입력 → 바뀌었다고 메일로 알림 — 다른 사람이 시작했을 수도 있으니(GOV.UK)"],
    ],
  },
  usage: [
    "로그인 화면 비밀번호 칸 근처의 '비밀번호를 잊으셨나요?' 링크에서 시작한다(카본·패턴플라이).",
    "보안 질문('어머니의 결혼 전 성')·비밀번호 힌트는 쓰지 않는다(GOV.UK).",
    "'그 메일로 가입한 계정이 없어요' 같은 말로 계정이 있는지 알려 주지 않는다(OWASP).",
  ],
  confusables: [
    { slug: "login-screen", diff: "로그인 화면은 알고 있는 비밀번호로 들어가는 곳이고, 비밀번호 재설정 흐름은 잊었을 때 거기서 빠져나가 새로 정하는 단계들이다." },
    { slug: "password-input", diff: "비밀번호 입력은 칸 하나(보기/숨기기 포함)이고, 비밀번호 재설정 흐름은 요청·링크 받기·새 비밀번호까지 여러 화면이다." },
  ],
  prompts: {
    ko: "비밀번호 재설정 흐름을 만들어 줘: ① 이메일 입력 → 계정이 있든 없든 '입력한 주소로 재설정 링크를 보냈어요(30분 동안 유효)'만 보여 주기 ② 링크로 들어오면 새 비밀번호 입력 ③ 바뀌면 로그인 화면으로 보내고 '비밀번호가 바뀌었어요' 메일. 보안 질문은 쓰지 마.",
    en: "Build a password reset flow: (1) email entry, always showing 'If an account exists, we sent a reset link (valid 30 minutes)' whether or not it exists; (2) the link opens a new-password form; (3) on success, go to login and send a 'your password was changed' email. No security questions.",
    wrong: [
      { text: "비밀번호를 메일로 보내 줘", why: "GOV.UK: 메일은 안전한 통로가 아니어서 비밀번호를 메일로 보내지 않는다. 기한 있는 재설정 링크·코드를 보낸다." },
      { text: "가입한 메일이 아니면 '없는 계정'이라고 알려 줘", why: "OWASP: 있는 계정과 없는 계정에 같은 메시지를 돌려줘야 계정을 캐낼 수 없다." },
    ],
  },
  anatomy: {
    markup: ["1단계 <form>: <label>이메일</label><input type=\"email\" autocomplete=\"email\">. 3단계: <input type=\"password\" autocomplete=\"new-password\">(이 사전의 설명)."],
    aria: ["'보냈어요' 안내는 다음 화면 제목이나 role=\"status\"로 알린다(이 사전의 설명)."],
    keyboard: ["각 단계는 Enter로 제출되는 폼. 새 화면이 열리면 제목으로 초점을 옮긴다(이 사전의 설명)."],
  },
  sources: [
    { title: "GOV.UK Design System — Ask users for passwords", url: "https://design-system.service.gov.uk/patterns/passwords/" },
    { title: "OWASP Cheat Sheet Series — Forgot Password", url: "https://cheatsheetseries.owasp.org/cheatsheets/Forgot_Password_Cheat_Sheet.html" },
    { title: "Carbon Design System — Login pattern", url: "https://carbondesignsystem.com/patterns/login-pattern/" },
    { title: "PatternFly — Login page design guidelines", url: "https://www.patternfly.org/components/login-page/design-guidelines" },
  ],
};

export default term;
