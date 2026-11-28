import type { Term } from "../schema";

const term: Term = {
  slug: "comment",
  nameKo: "댓글",
  nameEn: "Comment",
  category: "components",
  subcategory: "content",
  aliases: ["댓글", "코멘트", "답글", "덧글", "댓글 목록", "의견", "comment", "comments", "comment thread", "reply", "comment list"],
  tagline: "글·이슈 아래 작성자·시간과 함께 다는 의견과 답글",
  summary:
    "글·이슈 같은 대상 아래에 사람들이 남긴 의견을 아바타·작성자·시간·본문·동작(답글·좋아요 등)과 함께 보이고, 답글은 그 아래 들여 이어 붙인다. 애틀래시안은 Comment를 '토론과 사용자 의견을 보이는' 부품이라 하고, 댓글 안에 댓글을 넣어 답글을 만들며 수정됨 표시·저장 중 상태를 둔다. J.P. 모건의 Salt 디자인 시스템은 Comments 패턴을 '사용자가 만든 내용을 올리고 보고 반응하게 한다'고 하고, 새 댓글 입력칸과 댓글 칸(작성자·아바타·시간 같은 정보·본문)으로 나눈다.",
  usage: [
    "페이지·글·이슈 같은 대상에 대한 토론을 열 때(앤트 디자인 4판).",
    "시간은 꼭 보이고, 고쳤다면 '수정됨'과 마지막 수정 시간을 보이되 처음 쓴 시간도 남긴다(Salt).",
    "시간은 보는 사람의 지역 형식·시간대로(Salt).",
    "제목 단계를 건너뛰지 않게 댓글 제목 수준을 문서에 맞춘다 — 애틀래시안은 기본 h3에 headingLevel로 바꾼다.",
  ],
  confusables: [
    { slug: "chat-bubble", diff: "채팅 말풍선은 주고받는 대화가 양쪽에 시간 순서로 쌓인다. 댓글은 대상 아래 한쪽 정렬로 달리고, 답글이 원래 댓글 아래 들여 이어진다." },
    { slug: "timeline", diff: "타임라인은 일어난 일을 시간 순서의 점과 선으로 잇는다. 엘라스틱 EUI의 댓글 목록은 타임라인 위에 만들어 사용자 댓글과 시스템 기록을 함께 보이기도 한다." },
    { slug: "media-object", diff: "미디어 객체는 그림 옆에 글을 두는 배치로 안에 또 넣을 수 있다(MDN). 댓글의 아바타 옆 글·답글을 그 배치로 만들 수 있다." },
    { slug: "chat-screen", diff: "채팅 화면은 둘(또는 봇)이 실시간으로 주고받는 대화이고, 댓글은 글·게시물 아래 달리는 의견 목록이다." },
  ],
  prompts: {
    ko: "이슈 상세 아래에 댓글 목록을 만들어 줘. 맨 위에 새 댓글 입력칸, 댓글마다 아바타·작성자·<time datetime>(보는 사람 시간대로 '2시간 전')·본문·'답글'·'좋아요'(aria-pressed). 답글은 원래 댓글 아래 들여 붙이고, 답글 버튼을 누르면 그 아래 입력칸에 초점. 고친 댓글은 '수정됨'과 수정 시간.",
    en: "Build a comment list under the issue details: a new-comment field on top, and for each comment an avatar, author, <time datetime> ('2 hours ago' in the viewer's time zone), body, 'Reply' and 'Like' (aria-pressed). Replies nest under the original comment; pressing Reply focuses a field beneath it. Edited comments show 'Edited' with the edit time.",
    wrong: [
      { text: "댓글을 채팅처럼 보여 줘", slug: "chat-bubble", why: "양쪽으로 갈라진 말풍선 대화가 나와 답글 들여쓰기가 없다. 대상 아래 의견이면 '댓글'." },
      { text: "활동 기록 타임라인 만들어 줘", slug: "timeline", why: "점과 선의 사건 목록이 나와 답글·좋아요가 없다. 사람들이 의견을 주고받으면 '댓글'." },
    ],
  },
  anatomy: {
    markup: [
      "아바타 + 머리(작성자·시간·수정됨) + 본문 + 동작 줄, 답글은 자식으로 들여 붙인다(애틀래시안·앤트 디자인 4판).",
      "Salt: 맨 위 새 댓글 입력칸, 댓글 칸마다 작성자·아바타·보조 정보(시간·역할·수정됨)·본문.",
      "시간은 <time datetime>으로 기계가 읽을 값도 준다.",
    ],
    aria: [
      "댓글 목록에 aria-label이나 aria-labelledby로 이름을 준다(엘라스틱 EUI).",
      "EUI는 댓글마다 아바타 이름(timelineAvatarAriaLabel)을 주라고 한다.",
      "이 사전의 체험: 좋아요는 aria-pressed 토글 버튼.",
    ],
    keyboard: [
      "동작(답글·좋아요)은 버튼이라 Tab으로 다니고 Enter·Space로 누른다.",
      "이 사전의 체험: '답글'을 누르면 그 댓글 아래 입력칸에 초점, 보내면 새 답글로 초점이 간다.",
    ],
  },
  sources: [
    { title: "Atlassian Design System — Comment", url: "https://atlassian.design/components/comment/examples" },
    { title: "Salt Design System — Comments pattern", url: "https://www.saltdesignsystem.com/salt/patterns/comments" },
    { title: "Elastic UI — Comment list", url: "https://eui.elastic.co/docs/components/display/comment-list/" },
    { title: "Ant Design 4.x — Comment", url: "https://4x.ant.design/components/comment/" },
  ],
};

export default term;
