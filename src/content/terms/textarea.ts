import type { Term } from "../schema";

const term: Term = {
  slug: "textarea",
  nameKo: "텍스트 영역",
  nameEn: "Textarea",
  category: "components",
  subcategory: "input",
  aliases: ["텍스트 에어리어", "여러 줄 입력", "여러 줄 입력칸", "긴 글 입력칸", "본문 입력칸", "textarea", "text area", "multiline input", "multi-line text field"],
  tagline: "여러 줄의 긴 글을 쓰는 큰 입력칸",
  summary:
    "여러 줄에 걸친 긴 글(문의 내용, 후기, 메모)을 쓰는 입력칸. Enter를 누르면 제출되지 않고 줄이 바뀐다. 글자 모양(굵게·목록)은 없이 글자만 받고, 쓸 만큼의 높이를 처음부터 보여 주며 글자 수 제한이 있으면 남은 글자를 함께 알린다.",
  usage: [
    "문의 내용·후기·자기소개처럼 한 줄로 끝나지 않는 글을 받을 때.",
    "칸 높이는 예상 글 길이에 맞춘다(문의는 5줄쯤). 너무 작으면 긴 글을 쓸 곳인지 모른다.",
    "글자 수 제한이 있으면 '120 / 500자'처럼 남은 양을 보여 주고, 넘친 뒤에도 글은 지우지 않는다.",
  ],
  confusables: [
    { slug: "mentions", diff: "멘션 입력은 이런 글 칸에 @ 후보 목록을 붙여 사람을 언급하게 한다." },
    { slug: "character-count", diff: "글자 수 세기는 텍스트 영역 아래 붙어 남은 글자를 알려 주는 별도 부품이다(GOV.UK·NHS). 텍스트 영역은 글을 받는 칸 자체다." },
    { slug: "text-field", diff: "텍스트 필드는 이름·이메일처럼 한 줄짜리 값을 받고 Enter가 곧 제출이다. 텍스트 영역은 여러 줄을 받고 Enter가 줄 바꿈이다." },
    { slug: "rich-text-editor", diff: "리치 텍스트 편집기는 굵게·목록·링크 같은 서식까지 넣는다. 텍스트 영역은 꾸밈 없는 글자만 받는다." },
    { slug: "code-block", diff: "코드 블록은 이미 쓰인 코드를 보여 주는 읽기 전용 상자다. 텍스트 영역은 여러 줄 글을 입력하는 칸이다." },
  ],
  prompts: {
    ko: "문의 폼에 '문의 내용' 텍스트 영역을 만들어 줘. <textarea rows=\"5\">에 <label>을 연결하고, 아래에 '0 / 500자' 글자 수를 보여 줘. 500자를 넘으면 글은 그대로 두고 칸에 aria-invalid와 '500자까지 쓸 수 있어요' 오류를 aria-describedby로 이어 줘.",
    en: "Add a 'Message' textarea to the contact form: <textarea rows=\"5\"> with a connected <label> and a '0 / 500' character count below. Past 500 characters keep the text, set aria-invalid and link a '500 characters max' error via aria-describedby.",
    wrong: [
      { text: "문의 내용 입력칸 하나 넣어 줘", slug: "text-field", why: "한 줄짜리 <input>이 나와 긴 글이 옆으로 밀려 안 보이고 Enter를 누르면 제출된다. 여러 줄이면 '텍스트 영역(textarea)'." },
      { text: "후기 쓰는 에디터 넣어 줘", slug: "rich-text-editor", why: "굵게·목록 도구 막대가 달린 편집기가 나와 무거워진다. 글자만 받으면 텍스트 영역." },
    ],
  },
  anatomy: {
    markup: ["<label for> + <textarea rows maxlength?>. 글자 수는 칸 아래 따로 둔 글에.", "크기 조절 손잡이(resize)는 세로로만 열어 둔다(resize: vertical)."],
    aria: ["네이티브 textarea는 role=\"textbox\" + aria-multiline=\"true\"로 읽힌다.", "글자 수·오류는 aria-describedby로 칸과 잇는다. 매 글자마다 읽히지 않게 남은 양 알림은 늦춰서."],
    keyboard: ["Enter: 줄 바꿈(제출 아님). Tab: 다음 칸으로(칸 안에 탭 문자를 넣지 않는다)."],
  },
  sources: [
    { title: "MDN — <textarea>", url: "https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/textarea" },
    { title: "GOV.UK Design System — Textarea", url: "https://design-system.service.gov.uk/components/textarea/" },
    { title: "GOV.UK Design System — Character count", url: "https://design-system.service.gov.uk/components/character-count/" },
    { title: "Carbon Design System — Text input (text area)", url: "https://carbondesignsystem.com/components/text-input/usage/" },
  ],
};

export default term;
