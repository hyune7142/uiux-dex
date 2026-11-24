import type { Term } from "../schema";

const term: Term = {
  slug: "rich-text-editor",
  nameKo: "리치 텍스트 편집기",
  nameEn: "Rich text editor",
  category: "components",
  subcategory: "input",
  aliases: ["리치 에디터", "텍스트 에디터", "글 편집기", "서식 편집기", "위지윅", "위지윅 에디터", "본문 에디터", "rich text editor", "RTE", "WYSIWYG", "WYSIWYG editor", "contenteditable"],
  tagline: "굵게·목록 같은 서식까지 넣어 쓰는 글쓰기 칸",
  summary:
    "글을 쓰면서 굵게·기울임·목록·링크 같은 서식을 넣을 수 있는 큰 입력. 보이는 그대로 저장된다고 해서 '위지윅(WYSIWYG)'이라고도 한다. 위에 서식 툴바가 붙고, ⌘B/Ctrl+B 같은 단축키가 함께 된다. 블로그 글쓰기, 메일 본문, 게시판에서 흔하다.",
  usage: [
    "블로그·공지·메일 본문처럼 서식이 뜻을 갖는 긴 글.",
    "글자만 받으면 되는 후기·문의는 텍스트 영역이 가볍고 안전하다.",
    "붙여넣은 서식과 HTML은 저장 전에 걸러 낸다(허용한 태그만 남기기). 그대로 보여 주면 스크립트가 끼어들 수 있다.",
  ],
  confusables: [
    { slug: "textarea", diff: "텍스트 영역은 꾸밈 없는 글자만 받는다. 리치 텍스트 편집기는 서식까지 담고, 결과가 HTML 같은 구조로 저장된다." },
    { slug: "toolbar", diff: "툴바는 도구 버튼 묶음 하나다. 리치 텍스트 편집기는 서식 툴바와 글 쓰는 칸을 합친 입력 전체다." },
    { slug: "toggle-button-group", diff: "굵게·기울임 버튼 묶음은 토글 버튼 그룹이다. 편집기는 그 버튼들과 쓰는 칸, 단축키, 저장까지 묶은 것이다." },
  ],
  prompts: {
    ko: "공지 글쓰기에 리치 텍스트 편집기를 만들어 줘. 위에 role=\"toolbar\" aria-label='글 서식' 툴바(굵게·기울임·글머리 목록, 각각 aria-pressed, 화살표로 이동), 아래에 role=\"textbox\" aria-multiline=\"true\" 쓰는 칸. ⌘B/Ctrl+B·⌘I/Ctrl+I도 되고, 커서가 굵은 글에 있으면 굵게 버튼이 눌린 상태로. 저장 전에 허용한 태그만 남겨.",
    en: "Add a rich text editor to the notice form: a role=\"toolbar\" labelled 'Formatting' (Bold, Italic, Bulleted list — each aria-pressed, arrow-key navigation) above a role=\"textbox\" aria-multiline=\"true\" editing area. Support ⌘B/Ctrl+B and ⌘I/Ctrl+I, reflect the caret's formatting in the pressed state, and sanitize to an allow-list before saving.",
    wrong: [
      { text: "공지 입력칸 넣어 줘", slug: "textarea", why: "서식 없는 텍스트 영역이 나와 굵게·목록을 못 쓴다. 서식이 필요하면 '리치 텍스트 편집기'." },
      { text: "글쓰기 툴바 만들어 줘", slug: "toolbar", why: "버튼 묶음만 나오고 서식이 적용되는 쓰는 칸이 없다." },
    ],
  },
  anatomy: {
    markup: ["role=\"toolbar\"(서식 버튼) + contenteditable 쓰는 칸(role=\"textbox\" aria-multiline=\"true\" aria-labelledby).", "저장할 땐 허용한 태그만 남긴 HTML이나 마크다운·JSON 구조로."],
    aria: ["서식 버튼은 aria-pressed로 커서 위치의 서식을 따라간다.", "쓰는 칸에 이름(aria-labelledby)과 aria-multiline=\"true\"."],
    keyboard: ["⌘B/Ctrl+B 굵게, ⌘I/Ctrl+I 기울임. Tab: 툴바 ↔ 쓰는 칸(툴바 안은 화살표). 칸 안의 Tab은 들여쓰기로 쓰지 않는다(빠져나갈 수 있게)."],
  },
  sources: [
    { title: "MDN — contenteditable", url: "https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Global_attributes/contenteditable" },
    { title: "WAI-ARIA APG — Toolbar Example (text formatting)", url: "https://www.w3.org/WAI/ARIA/apg/patterns/toolbar/examples/toolbar/" },
    { title: "MDN — aria-multiline", url: "https://developer.mozilla.org/en-US/docs/Web/Accessibility/ARIA/Reference/Attributes/aria-multiline" },
  ],
};

export default term;
