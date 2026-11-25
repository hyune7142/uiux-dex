import type { Term } from "../schema";

const term: Term = {
  slug: "kbd",
  nameKo: "키보드 키 표시",
  nameEn: "Keyboard key (Kbd)",
  category: "components",
  subcategory: "content",
  aliases: ["키보드 키 표시", "키보드 키", "단축키 표시", "키 표시", "자판 표시", "kbd", "<kbd>", "keyboard key", "key", "shortcut key", "hotkey"],
  tagline: "글 안에서 누를 키를 자판 모양으로 보이는 것",
  summary:
    "'Ctrl + K를 누르세요'처럼 글 안에서 사용자가 누를 키를 작은 자판 모양으로 보인다. HTML에는 <kbd> 요소가 있고 MDN은 '사용자 입력(보통 키보드 입력)'을 나타낸다고 한다 — 브라우저 기본 모양은 고정폭 글꼴뿐이라 자판 모양은 직접 꾸민다. 섀드씨엔은 Kbd('키보드 입력을 보이는 데 씀')와 묶는 KbdGroup을, 쇼피파이 폴라리스(보관판)는 Keyboard key('단축키를 알려 주는 데 씀')를 둔다. 폴라리스는 화면 낭독기가 키 글자는 읽지만 꾸민 모양은 전하지 않으니, 모양에 기대지 않고도 알 수 있게 쓰라고 한다.",
  usage: [
    "단축키 안내, 도움말, 툴팁 옆 단축키처럼 누를 키를 글로 알릴 때.",
    "단축키가 여럿이면 '키보드 단축키' 같은 제목을 위에 두고, 키마다 무슨 일이 일어나는지 동작 이름을 붙인다(폴라리스).",
    "글 안에서는 맥락과 함께 쓴다 — 'Ctrl 키를 누르세요'처럼(폴라리스).",
  ],
  confusables: [
    { slug: "code-block", diff: "코드 블록은 프로그램 코드를 여러 줄로 보이는 상자다. 키보드 키 표시는 사용자가 누를 키 하나하나를 글 안에 작게 보인다(<kbd>)." },
    { slug: "tooltip", diff: "툴팁은 버튼 설명을 잠깐 띄운다. 폴라리스는 단축키가 있는 버튼에 툴팁을 달 때는 툴팁 부품을 쓰라고 안내한다." },
  ],
  prompts: {
    ko: "도움말에 '키보드 단축키' 제목과 단축키 목록을 넣어 줘. 키마다 <kbd>로 자판 모양(얇은 테두리·고정폭 글꼴), 조합은 <kbd>Ctrl</kbd>+<kbd>K</kbd>처럼, 옆에 '검색 열기' 같은 동작 이름. 윈도와 맥 키 이름을 바꿔 볼 수 있게.",
    en: "Add a 'Keyboard shortcuts' heading and list to the help page. Show each key with <kbd> styled like a key cap (thin border, monospace), combinations as <kbd>Ctrl</kbd>+<kbd>K</kbd>, and an action name such as 'Open search' beside it. Let people switch between Windows and Mac key names.",
    wrong: [
      { text: "단축키를 코드로 보여 줘", slug: "code-block", why: "코드 상자(<pre><code>)가 나온다. 누를 키는 '<kbd> 키보드 키 표시'." },
      { text: "단축키를 배지로 달아 줘", slug: "badge", why: "숫자·상태를 알리는 배지 모양이 나온다. 누를 키를 보이려면 '키보드 키(kbd)'." },
    ],
  },
  anatomy: {
    markup: [
      "<kbd>Ctrl</kbd>+<kbd>N</kbd>. MDN은 바깥을 한 번 더 <kbd>로 감싼 <kbd><kbd>Ctrl</kbd>+<kbd>N</kbd></kbd>도 되고, 바깥을 빼도 된다고 한다.",
      "<samp> 안의 <kbd>는 시스템이 되돌려 보인 입력, <kbd> 안의 <samp>는 메뉴 이름처럼 화면에 보이는 글을 바탕으로 한 입력이다(MDN).",
    ],
    aria: [
      "<kbd>에 대응하는 ARIA 역할은 없다(MDN). 화면 낭독기는 키 글자만 읽으므로 '누르세요' 같은 맥락을 글로 쓴다(폴라리스).",
    ],
    keyboard: [
      "<kbd> 자체는 조작하지 않는다 — Tab이 멈추지 않는다.",
      "이 사전의 체험: 연습 칸에 초점을 두고 적힌 단축키를 누르면 어떤 줄을 눌렀는지 알려 준다.",
    ],
  },
  sources: [
    { title: "MDN — <kbd>: The Keyboard Input element", url: "https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/kbd" },
    { title: "shadcn/ui — Kbd", url: "https://ui.shadcn.com/docs/components/base/kbd" },
    { title: "Shopify Polaris (archive) — Keyboard key", url: "https://github.com/Shopify/polaris-react-archive/blob/main/polaris.shopify.com/content/components/images-and-icons/keyboard-key.mdx" },
  ],
};

export default term;
