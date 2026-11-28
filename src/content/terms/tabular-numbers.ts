import type { Term } from "../schema";

const term: Term = {
  slug: "tabular-numbers",
  nameKo: "고정폭 숫자",
  nameEn: "Tabular numbers",
  category: "style",
  subcategory: "typography",
  aliases: ["고정폭 숫자", "표 숫자", "타뷸러 숫자", "숫자 폭 맞추기", "tabular numbers", "tabular figures", "tabular-nums", "monospaced numbers", "font-variant-numeric"],
  tagline: "숫자마다 폭이 같아 자리가 흔들리지 않는다",
  summary:
    "모든 숫자(0~9)가 같은 폭을 갖는 숫자 모양. GOV.UK는 '각 숫자에 같은 폭을 주는 다른 모양'이라 하고, 서로 비교할 숫자(표의 수, 참조 번호)를 읽기 쉽게 하며 카운터처럼 바뀌는 숫자에 쓰면 숫자가 옆으로 움직이지 않는다고 쓴다. 머티리얼 3는 '표나 시계처럼 값이 자주 바뀌는 곳에는 비례 숫자 대신 고정폭 숫자(tabular figures, monospaced numbers)를 쓰라'며 값이 바뀔 때 배치가 밀리지 않게 한다고 한다. CSS에서는 font-variant-numeric: tabular-nums로 켠다(MDN) — 글꼴에 이 모양이 들어 있어야 한다.",
  kinds: {
    parent: "숫자 폭 (MDN font-variant-numeric)",
    children: [
      { name: "비례 숫자 proportional-nums", note: "1은 좁고 0은 넓게 — 글 속 숫자에 자연스럽다" },
      { name: "고정폭 숫자 tabular-nums", note: "모든 숫자 폭이 같다 — 표·시계·카운터" },
    ],
  },
  usage: [
    "표의 금액·수량 열, 시계·타이머, 카운트 업, 주문 번호처럼 자리를 맞춰 비교하거나 값이 계속 바뀌는 숫자(GOV.UK·머티리얼 3).",
    "Butterick: 숫자 열을 맞추려고 고정폭 글꼴을 쓸 필요는 없다 — 대부분의 비례 글꼴에 고정폭 숫자가 들어 있다.",
    "차트 세로축 눈금 숫자도 오른쪽 맞춤 — GSS 'Right align values on y-axis'. 고정폭 숫자면 자릿수가 줄을 맞춘다.",
  ],
  confusables: [
    { slug: "monospaced-font", diff: "고정폭 글꼴은 글자·기호·숫자 모두 폭이 같은 글꼴이고, 고정폭 숫자는 보통 글꼴 안에서 숫자만 폭을 맞춘 모양이다(Butterick: 대부분의 비례 글꼴에 들어 있다)." },
    { slug: "count-up", diff: "카운트 업은 숫자가 올라가는 움직임이고, 고정폭 숫자는 그때 자릿수 폭이 흔들리지 않게 하는 글자 설정이다 — GOV.UK는 카운터에 고정폭 숫자를 쓰라고 한다." },
  ],
  prompts: {
    ko: "주문 내역 표의 금액·수량 열과 상단 타이머에 font-variant-numeric: tabular-nums를 켜 줘. 금액은 오른쪽 정렬해서 자리가 세로로 맞게 하고, 본문 속 숫자는 그대로 둬.",
    en: "Turn on font-variant-numeric: tabular-nums for the amount and quantity columns in the order table and for the timer at the top. Right-align amounts so digits line up vertically; leave numbers in body text as is.",
    wrong: [
      { text: "숫자를 고정폭 글꼴로 바꿔 줘", slug: "monospaced-font", why: "글꼴 전체가 바뀌어 숫자만 다른 모양이 된다. 같은 글꼴의 고정폭 숫자(tabular-nums)를 말한다." },
    ],
  },
  anatomy: {
    markup: ["font-variant-numeric: tabular-nums; (또는 font-feature-settings: \"tnum\") — 글꼴에 고정폭 숫자가 있어야 보인다(이 사전의 설명). GOV.UK는 govuk-!-font-tabular-numbers 클래스."],
    aria: ["숫자 모양만 바뀌므로 읽히는 값은 같다. 계속 바뀌는 숫자(타이머)를 화면 낭독기에 매번 읽히게 하지는 않는다(이 사전의 설명)."],
    keyboard: ["글자 모양이라 키보드 동작은 바뀌지 않는다."],
  },
  sources: [
    { title: "GOV.UK Design System — Font override classes (Tabular numbers)", url: "https://design-system.service.gov.uk/styles/font-override-classes/" },
    { title: "Material Design 3 — Applying type (Tabular numbers)", url: "https://m3.material.io/styles/typography/applying-type" },
    { title: "MDN — font-variant-numeric", url: "https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/font-variant-numeric" },
    { title: "Butterick's Practical Typography — Monospaced fonts", url: "https://practicaltypography.com/monospaced-fonts.html" },
    { title: "Analysis Function (GSS) — Data visualisation: charts", url: "https://analysisfunction.civilservice.gov.uk/policy-store/data-visualisation-charts/" },
  ],
};

export default term;
