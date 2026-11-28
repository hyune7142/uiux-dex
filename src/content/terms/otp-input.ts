import type { Term } from "../schema";

const term: Term = {
  slug: "otp-input",
  nameKo: "인증번호 입력",
  nameEn: "OTP / PIN input",
  category: "components",
  subcategory: "input",
  aliases: ["인증번호 입력칸", "인증 코드 입력", "OTP 입력", "PIN 입력", "핀 입력", "핀 번호", "일회용 비밀번호", "보안 코드 입력", "칸 나뉜 숫자 입력", "OTP input", "PIN input", "one-time code", "verification code input", "pin code"],
  tagline: "받은 숫자 몇 자리를 칸마다 한 자씩 넣는 입력",
  summary:
    "문자·메일로 받은 4~6자리 숫자를 넣는 입력. 칸이 한 자리씩 나뉘어 보여 몇 자리인지 바로 알고, 치면 다음 칸으로 넘어가고, 다 차면 저절로 확인한다. 휴대폰이 문자에서 번호를 찾아 자동 채우기(autocomplete=\"one-time-code\")를 할 수 있게 하고, 붙여넣기 한 번으로 모든 칸이 차야 한다.",
  usage: [
    "휴대폰·메일 본인 확인, 2단계 로그인, 결제 PIN.",
    "속은 입력 하나로 두고 칸 모양만 나눠 그리면 붙여넣기·자동 채우기·지우기가 저절로 된다.",
    "다시 보내기 버튼과 남은 시간(3:00)을 함께 둔다. 시간이 짧으면 늘릴 방법을 준다(WCAG 2.2.1).",
  ],
  confusables: [
    { slug: "password-input", diff: "비밀번호는 사용자가 정한 긴 글자를 한 칸에 가려서 넣는다. 인증번호는 받은 짧은 숫자를 칸마다 한 자씩 넣고, 보통 가리지 않는다." },
    { slug: "date-input", diff: "날짜 입력도 칸이 나뉘지만 연·월·일이라는 뜻이 다른 칸이다. 인증번호 칸은 모두 같은 숫자 한 자리이고 한 덩어리 값이다." },
    { slug: "two-factor-auth", diff: "2단계 인증 화면은 코드 칸과 보낸 곳 안내·다시 받기·다른 방법 고르기를 담은 단계이고, 인증번호 입력은 그 안의 칸(부품)이다." },
  ],
  prompts: {
    ko: "본인 확인 화면에 6자리 인증번호 입력을 만들어 줘. 속은 <input inputmode=\"numeric\" autocomplete=\"one-time-code\" maxlength=\"6\"> 하나로 두고 칸 6개 모양으로 그려, 숫자를 치면 다음 칸이 강조되고 붙여넣기 한 번에 다 차게. 6자리가 차면 바로 확인하고, 틀리면 칸을 비우고 오류를 알려 줘.",
    en: "Add a 6-digit verification code input: one <input inputmode=\"numeric\" autocomplete=\"one-time-code\" maxlength=\"6\"> drawn as six boxes, highlighting the next box as digits are typed and filling all boxes on a single paste. Verify automatically when six digits are in; on failure clear it and announce the error.",
    wrong: [
      { text: "인증번호 비밀번호 칸 넣어 줘", slug: "password-input", why: "●로 가려진 긴 칸이 나와 몇 자리 남았는지 모르고 문자 자동 채우기도 안 된다." },
      { text: "숫자 칸 6개 만들어 줘", why: "진짜 input 6개가 나와 붙여넣기가 첫 칸에만 들어가고 화면 낭독기가 칸마다 따로 읽는다. 하나의 입력을 칸 모양으로 그리라고 말한다." },
    ],
  },
  anatomy: {
    markup: ["<label> + <input inputmode=\"numeric\" autocomplete=\"one-time-code\" maxlength pattern=\"\\d*\"> 하나. 칸 모양은 그 위에 그리는 장식(aria-hidden).", "다시 보내기 버튼, 남은 시간."],
    aria: ["라벨에 자릿수를 적는다('인증번호 6자리').", "확인 결과·오류는 role=\"status\"/aria-describedby로 알린다."],
    keyboard: ["숫자 입력: 다음 칸으로. Backspace: 앞 칸 지우기. ⌘V/Ctrl+V: 한 번에 채우기."],
  },
  sources: [
    { title: "MDN — HTML autocomplete (one-time-code)", url: "https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Attributes/autocomplete" },
    { title: "web.dev — SMS OTP form best practices", url: "https://web.dev/articles/sms-otp-form" },
    { title: "WCAG 2.2 — Understanding 3.3.8 Accessible Authentication (Minimum)", url: "https://www.w3.org/WAI/WCAG22/Understanding/accessible-authentication-minimum" },
  ],
};

export default term;
