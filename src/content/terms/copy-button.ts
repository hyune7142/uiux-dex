import type { Term } from "../schema";

const term: Term = {
  slug: "copy-button",
  nameKo: "복사 버튼",
  nameEn: "Copy button",
  category: "components",
  subcategory: "action",
  aliases: ["클립보드 복사", "복사하기 버튼", "코드 복사", "링크 복사", "copy button", "copy to clipboard", "clipboard button"],
  tagline: "눌러서 글을 클립보드에 넣고 '복사됨'을 보여 줌",
  summary:
    "누르면 옆에 있는 글(코드·초대 링크·계좌번호 등)을 통째로 클립보드에 넣는 버튼. 손으로 긁어 고르다 일부를 빠뜨리는 실수를 없앤다. 눌렀는지 알 수 있게 아이콘이나 글이 잠깐 '복사됨 ✓'으로 바뀌고, 화면 낭독기에도 같은 말을 알린다. 웹에서는 Clipboard API(navigator.clipboard.writeText)로 넣고, 실패하면 직접 고를 수 있게 글을 선택해 둔다.",
  usage: [
    "코드 조각·명령어·초대 링크·쿠폰 번호·계좌번호처럼 그대로 붙여 넣을 글 옆에.",
    "누른 뒤 1~2초 동안 '복사됨'으로 바꿨다가 원래대로. 버튼 자리를 벗어난 큰 알림은 필요 없다.",
    "복사할 글도 화면에 보여 준다. 무엇이 복사되는지 모르면 불안하다.",
  ],
  confusables: [
    { slug: "icon-button", diff: "아이콘 버튼은 그림만 있는 버튼 전체를 말한다. 복사 버튼은 그중 '클립보드에 넣기'를 하고, 누른 뒤 모양이 '복사됨'으로 잠깐 바뀌는 쓰임이다." },
    { slug: "toast", diff: "토스트는 화면 구석에 떴다 사라지는 알림이다. 복사 버튼은 보통 따로 알림을 띄우지 않고 버튼 자신이 '복사됨'으로 바뀐다." },
    { slug: "code-block", diff: "코드 블록은 코드를 고정폭 글꼴로 보여 주는 상자 전체이고, 복사 버튼은 그 오른쪽 위에 다는 버튼 하나다." },
    { slug: "qr-code", diff: "QR 코드는 주소를 카메라로 읽게 한다. 복사 버튼은 주소를 클립보드에 넣는다. 둘을 함께 두기도 한다." },
  ],
  prompts: {
    ko: "초대 링크 칸 옆에 복사 버튼을 만들어 줘. 누르면 navigator.clipboard.writeText로 링크를 넣고, 버튼 글을 2초 동안 '복사됨 ✓'으로 바꾼 뒤 되돌려. 같은 말을 role=\"status\"로 화면 낭독기에 알리고, 복사가 실패하면 링크 칸을 선택해 두고 'Ctrl+C로 복사해 주세요'라고 알려.",
    en: "Add a copy button next to the invite link field. On press, write the link with navigator.clipboard.writeText, change the label to 'Copied ✓' for 2 seconds, then revert. Announce the same via role=\"status\", and if copying fails, select the field text and say 'Press Ctrl+C to copy'.",
    wrong: [
      { text: "복사하면 토스트 띄워 줘", slug: "toast", why: "화면 구석에 알림만 생기고 정작 어떤 버튼이 눌렸는지 연결이 약하다. 버튼 자체가 '복사됨'으로 바뀌는 '복사 버튼'이 낫다." },
      { text: "복사 아이콘 넣어 줘", slug: "icon-button", why: "그림만 놓이고 클립보드 동작·'복사됨' 표시가 빠질 수 있다." },
    ],
  },
  anatomy: {
    markup: ["<button type=\"button\">복사</button> + 복사할 글(<code>·읽기 전용 <input>)을 옆에.", "navigator.clipboard.writeText(text)는 보안 연결(https)에서 사용자 동작 안에서만 된다."],
    aria: ["아이콘만이면 aria-label=\"초대 링크 복사\".", "결과('복사했어요')는 role=\"status\" 영역에 넣어 알린다. 버튼 이름까지 바꾸면 두 번 읽히지 않게 하나만."],
    keyboard: ["Tab으로 초점, Enter·Space로 복사.", "초점은 버튼에 그대로 둔다."],
  },
  sources: [
    { title: "MDN — Clipboard: writeText()", url: "https://developer.mozilla.org/en-US/docs/Web/API/Clipboard/writeText" },
    { title: "Carbon Design System — Code snippet (copy button)", url: "https://carbondesignsystem.com/components/code-snippet/usage/" },
  ],
};

export default term;
