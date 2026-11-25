import type { Term } from "../schema";

const term: Term = {
  slug: "mentions",
  nameKo: "멘션 입력",
  nameEn: "Mentions",
  category: "components",
  subcategory: "input",
  aliases: ["멘션", "골뱅이 멘션", "@ 언급", "사람 언급", "언급 입력", "mention", "mentions", "@mention", "at mention", "mention input"],
  tagline: "글을 쓰다 @를 치면 사람 목록이 떠 언급하는 입력",
  summary:
    "댓글·메시지 칸에 글을 쓰다가 @를 치면 그 자리에 사람(또는 문서·채널) 후보 목록이 뜨고, 골라 넣으면 '@김하나'처럼 언급이 글 속에 들어가는 입력. 앤트 디자인과 엘리먼트 플러스 모두 '입력칸에서 누군가·무언가를 언급할 때 쓴다'고 설명하고, 목록을 띄우는 글자(앞 글자)의 기본값은 @이며 여러 글자를 배열로 정할 수도 있다. 글을 치는 칸은 그대로 두고 후보만 펼친다는 점에서 콤보박스와 구조가 비슷하다.",
  usage: [
    "댓글·채팅·업무 메모에서 특정 사람에게 알림이 가게 이름을 넣을 때.",
    "칸 전체가 받는 사람 고르기라면 멘션이 아니라 콤보박스나 태그 입력이 맞다.",
    "@ 뒤에 치는 글자로 후보를 거르고, 맞는 사람이 없으면 '찾는 사람이 없어요'를 보여 준다.",
  ],
  confusables: [
    { slug: "combobox", diff: "콤보박스는 칸 전체가 값 하나를 고르는 자리다. 멘션 입력은 자유롭게 쓰는 글 속에서 @를 친 자리에만 후보 목록이 뜬다." },
    { slug: "textarea", diff: "텍스트 영역은 글자만 받는 여러 줄 칸이다. 멘션 입력은 그 칸에 @ 후보 목록을 붙여 사람을 언급하게 한다." },
  ],
  prompts: {
    ko: "업무 댓글 칸에 멘션 입력을 붙여 줘. <textarea>에서 @를 치면 커서 근처에 팀원 후보 목록(role=\"listbox\")이 뜨고 @ 뒤 글자로 거르기. 초점은 칸에 둔 채 ↑/↓로 후보를 옮기며 aria-activedescendant로 알리고, Enter나 Tab이면 '@김하나 '를 넣고 목록을 닫아. Esc는 목록만 닫아.",
    en: "Add mentions to the task comment box: typing @ in the <textarea> opens a teammate list (role=\"listbox\") near the caret, filtered by the letters after @. Keep focus in the textarea, move with ↑/↓ and expose the active option via aria-activedescendant; Enter or Tab inserts '@Hana Kim ' and closes the list. Esc only closes the list.",
    wrong: [
      { text: "댓글에 사람 고르는 콤보박스 넣어 줘", slug: "combobox", why: "댓글 칸과 따로 노는 '받는 사람' 칸이 생긴다. 글 속에 @로 넣으려면 '멘션 입력'." },
      { text: "댓글에 사람 이름 태그 입력 넣어 줘", slug: "tag-input", why: "'태그 입력'이라 하면 이름이 칸 위 알약으로 쌓이는 입력이 나온다. 문장 속에 @로 넣으려면 '멘션 입력'." },
    ],
  },
  anatomy: {
    markup: [
      "글 칸(<textarea> 또는 편집 칸) + @를 친 자리에 뜨는 후보 목록(role=\"listbox\").",
      "넣은 언급은 글 속에 '@이름'으로 남는다. 앞 글자 기본값은 @(앤트·엘리먼트 플러스).",
    ],
    aria: [
      "APG 콤보박스처럼 초점은 글 칸에 두고, 지금 후보는 aria-activedescendant로 가리킨다.",
      "후보 수·'찾는 사람이 없어요'는 role=\"status\"로 알린다.",
    ],
    keyboard: [
      "@ 입력: 후보 열기, 이어 치는 글자로 거르기. ↑/↓: 후보 이동. Enter·Tab: 넣기. Esc: 목록만 닫기(이 사전의 체험).",
      "목록이 닫혀 있을 때 Enter는 보통 줄 바꿈이다.",
    ],
  },
  sources: [
    { title: "Ant Design — Mentions", url: "https://ant.design/components/mentions" },
    { title: "Element Plus — Mention", url: "https://element-plus.org/en-US/component/mention.html" },
    { title: "WAI-ARIA APG — Combobox Pattern", url: "https://www.w3.org/WAI/ARIA/apg/patterns/combobox/" },
  ],
};

export default term;
