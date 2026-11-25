import type { Term } from "../schema";

const term: Term = {
  slug: "spin",
  nameKo: "스핀(회전)",
  nameEn: "Spin / Rotate",
  category: "motion",
  subcategory: "feedback-motion",
  aliases: ["스핀", "회전", "회전 애니메이션", "빙글빙글", "spin", "rotate", "rotation", "animate-spin"],
  tagline: "같은 빠르기로 계속 돌아 '처리 중'을 알림",
  summary:
    "요소가 제자리에서 계속 도는 움직임. 애플 SF Symbols의 Rotate는 기호를 돌려 시각 표시로 쓰거나 실제 물체의 움직임을 흉내 내며, 작업이 진행 중일 때 돌아가는 것이 잘 되고 있음을 확인해 준다고 설명한다(선풍기처럼 날개만 도는 경우도 있다). 테일윈드 CSS의 animate-spin은 로딩 표시 같은 요소에 일정한 빠르기(linear)의 회전을 건다(1초에 한 바퀴, 무한 반복). 이 항목은 움직임의 이름이고, 그렇게 도는 '처리 중' 부품은 스피너다.",
  usage: [
    "버튼 안 '처리 중…' 아이콘, 새로고침 아이콘, 불러오는 중 표시(테일윈드 예: 비활성 버튼 안의 도는 아이콘과 'Processing…' 글).",
    "곡선은 linear — 플루언트 2는 리니어를 회전처럼 일정한 빠르기가 필요한 곳에만 쓰라고 한다.",
    "끝을 모르는 기다림에 쓴다. 닐슨 노먼 그룹은 도는 표시(스피너)가 얼마나 기다려야 하는지는 알려 주지 않아 대략 2~10초 기다림에 맞다고 한다.",
  ],
  confusables: [
    { slug: "spinner", diff: "스피너는 '처리 중'을 알리는 부품(도는 원 + 알림 글)이고, 스핀은 도는 움직임 자체다. 새로고침 아이콘이 한 번 도는 것처럼 스피너가 아닌 곳에도 스핀을 쓴다." },
  ],
  prompts: {
    ko: "저장 버튼을 누르면 버튼 안 아이콘이 스핀하게 해 줘. transform: rotate 0→360deg, 1초, linear, 무한 반복. 버튼은 비활성으로 바꾸고 '저장 중…' 글을 role=\"status\"로 알리기. 움직임 줄이기 설정이면 돌지 않고 글만.",
    en: "When Save is pressed, spin the icon inside the button: transform rotate 0→360deg, 1s, linear, infinite. Disable the button and announce 'Saving…' via role=\"status\". Under prefers-reduced-motion show the text without spinning.",
    wrong: [
      { text: "로딩 넣어 줘", slug: "spinner", why: "화면 가운데 큰 스피너 부품이 통째로 나온다. 버튼 안 아이콘만 돌리려면 '아이콘 스핀(linear 회전)'이라고 말한다." },
      { text: "아이콘이 부드럽게 돌게", slug: "ease-in-out", why: "ease-in-out을 붙이면 바퀴마다 느려졌다 빨라져 끊겨 보인다. 계속 도는 것은 linear." },
    ],
  },
  anatomy: {
    markup: [
      "@keyframes spin { to { transform: rotate(360deg) } } + animation: spin 1s linear infinite (테일윈드 CSS의 animate-spin 값).",
      "MDN: rotate 속성은 transform과 따로 회전만 정할 수 있다(예: rotate: 0.25turn) — transform 함수 순서를 외우지 않아도 된다.",
    ],
    aria: [
      "도는 아이콘은 aria-hidden. 진행 중이라는 뜻은 글(role=\"status\")로 알린다(이 사전의 설명).",
      "테일윈드 예처럼 motion-safe:animate-spin으로 움직임 줄이기 설정이 없을 때만 돌린다. 저절로 시작해 5초 넘게 계속 돌면 WCAG 2.2.2(멈춤·정지·숨기기)를 함께 본다 — 그 주석은 미리 불러오는 단계처럼 그동안 누구도 조작할 수 없고 진행을 보이지 않으면 멈췄다고 오해할 수 있는 경우의 애니메이션은 필수로 볼 수 있다고 적는다.",
    ],
    keyboard: ["키 조작은 없다. 이 사전의 체험은 계속 움직이므로 '멈춤' 버튼이 있고, 움직임 줄이기 설정이면 저절로 시작하지 않는다."],
  },
  sources: [
    { title: "Apple Human Interface Guidelines — SF Symbols (Animations: Rotate)", url: "https://developer.apple.com/design/human-interface-guidelines/sf-symbols" },
    { title: "Tailwind CSS — animation (animate-spin)", url: "https://tailwindcss.com/docs/animation" },
    { title: "Fluent 2 — Motion (Linear easing)", url: "https://fluent2.microsoft.design/motion" },
    { title: "MDN — rotate", url: "https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/rotate" },
    { title: "Nielsen Norman Group — Skeleton Screens 101", url: "https://www.nngroup.com/articles/skeleton-screens/" },
  ],
};

export default term;
