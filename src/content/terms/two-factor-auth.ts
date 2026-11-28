import type { Term } from "../schema";

const term: Term = {
  slug: "two-factor-auth",
  nameKo: "2단계 인증 화면",
  nameEn: "Two-factor authentication",
  category: "layout-patterns",
  subcategory: "flow",
  aliases: ["2단계 인증", "이중 인증", "다중 인증", "추가 인증", "2차 인증", "2FA", "MFA", "two-factor authentication", "multi-factor authentication", "security code screen", "verification step"],
  tagline: "비밀번호 다음에 코드 같은 두 번째 증명을 한 번 더 받는 단계",
  summary:
    "비밀번호 하나로 끝내지 않고 문자 코드·백업 코드 같은 두 번째 증명을 한 번 더 받는 로그인 단계. 카본: 다중 인증(MFA)은 신원을 확인하려고 둘 이상의 증명을 요구한다 — 흔히 비밀번호 + 문자(SMS) 코드나 백업 코드(단 카본은 통합 지침이 아직 없다고 밝힌다). 패턴플라이: 비밀번호를 확인한 뒤 인증 코드·SMS 코드·백업 코드 같은 추가 방법을 받고, 다른 확인 방법을 고르게 할 수 있다. GOV.UK: 로그인하거나 비밀번호 바꾸기처럼 위험이 큰 일을 할 때 보안 코드를 입력하게 한다.",
  usage: [
    "로그인 직후, 또는 비밀번호 바꾸기·출금처럼 위험이 큰 일 바로 전(GOV.UK).",
    "어디로 코드를 보냈는지 알리고('문자로 보안 코드를 보냈어요'), '문자를 못 받았나요?' 링크로 다시 받을 길을 둔다(GOV.UK 예제).",
    "이 방법을 못 쓸 때 다른 확인 방법(백업 코드 등)을 고르는 링크를 둔다(패턴플라이 'More verification options').",
    "애플 HIG도 보안을 높이려면 2단계 인증을 요구하라고 한다.",
  ],
  confusables: [
    { slug: "login-screen", diff: "로그인 화면은 아이디·비밀번호를 받는 첫 단계이고, 2단계 인증 화면은 그다음 두 번째 증명을 받는 단계다." },
    { slug: "otp-input", diff: "인증번호 입력은 코드를 넣는 칸(부품)이고, 2단계 인증 화면은 그 칸과 안내·다시 받기·다른 방법 고르기를 담은 단계다." },
  ],
  prompts: {
    ko: "로그인 뒤 2단계 인증 화면을 만들어 줘: 제목 '보안 코드 입력', 안내 '010-****-1234로 문자를 보냈어요', 숫자 6자리 칸 하나(autocomplete=\"one-time-code\", inputmode=\"numeric\"), 확인 버튼, '문자를 못 받았나요?'와 '다른 방법으로 확인' 링크.",
    en: "Build a two-factor authentication step after login: heading 'Enter security code', text 'We sent a text to 010-****-1234', one 6-digit field (autocomplete=\"one-time-code\", inputmode=\"numeric\"), a Confirm button, and links 'Didn't get a text?' and 'Use another method'.",
    wrong: [
      { text: "OTP 칸 6개 만들어 줘", slug: "otp-input", why: "칸 모양만 나오고 어디로 보냈는지·다시 받기·다른 방법 같은 단계 안내가 빠진다. 화면 단계 전체면 '2단계 인증 화면'." },
      { text: "로그인 화면 만들어 줘", slug: "login-screen", why: "아이디·비밀번호 첫 단계만 나온다. 두 번째 증명 단계는 따로 말한다." },
    ],
  },
  anatomy: {
    markup: ["<h1> + 보낸 곳 안내 <p> + <label>보안 코드</label><input autocomplete=\"one-time-code\" inputmode=\"numeric\">(GOV.UK 예제) + 확인 버튼 + 다시 받기·다른 방법 링크."],
    aria: ["코드가 틀리면 칸 아래 오류 글을 aria-describedby로 잇고 aria-invalid=\"true\"(이 사전의 설명)."],
    keyboard: ["화면이 열리면 초점을 코드 칸에, Enter로 확인한다(이 사전의 설명)."],
  },
  sources: [
    { title: "Carbon Design System — Login pattern (Multi-factor authentication)", url: "https://carbondesignsystem.com/patterns/login-pattern/" },
    { title: "PatternFly — Login page design guidelines (Multi-factor login)", url: "https://www.patternfly.org/components/login-page/design-guidelines" },
    { title: "GOV.UK Design System — Confirm a phone number", url: "https://design-system.service.gov.uk/patterns/confirm-a-phone-number/" },
    { title: "Apple HIG — Managing accounts", url: "https://developer.apple.com/design/human-interface-guidelines/managing-accounts" },
  ],
};

export default term;
