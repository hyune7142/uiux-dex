import type { Term } from "../schema";

const term: Term = {
  slug: "framing-effect",
  nameKo: "프레이밍 효과",
  nameEn: "Framing effect",
  category: "ux-principles",
  subcategory: "cognitive-bias",
  aliases: ["프레이밍", "틀 짓기 효과", "구성 효과", "framing", "framing effect", "같은 말 다르게 하기", "이득 손실 표현"],
  tagline: "같은 사실도 어떻게 말하느냐에 따라 선택이 바뀌는 현상",
  summary:
    "내용은 같아도 이득으로 말하느냐 손실로 말하느냐(살린다 / 죽는다, 75% 살코기 / 25% 지방)에 따라 사람들의 선택이 달라지는 인지 편향. 트버스키와 카너먼(Tversky & Kahneman, 1981, Science)이 정리했다.",
  usage: [
    "원전 실험(아시아 질병 문제): 600명의 목숨이 걸린 질병 대책을 고를 때 '200명을 살린다'고 하면 72%가 그 확실한 방안을 골랐고, 같은 결과를 '400명이 죽는다'고 하면 22%만 골랐다(Tversky & Kahneman, 1981).",
    "속성 프레이밍: 같은 고기를 '75% 살코기'라고 하면 '25% 지방'보다 더 좋게 평가했다(Levin & Gaeth, 1988). 화면에서는 '만족 95%'와 '불만 5%', '무료 체험 끝나면 결제'와 '7일 동안 무료' 같은 문구가 같은 일을 한다.",
    "안내·오류·요금 문구는 사용자를 겁주거나 속이지 않는 쪽으로 틀을 고른다. '구독을 취소하면 혜택을 잃습니다'처럼 손실로 붙잡는 문구를 남용하면 다크 패턴이 된다.",
  ],
  confusables: [
    { slug: "anchoring", diff: "앵커링은 먼저 본 숫자가 뒤의 어림을 끌어당기는 것이고, 프레이밍은 같은 사실의 말하는 방식(이득·손실)이 선택을 바꾸는 것이다." },
    { slug: "loss-aversion", diff: "손실 회피는 손실이 같은 크기의 이득보다 무겁게 느껴지는 마음 자체이고, 프레이밍 효과는 같은 사실을 이득·손실 중 어느 틀로 말하느냐에 따라 선택이 바뀌는 것이다. 손실 틀이 더 강하게 먹히는 이유가 손실 회피다." },
    { slug: "priming", diff: "점화 효과는 앞서 본 다른 자극이 뒤의 반응에 영향을 주는 것이고, 프레이밍 효과는 같은 내용의 표현 방식이 선택을 바꾸는 것이다. 이 사전의 설명." },
    { slug: "trick-wording", diff: "헷갈리는 문구는 이중 부정·모호한 말로 사실 자체를 잘못 알게 하는 다크 패턴이다. 프레이밍 효과는 같은 사실을 어떤 틀로 말하느냐의 문제다 — 이 사전의 설명." },
  ],
  prompts: {
    ko: "백업 설정 안내 문구를 이득 프레임으로 바꿔 줘. '백업하지 않으면 사진을 잃을 수 있어요' 대신 '백업을 켜면 휴대폰을 잃어도 사진이 남아요'처럼. 겁주는 손실 문구, 끄기 버튼을 깎아내리는 문구('아니요, 사진을 잃을래요')는 쓰지 마.",
    en: "Rewrite the backup prompt with a gain frame: instead of 'If you don't back up, you may lose your photos', say 'Turn on backup and your photos stay safe even if you lose your phone.' Avoid fear-based loss wording and shaming decline buttons like 'No, I'll lose my photos.'",
    wrong: [
      { text: "정가를 먼저 보여 줘서 싸 보이게", slug: "anchoring", why: "기준 숫자를 먼저 보여 주는 앵커링이다. 프레이밍은 같은 사실의 표현을 바꾼다." },
      { text: "거절 버튼을 '아니요, 혜택 안 받을래요'로", why: "거절을 부끄럽게 만드는 문구(컨펌셰이밍)로 속임수 설계가 된다." },
    ],
  },
  anatomy: {
    markup: ["UI 구성 요소가 아니라 판단 원리다. 화면에서는 문구·숫자 표현(%, 개수, 이득/손실)과 버튼 이름으로 나타난다.", "비교가 필요한 숫자는 두 틀을 함께 보여 준다(예: '성공 90% · 실패 10%')."],
    aria: ["색(초록·빨강)만으로 좋고 나쁨을 틀 짓지 않고 글로도 말한다(WCAG 1.4.1).", "버튼 이름은 하는 일을 그대로 말한다 — 감정을 건드리는 이름은 화면 낭독기 사용자에게도 똑같이 압박이 된다."],
    keyboard: ["키 조작은 없다. 동의·거절 버튼은 같은 크기·같은 Tab 순서 무게로 둔다."],
  },
  sources: [
    { title: "Tversky & Kahneman (1981) — The Framing of Decisions and the Psychology of Choice, Science 211 (JSTOR)", url: "https://www.jstor.org/stable/1685855" },
    { title: "Nielsen Norman Group — Prospect Theory and Loss Aversion", url: "https://www.nngroup.com/articles/prospect-theory/" },
    { title: "The Decision Lab — Framing effect", url: "https://thedecisionlab.com/biases/framing-effect" },
  ],
};

export default term;
