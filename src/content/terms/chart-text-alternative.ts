import type { Term } from "../schema";

const term: Term = {
  slug: "chart-text-alternative",
  nameKo: "차트 대체 설명(긴 설명·데이터 표)",
  nameEn: "Text alternative for charts",
  category: "components",
  subcategory: "chart-parts",
  aliases: ["차트 대체 설명", "차트 대체 텍스트", "차트 alt", "긴 설명", "데이터 표 대체", "오디오 그래프", "chart alt text", "long description", "data table alternative", "chart accessibility", "audio graphs"],
  tagline: "차트의 내용을 글·표로 함께 전하는 짧은·긴 설명",
  summary:
    "차트를 볼 수 없는 사람도 같은 내용을 얻게 하는 글 설명과 데이터 표. W3C: 그래프·차트 같은 복잡한 그림은 두 부분짜리 대체 텍스트가 필요하다 — 첫째는 그림을 알아보게 하는 짧은 설명, 둘째는 핵심 정보를 글로 옮긴 긴 설명. USWDS: 시각화의 정보를 화면 낭독기가 읽을 수 있는 데이터 표로 주되, 데이터 표가 시각화와 같은 이야기를 전하지는 않는다. GSS: 차트의 데이터 표나 차트가 전하는 메시지의 글 설명으로 준다. 애플 HIG: Audio Graphs를 쓰지 않으면 차트 구조와 목적의 개요를 따로 준다.",
  kinds: {
    parent: "차트 대체 설명",
    children: [
      { name: "짧은 설명", note: "그림 이름 — 무엇에 대한 차트이고 핵심이 무엇인지(W3C)." },
      { name: "긴 설명", note: "추세·최고·최저 같은 핵심을 글로(W3C, GSS)." },
      { name: "데이터 표", note: "같은 값을 표로(USWDS, GSS). 데이터 내려받기도(GSS)." },
      { name: "오디오 그래프", note: "VoiceOver가 값을 소리 높낮이로 들려준다(애플 HIG Audio Graphs)." },
    ],
  },
  usage: [
    "대시보드·보고서의 모든 차트에 — 짧은 설명은 꼭, 값이 중요하면 표도.",
    "짧은 설명에는 '막대 차트'라는 모양보다 '웹과 앱은 늘고 매장은 제자리' 같은 결론을 적는다(이 사전의 설명).",
    "표를 눈에 보이게 둘지(펼치기) 화면 낭독기에만 둘지는 대상에 따라 — USWDS는 화면 낭독기용 숨은 표 예를 든다.",
  ],
  confusables: [
    { slug: "data-table", diff: "데이터 표는 값을 줄과 칸으로 늘어놓는 컴포넌트다. 차트 대체 설명은 차트와 같은 내용을 전하려고 짧은 설명·긴 설명·데이터 표를 묶어 주는 방법." },
    { slug: "use-of-color", diff: "색에만 의존하지 않기는 색 말고도 모양·글로 구별하라는 원리다. 차트 대체 설명은 차트 전체를 볼 수 없는 사람에게 내용을 글로 전하는 방법." },
  ],
  prompts: {
    ko: "채널별 월 가입자 차트에 대체 설명을 넣어 줘: <svg role=\"img\">에 짧은 설명 '채널별 월 가입자 막대 차트. 6월까지 웹과 앱은 늘고 매장은 제자리예요.', aria-describedby로 차트 아래 긴 설명 문단을 잇고, '데이터 표 보기' 단추로 같은 값의 <table>(caption·th scope)을 펼쳐 줘.",
    en: "Add a text alternative to the sign-ups chart: give the <svg role=\"img\"> a short description ('Monthly sign-ups by channel bar chart. Web and app grew through June; store stayed flat.'), link a long-description paragraph below via aria-describedby, and add a 'Show data table' button that expands a <table> with caption and scoped headers.",
    wrong: [
      { text: "차트에 alt 넣어 줘", why: "'chart' 같은 한 낱말 이름이 붙기 쉽다. 짧은 설명에 결론, 긴 설명이나 데이터 표까지 말한다(W3C 두 부분 설명)." },
    ],
  },
  anatomy: {
    markup: ["<figure> 안 <svg role=\"img\" aria-label> + 긴 설명 <p id> + 펼치는 <table>(caption, th scope)(이 사전의 체험)."],
    aria: ["svg에 aria-label(짧은 설명)과 aria-describedby(긴 설명). 표시마다 이름을 주는 대화형 차트라면 role=group으로 바꾼다(이 사전의 체험)."],
    keyboard: ["'데이터 표 보기'는 aria-expanded 단추 — Enter·Space로 펼치고 접는다(이 사전의 체험)."],
  },
  sources: [
    { title: "W3C WAI — Complex Images (Images Tutorial)", url: "https://www.w3.org/WAI/tutorials/images/complex/" },
    { title: "U.S. Web Design System — Data visualizations", url: "https://designsystem.digital.gov/components/data-visualizations/" },
    { title: "Analysis Function (GSS) — Data visualisation: charts", url: "https://analysisfunction.civilservice.gov.uk/policy-store/data-visualisation-charts/" },
    { title: "Apple Human Interface Guidelines — Charts", url: "https://developer.apple.com/design/human-interface-guidelines/charts" },
  ],
};

export default term;
