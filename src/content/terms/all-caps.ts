import type { Term } from "../schema";

const term: Term = {
  slug: "all-caps",
  nameKo: "대문자 글자 (올캡스)",
  nameEn: "All caps",
  category: "style",
  subcategory: "typography",
  aliases: ["대문자 글자", "올캡스", "전부 대문자", "대문자로만", "스몰캡", "작은 대문자", "all caps", "uppercase", "text-transform uppercase", "small caps", "font-variant-caps"],
  tagline: "모든 글자를 대문자로 — 한 줄 미만에만",
  summary:
    "영문 등 라틴 문자를 모두 대문자로 쓰는 것. Butterick's Practical Typography는 '한 줄 미만이면 괜찮다'며, 보통 본문 크기에서 대문자는 소문자보다 읽기 어렵다 — 소문자를 더 많이 읽어 익숙하고, 소문자는 높고 낮고 내려가는 모양이 단어 윤곽을 만드는데 대문자는 네모난 윤곽이 된다 — 고 설명한다. 한 줄 미만 제목·머리말·꼬리말·캡션·이름표에는 알맞고, 늘 자간을 더하고 커닝을 켜라고 한다. 애틀래시안은 가독성(readability)·접근성·현지화 때문에 약어가 아니면 모두 대문자를 피하라고 하고, 플루언트도 '읽기 어려우니 주의를 끌려고 모두 대문자를 쓰지 말라'고 한다. 한글에는 대소문자가 없어 해당하지 않는다(이 사전의 설명).",
  kinds: {
    parent: "대문자 쓰기",
    children: [
      { name: "올캡스 (text-transform: uppercase)", note: "모든 글자를 대문자로 보이게 — 글은 그대로 두고 모양만(Butterick·MDN)" },
      { name: "스몰캡 (font-variant-caps: small-caps)", note: "Butterick: 소문자와 어울리게 만든 낮은 대문자 — 진짜 스몰캡을 쓰고 가짜는 피하라" },
    ],
  },
  usage: [
    "한 줄 미만의 제목·머리말·꼬리말·캡션·이름표(Butterick)와 영문 약어(애틀래시안: ID 같은 약어에는 써도 되고, 낱말 전체에는 쓰지 마라)에만 쓴다. 버튼 문구는 두 출처 어디에도 따로 없다 — 판단은 이 사전의 설명.",
    "Butterick: 대문자에는 늘 5~12% 자간을 더한다 — 자간 항목.",
    "문단 전체를 대문자로 하지 않는다 — Butterick: 강조하려면 선·테두리, '중요' 제목, 더 큰 크기가 낫다.",
  ],
  confusables: [
    { slug: "letter-spacing", diff: "자간은 모든 글자 사이를 벌리는 값이고, 올캡스는 글자를 대문자로 바꾸는 것이다. Butterick은 대문자에 늘 자간을 더하라고 해 둘을 함께 쓴다." },
  ],
  prompts: {
    ko: "영문 섹션 라벨(NEW, BEST)만 text-transform: uppercase에 letter-spacing 0.08em으로 해 줘. 문장·버튼 문구는 대문자로 바꾸지 말고, HTML 글은 원래 대소문자 그대로 둬.",
    en: "Apply text-transform: uppercase with letter-spacing: 0.08em only to English section labels (NEW, BEST). Don't capitalize sentences or button copy, and keep the original casing in the HTML.",
    wrong: [
      { text: "공지 문단 전체를 대문자로 해서 강조해 줘", why: "Butterick: 대문자 문단은 읽기 아주 어려워 오히려 건너뛰게 된다. MDN: 긴 대문자 글은 난독증이 있는 사람이 읽기 어렵다." },
      { text: "HTML에 대문자로 직접 써 줘", why: "Butterick은 caps lock으로 치지 말고 대문자 서식을 적용하라고 한다 — CSS text-transform이면 원문은 그대로라 바꾸기 쉽다." },
    ],
  },
  anatomy: {
    markup: ["text-transform: uppercase; (MDN) / font-variant-caps: small-caps; — 글자 자체는 그대로, 모양만 바뀐다."],
    aria: ["MDN: uppercase로 만든 큰 글 덩어리는 난독증 같은 인지적 어려움이 있는 사람이 읽기 어려울 수 있다. 애틀래시안도 접근성을 이유로 든다."],
    keyboard: ["글자 모양이라 키보드 동작은 바뀌지 않는다."],
  },
  sources: [
    { title: "Butterick's Practical Typography — All caps", url: "https://practicaltypography.com/all-caps.html" },
    { title: "Butterick's Practical Typography — Small caps", url: "https://practicaltypography.com/small-caps.html" },
    { title: "Atlassian Design — Applying typography (All caps)", url: "https://atlassian.design/foundations/typography/applying-typography" },
    { title: "Fluent 2 — Typography (Casing)", url: "https://fluent2.microsoft.design/typography" },
    { title: "MDN — text-transform", url: "https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/text-transform" },
  ],
};

export default term;
