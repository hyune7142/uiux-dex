import type { Term } from "../schema";

const term: Term = {
  slug: "step-easing",
  nameKo: "스텝 이징(계단식)",
  nameEn: "Step easing / steps()",
  category: "motion",
  subcategory: "easing",
  aliases: ["스텝 이징", "스텝", "계단식 이징", "계단 함수", "뚝뚝 끊기는 움직임", "steps()", "step easing", "step-start", "step-end", "jump-start", "jump-end"],
  tagline: "매끄럽게 잇지 않고 같은 간격의 칸으로 뚝뚝 건너뛰기",
  summary:
    "움직임 시간을 같은 길이의 칸(구간) 몇 개로 나눠, 매끄럽게 잇지 않고 칸마다 다음 값으로 건너뛰게 하는 곡선(MDN·W3C 명세). steps(칸 수, 건너뛰는 때)로 쓴다. 건너뛰는 때: jump-start(시작하는 순간 첫 칸), jump-end(끝나는 순간 마지막 칸, 생략하면 이것 = end), jump-none(처음·끝에는 안 건너뜀), jump-both(처음·끝 모두). step-start는 steps(1, jump-start), step-end는 steps(1, jump-end)다. W3C 명세는 칸이 나뉜 바퀴가 늘 같은 자리에 칸이 보이도록 도는 예를 든다.",
  usage: [
    "web.dev는 steps로 '끊어진 단계로 바뀌는' 전환을 만들 수 있지만, 자연스러운 움직임에는 ease-in·ease-out 같은 키워드가 더 쓸모 있다고 한다.",
    "이 사전의 설명: 한 칸씩 끊겨야 맞는 움직임 — 글자가 한 자씩 나타나는 타이핑 효과, 그림을 한 장씩 바꾸는 애니메이션 — 에 쓴다.",
    "키프레임이 여러 구간이면 칸 수는 구간마다 적용된다. 구간 3개에 steps(2)면 모두 6칸(MDN).",
  ],
  confusables: [
    { slug: "typing-effect", diff: "타이핑 효과는 글자가 한 자씩 써지는 효과 이름이고, 스텝 이징은 그런 '한 칸씩 건너뛰기'를 시간에 거는 곡선이다. 글자 수만큼 steps(글자 수)를 주면 한 자씩 나타난다 — 이 사전의 설명." },
  ],
  prompts: {
    ko: "시계 초침이 1초마다 한 칸씩 뚝뚝 움직이게 해 줘. rotate 0→360deg, 60초, 이징은 steps(60, end)(매끄럽게 돌지 않고 60칸으로 건너뜀).",
    en: "Make the second hand tick once per second: rotate 0→360deg over 60s with steps(60, end), jumping in 60 discrete steps instead of rotating smoothly.",
    wrong: [
      { text: "초침이 부드럽게 돌게", slug: "linear", why: "같은 빠르기로 매끄럽게 도는 linear가 나온다. 칸마다 건너뛰려면 'steps(칸 수)'를 말한다." },
      { text: "글자가 타닥타닥 나오게", slug: "typing-effect", why: "타이핑 효과라는 결과는 정해지지만 한 자씩 끊는 방법은 빠진다. CSS로 만들면 'steps(글자 수)'까지 말한다." },
    ],
  },
  anatomy: {
    markup: [
      "CSS: animation: tick 60s steps(60, end) infinite. 건너뛰는 때를 빼면 end로 본다.",
      "자바스크립트: element.animate(frames, { duration: 2400, easing: \"steps(4, jump-start)\" }).",
    ],
    aria: ["곡선 자체에는 ARIA가 없다."],
    keyboard: ["키 조작은 없다. 이 사전의 체험은 선택 상자로 칸 수·건너뛰는 때를 고르면 계단 그림이 바뀌고 공이 칸마다 건너뛴다."],
  },
  sources: [
    { title: "MDN — steps()", url: "https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Values/easing-function/steps" },
    { title: "MDN — <easing-function>", url: "https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Values/easing-function" },
    { title: "W3C — CSS Easing Functions Level 1 (§2.3 Step easing functions)", url: "https://www.w3.org/TR/css-easing-1/#step-easing-functions" },
    { title: "web.dev — The basics of easing", url: "https://web.dev/articles/the-basics-of-easing" },
  ],
};

export default term;
