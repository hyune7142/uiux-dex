import type { Term } from "../schema";

const term: Term = {
  slug: "drop-cap",
  nameKo: "드롭 캡",
  nameEn: "Drop cap",
  category: "style",
  subcategory: "typography",
  aliases: ["드롭 캡", "첫 글자 크게", "머리글자 크게", "이니셜 레터", "drop cap", "drop caps", "initial letter", "initial-letter", "raised cap", "::first-letter"],
  tagline: "문단 첫 글자를 여러 줄 높이로 크게",
  summary:
    "문단의 첫 글자를 크게 키워 몇 줄에 걸쳐 내려앉히는 장식. MDN은 initial-letter 속성이 '내려앉은(dropped)·올라선(raised)·가라앉은(sunken) 첫 글자의 크기와 내려앉는 정도를 정한다'고 하고, ::first-letter 가상 요소 등에 적용된다고 쓴다. CSS-Tricks는 이 속성이 '글자가 차지할 줄 수'를 정하며, 뉴스 사이트에서 첫 문단의 첫 글자를 크게 하는 모습을 예로 들고 Drop Cap·Raised Cap·Block Cap을 보여 준다. MDN은 아직 주요 브라우저 일부에서 동작하지 않는 기능(Baseline 아님)이라고 표시한다.",
  kinds: {
    parent: "첫 글자 모양 (CSS-Tricks)",
    children: [
      { name: "드롭 캡 (Drop Cap)", note: "여러 줄 아래로 내려앉는다 — 가장 익숙한 쓰임" },
      { name: "레이즈드 캡 (Raised Cap)", note: "첫 줄 기준선에 서서 위로 솟는다" },
      { name: "블록 캡 (Block Cap)", note: "CSS-Tricks는 옛 동화책을 떠올리게 하는 모양이라고만 한다 — 예시 그림이 있다" },
    ],
  },
  usage: [
    "잡지·긴 읽을거리의 첫 문단에 쓴다(CSS-Tricks: 뉴스 사이트의 첫 문단).",
    "한글은 첫 글자가 한 음절 덩어리라 라틴 문자처럼 자연스럽지 않을 수 있다 — 위 출처들은 한글을 다루지 않는다(이 사전의 설명).",
    "지원하지 않는 브라우저에서는 그냥 보통 첫 글자로 보이게 @supports로 감싼다(이 사전의 설명 — MDN: Baseline 아님).",
  ],
  confusables: [
    { slug: "line-height", diff: "드롭 캡의 크기는 몇 줄(행)을 차지하는지로 정한다(CSS-Tricks) — 행간이 바뀌면 같은 '3줄' 드롭 캡도 커진다. 행간은 그 줄 사이 높이 자체다(이 사전의 설명)." },
  ],
  prompts: {
    ko: "기사 첫 문단에만 3줄 드롭 캡을 넣어 줘: article > p:first-of-type::first-letter { initial-letter: 3; } 를 @supports (initial-letter: 3)로 감싸고, 지원하지 않으면 보통 글자로 두게 해 줘.",
    en: "Add a three-line drop cap to the first paragraph of the article only: wrap article > p:first-of-type::first-letter { initial-letter: 3; } in @supports (initial-letter: 3) so unsupported browsers show a normal letter.",
    wrong: [
      { text: "첫 글자만 font-size 64px로 키워 줘", why: "글자가 첫 줄에서 위로 솟아 줄 간격이 벌어진다 — 몇 줄에 걸쳐 내려앉히려면 initial-letter(줄 수)로 말한다(CSS-Tricks)." },
    ],
  },
  anatomy: {
    markup: ["p::first-letter { initial-letter: 3; } — 숫자 = 차지할 줄 수, 두 번째 숫자는 내려앉는 정도(MDN·CSS-Tricks)."],
    aria: ["첫 글자를 따로 <span>에 넣어 꾸미면 화면 낭독기가 글자를 끊어 읽을 수 있다 — ::first-letter를 쓰면 글은 그대로다(이 사전의 설명)."],
    keyboard: ["장식이라 키보드 동작은 바뀌지 않는다."],
  },
  sources: [
    { title: "MDN — initial-letter", url: "https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/initial-letter" },
    { title: "CSS-Tricks — initial-letter", url: "https://css-tricks.com/almanac/properties/i/initial-letter/" },
  ],
};

export default term;
