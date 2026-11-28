import type { Term } from "../schema";

const term: Term = {
  slug: "rtl-layout",
  nameKo: "양방향 배치(RTL)",
  nameEn: "Right-to-left layout",
  category: "layout-patterns",
  subcategory: "layout-foundation",
  aliases: ["RTL", "오른쪽에서 왼쪽", "우횡서", "좌우 반전 배치", "미러링", "right-to-left", "RTL layout", "bidirectional layout", "bidi", "dir=\"rtl\"", "mirroring", "text direction"],
  tagline: "아랍어·히브리어처럼 오른쪽부터 읽는 말에 맞춰 화면을 뒤집기",
  summary:
    "아랍어·히브리어처럼 오른쪽에서 왼쪽으로 읽는 말에 맞춰 화면 배치를 거울처럼 뒤집는 것. 애플 HIG: 관련 문자의 읽는 방향에 맞게 필요한 만큼 인터페이스를 뒤집어 RTL 언어를 지원한다. W3C: 문서 전체가 RTL이면 html 태그에 dir=\"rtl\"을 넣고, 기본 방향을 CSS로 정하지 말되 여백·정렬에는 논리 값(start·end)을 쓴다.",
  table: {
    head: ["RTL에서", "애플 HIG"],
    rows: [
      ["뒤집는다", "뒤로 가기·이전/다음처럼 순서를 따라가는 컨트롤, 진행을 나타내는 슬라이더·진행 표시, 글·읽는 방향을 나타내는 아이콘"],
      ["뒤집지 않는다", "사진·일러스트, 로고, 체크 표시 같은 보편 기호, 실제 방향('오른쪽으로')을 뜻하는 컨트롤, 시계처럼 실물을 그린 아이콘"],
      ["숫자", "진행·세는 방향을 보이는 숫자의 순서는 뒤집되 숫자 자체는 뒤집지 않는다. 한 숫자(전화번호 등)의 자릿수 순서는 그대로"],
    ],
  },
  usage: [
    "아랍어·히브리어·페르시아어·우르두어 등을 지원하는 서비스.",
    "margin-left 대신 margin-inline-start처럼 논리 속성을 쓰면 dir만 바꿔도 배치가 따라 뒤집힌다(W3C가 권하는 논리 값의 쓰임, 이 사전의 설명).",
    "사용자가 입력하는 칸에는 dir=\"auto\"를 줘 내용 방향을 스스로 알아내게 한다(W3C).",
  ],
  confusables: [
    { slug: "language-switcher", diff: "언어 전환은 언어를 고르는 부품이고, 양방향 배치는 RTL 언어를 골랐을 때 화면 전체를 뒤집는 규칙이다." },
  ],
  prompts: {
    ko: "아랍어를 고르면 화면을 RTL로 바꿔 줘: <html dir=\"rtl\" lang=\"ar\">, 여백·정렬은 margin-inline-start·text-align: start 같은 논리 속성으로. 뒤로 가기 화살표·진행 막대는 뒤집고, 로고·사진·체크 표시는 뒤집지 마.",
    en: "When Arabic is selected, switch the page to RTL: <html dir=\"rtl\" lang=\"ar\">, use logical properties (margin-inline-start, text-align: start) for spacing and alignment. Flip back arrows and progress bars, but never logos, photos or check marks.",
    wrong: [
      { text: "아랍어일 때 화면 전체를 transform: scaleX(-1)로 뒤집어 줘", why: "글자·사진·로고까지 거울상이 되어 읽을 수 없다. HIG는 사진·로고를 뒤집지 말라고 한다. '양방향 배치(dir=\"rtl\" + 논리 속성)'로 말한다." },
      { text: "CSS direction: rtl로 방향을 바꿔 줘", why: "W3C는 기본 방향을 CSS로 정하지 말고 HTML dir 속성으로 정하라고 한다." },
    ],
  },
  anatomy: {
    markup: ["<html dir=\"rtl\" lang=\"ar\">. 중간에 방향이 바뀌는 구조 요소에만 dir. 입력·삽입 글에는 dir=\"auto\"(W3C).", "left/right 대신 inline-start/inline-end 논리 속성."],
    aria: ["dir·lang 속성이 화면 낭독기에 방향과 언어를 알린다. ARIA로 따로 알릴 것은 없다(이 사전의 설명)."],
    keyboard: ["RTL에서는 화살표 키의 앞뒤도 화면 방향을 따른다 — 가로 탭·슬라이더에서 → 가 '이전'이 되는지 확인한다(이 사전의 설명)."],
  },
  sources: [
    { title: "Apple HIG — Right to left", url: "https://developer.apple.com/design/human-interface-guidelines/right-to-left" },
    { title: "W3C Internationalization — Structural markup and right-to-left text in HTML", url: "https://www.w3.org/International/questions/qa-html-dir" },
  ],
};

export default term;
