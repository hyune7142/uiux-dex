import type { Term } from "../schema";

const term: Term = {
  slug: "icon-button",
  nameKo: "아이콘 버튼",
  nameEn: "Icon button",
  category: "components",
  subcategory: "action",
  aliases: ["아이콘 단추", "그림 버튼", "아이콘만 있는 버튼", "icon button", "icon-only button", "아이콘 버튼"],
  tagline: "글자 없이 그림만 있는 버튼",
  summary:
    "글자 없이 아이콘 하나로 된 버튼. 공유·삭제·닫기·좋아요처럼 그림만 봐도 뜻이 분명한 동작을 좁은 자리에 둘 때 쓴다. 눈에 보이는 글이 없으므로 화면 낭독기가 읽을 이름(aria-label)을 꼭 따로 주고, 마우스·초점에는 툴팁으로 같은 이름을 보여 준다. 그림이 작아도 누르는 영역은 24×24px 이상(권장 44~48px)으로 잡는다.",
  usage: [
    "도구 막대·카드 귀퉁이·목록 줄 끝처럼 자리가 좁고 같은 동작이 반복될 때.",
    "닫기(×)·검색(돋보기)·삭제(휴지통)처럼 누구나 아는 그림만. 뜻이 애매하면 글자 버튼이 낫다.",
    "그림은 작아도 누르는 영역은 넉넉히. 붙어 있는 아이콘 버튼 사이에는 간격을 둔다.",
  ],
  confusables: [
    { slug: "microinteraction", diff: "마이크로인터랙션은 좋아요(♥) 아이콘 버튼을 눌렀을 때 하트가 차오르며 살짝 커지는 것 같은 작은 반응이다. 아이콘 버튼은 그 부품이다." },
    { slug: "button", diff: "버튼은 보이는 글자로 무슨 일을 하는지 말한다. 아이콘 버튼은 그림만 있어 이름을 aria-label·툴팁으로 따로 준다." },
    { slug: "tooltip", diff: "툴팁은 아이콘 버튼에 마우스를 올리거나 초점이 가면 뜨는 이름표다. 아이콘 버튼은 누르는 버튼 자체다." },
    { slug: "floating-action-button", diff: "플로팅 버튼도 아이콘만 있지만 화면 구석에 떠서 그 화면의 대표 동작 하나를 맡는다. 아이콘 버튼은 제자리에 놓인 작은 버튼이다." },
    { slug: "toolbar", diff: "툴바는 아이콘 버튼 여러 개를 한 줄에 담고 화살표 키로 오가게 묶는 막대다. 아이콘 버튼은 그 안에 놓이는 버튼 하나다." },
    { slug: "copy-button", diff: "복사 버튼은 아이콘 버튼의 한 쓰임으로, 누르면 글을 클립보드에 넣고 '복사됨'으로 잠깐 바뀐다." },
    { slug: "closure", diff: "폐쇄성은 빈틈이 있는 모양도 메워 완성된 모양으로 보는 지각 원리다. 적은 선으로 그린 아이콘을 알아보게 하지만, 아이콘 버튼에는 여전히 이름이 필요하다(NN/g)." },
    { slug: "target-size", diff: "최소 터치 영역은 누르는 영역의 크기 기준이다. 아이콘이 작아도 누르는 영역(패딩 포함)을 기준 이상으로 둔다 — 이 사전의 설명." },
    { slug: "outlined-filled-icons", diff: "외곽선·채움은 아이콘의 모양 변형이고, 아이콘 버튼은 아이콘만 있는 누르는 부품이다 — 켜짐 상태를 채움으로 보여 줄 수 있다(이 사전의 설명)." },
    { slug: "icon", diff: "아이콘은 버튼·탭·목록 어디에나 쓰는 그림 기호이고, 아이콘 버튼은 아이콘만 든 누르는 버튼(부품)이다." },
  ],
  prompts: {
    ko: "카드 오른쪽 위에 공유·삭제 아이콘 버튼을 만들어 줘. 각각 <button type=\"button\" aria-label=\"공유\">처럼 이름을 주고, svg는 aria-hidden=\"true\". 누르는 영역은 44×44px, 마우스를 올리거나 초점이 가면 같은 이름의 툴팁을 띄워.",
    en: "Add Share and Delete icon buttons to the card's top-right. Give each a name like <button type=\"button\" aria-label=\"Share\">, mark the svg aria-hidden=\"true\", make the hit area 44×44px, and show a tooltip with the same name on hover or focus.",
    wrong: [
      { text: "공유 아이콘 넣어 줘", slug: "button", why: "누를 수 없는 그림(<img>·<svg>)만 들어가거나 이름 없는 버튼이 나온다. '이름이 있는 아이콘 버튼'이라고 말한다." },
      { text: "공유 툴팁 만들어 줘", slug: "tooltip", why: "이름표 글 상자만 만들어진다. 누르는 버튼이 필요하면 '아이콘 버튼 + 툴팁'." },
    ],
  },
  anatomy: {
    markup: ["<button type=\"button\" aria-label=\"공유\"><svg aria-hidden=\"true\">…</svg></button>.", "누르는 영역은 패딩으로 넓힌다(그림 18~24px, 버튼 40~48px)."],
    aria: ["이름은 aria-label(또는 화면에서만 숨긴 글). 툴팁을 쓰면 툴팁 글과 같은 이름으로.", "켜고 끄는 아이콘(좋아요 ♥)이면 aria-pressed를 붙여 토글 버튼으로 만든다."],
    keyboard: ["Tab으로 초점, Enter·Space로 누른다.", "초점이 가면 툴팁이 뜨고 Esc로 툴팁만 닫는다."],
  },
  sources: [
    { title: "Material Design 3 — Icon buttons", url: "https://m3.material.io/components/icon-buttons/overview" },
    { title: "WAI-ARIA APG — Button Pattern", url: "https://www.w3.org/WAI/ARIA/apg/patterns/button/" },
    { title: "Apple HIG — Buttons", url: "https://developer.apple.com/design/human-interface-guidelines/buttons" },
  ],
};

export default term;
