import type { Term } from "../schema";

const term: Term = {
  slug: "link",
  nameKo: "링크",
  nameEn: "Link",
  category: "components",
  subcategory: "navigation",
  aliases: ["하이퍼링크", "연결", "바로가기", "텍스트 링크", "link", "hyperlink", "anchor", "a 태그"],
  tagline: "누르면 다른 주소로 이동하는 것",
  summary:
    "누르면 다른 페이지·같은 페이지의 다른 구역·파일로 '이동'하는 요소. HTML <a href>로 만들면 새 탭에서 열기, 주소 복사, 방문한 링크 표시, 뒤로 가기가 저절로 된다. 버튼과 겉모양이 비슷해도 역할이 다르다 — 이 화면에서 일을 실행하면 버튼, 다른 곳으로 가면 링크. 화면 낭독기는 둘을 '링크'와 '버튼'으로 다르게 읽고, 링크는 Enter로만, 버튼은 Enter·Space로 눌린다.",
  usage: [
    "다른 페이지·글·도움말로 보낼 때, 목차에서 같은 페이지의 구역으로 건너뛸 때.",
    "링크 글은 '여기'·'더 보기' 대신 '배송 정책 보기'처럼 어디로 가는지 말한다(링크만 모아 읽어도 알게).",
    "본문 속 링크는 색만이 아니라 밑줄로도 구분한다. 새 탭으로 열리면 그렇다고 알린다.",
    "'이동'처럼 보이는 버튼 모양 링크는 괜찮지만, 실행하는 일에 링크를 쓰지는 않는다.",
  ],
  confusables: [
    { slug: "button", diff: "링크는 다른 주소로 이동하고 버튼은 이 화면에서 일을 실행한다. 링크는 새 탭 열기·주소 복사가 되고 Space로는 눌리지 않는다." },
    { slug: "breadcrumb", diff: "브레드크럼은 '지금 위치까지의 경로'를 링크 여러 개로 나란히 보여 주는 길잡이다. 링크는 그 하나하나의 이동 요소다." },
    { slug: "table-of-contents", diff: "목차는 같은 페이지 구역으로 가는 링크(#id)를 제목 순서대로 모은 목록이다. 링크는 그 하나하나다." },
    { slug: "skip-link", diff: "건너뛰기 링크는 페이지 맨 앞에 숨어 있다가 Tab 초점에서만 나타나 본문으로 보내는 특별한 링크다." },
    { slug: "back-link", diff: "뒤로 가기 링크는 링크 중 절차의 앞 쪽으로 돌아가는 것으로, 자리(<main> 앞)와 글('뒤로')이 정해져 있다(GOV.UK)." },
    { slug: "qr-code", diff: "QR 코드는 주소를 무늬로 바꿔 다른 기기의 카메라로 읽게 한다. 링크는 지금 화면에서 눌러 이동한다." },
    { slug: "signifier", diff: "시그니파이어는 무엇을 누를 수 있는지 알리는 단서이고, 파란 글자·밑줄은 링크의 시그니파이어다. NN/g는 링크를 본문과 확실히 다르게, 누를 수 없는 글에는 링크 모양을 쓰지 말라고 한다." },
    { slug: "visited-link", diff: "방문한 링크는 링크가 이미 다녀온 곳일 때의 상태(:visited)다. 닐슨 노먼 그룹: 방문한 곳과 새 곳은 다른 색으로." },
  ],
  prompts: {
    ko: "환불 안내 문단 안의 '배송 정책'을 링크로 만들어 줘. <a href=\"/policy/shipping\">배송 정책 보기</a>처럼 어디로 가는지 글로 말하고, 본문 색과 다르게 + 밑줄. 외부 사이트로 가는 링크는 target=\"_blank\" rel=\"noopener noreferrer\"에 '(새 탭)'을 붙여.",
    en: "Turn 'shipping policy' in the refund paragraph into a link: <a href=\"/policy/shipping\">View shipping policy</a>, with descriptive text, a color distinct from body text plus an underline. For external links add target=\"_blank\" rel=\"noopener noreferrer\" and say '(opens in new tab)'.",
    wrong: [
      { text: "배송 정책 버튼 달아 줘", slug: "button", why: "<button>에 자바스크립트 이동이 붙어 새 탭 열기·주소 복사가 안 되고 화면 낭독기가 '버튼'으로 읽는다. 이동이면 '링크'." },
      { text: "경로 링크 만들어 줘", slug: "breadcrumb", why: "'홈 > 상품 > 신발' 같은 위치 경로가 나온다. 한 곳으로 보내는 거면 그냥 '링크'." },
    ],
  },
  anatomy: {
    markup: ["<a href=\"주소\">어디로 가는지</a>. href가 없는 <a>는 링크가 아니다(초점도 안 감).", "자바스크립트로 버튼처럼 쓰는 <a href=\"#\">는 만들지 않는다 — 그건 <button>."],
    aria: ["이름은 링크 글. 같은 글의 링크가 다른 곳으로 가면 글을 다르게.", "지금 페이지를 가리키는 링크는 aria-current=\"page\"."],
    keyboard: ["Tab으로 초점, Enter로 이동(Space는 페이지를 내린다).", "새 탭: Ctrl/⌘ + Enter, 주소 복사 등 브라우저 기능이 그대로 된다."],
  },
  sources: [
    { title: "WAI-ARIA APG — Link Pattern", url: "https://www.w3.org/WAI/ARIA/apg/patterns/link/" },
    { title: "MDN — <a>: The Anchor element", url: "https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/a" },
    { title: "Carbon Design System — Link", url: "https://carbondesignsystem.com/components/link/usage/" },
  ],
};

export default term;
