import type { Term } from "../schema";

const term: Term = {
  slug: "choice-overload",
  nameKo: "선택 과부하",
  nameEn: "Choice overload",
  category: "ux-principles",
  subcategory: "cognitive-bias",
  aliases: ["선택 과부하", "선택의 역설", "선택 과잉", "결정 마비", "choice overload", "paradox of choice", "too many choices", "잼 실험", "보기가 너무 많아 못 고름"],
  tagline: "보기가 너무 많으면 아예 안 고르거나 덜 만족한다",
  summary:
    "보기가 지나치게 많으면 결정을 미루거나 포기하고, 골라도 덜 만족하는 현상. 아이엔가와 레퍼(Iyengar & Lepper, 2000)의 잼 실험이 유명하다. 다만 효과가 늘 나는 것은 아니다 — 50개 실험을 모은 메타분석(Scheibehenne 외, 2010)은 평균 효과가 거의 0이고 연구마다 크게 다르다고 보고했다.",
  usage: [
    "원전 실험: 식료품점 시식대에 잼 24종을 놓았을 때 지나가던 사람의 60%가 멈췄지만 산 사람은 멈춘 사람의 3%였고, 6종을 놓았을 때는 40%가 멈춰 30%가 샀다(Iyengar & Lepper, 2000).",
    "언제 잘 나타나나: 보기끼리 비교하기 어렵고, 고르는 사람이 무엇을 원하는지 확실하지 않고, 빨리 정해야 할 때다. 원하는 것이 분명한 사람에게는 보기가 많은 편이 낫다 — 거르기·정렬·추천으로 범위를 좁혀 주는 것이 '보기를 줄이기'보다 안전하다(Nielsen Norman Group).",
    "'보기는 7개까지' 같은 고정 숫자는 근거가 없다. 추천 하나를 분명히 보여 주고, 나머지는 비교표·거르기로 돕는다.",
  ],
  confusables: [
    { slug: "hicks-law", diff: "힉의 법칙은 보기가 늘수록 고르는 '시간'이 로그 꼴로 는다는 것이고, 선택 과부하는 보기가 너무 많아 고르지 않거나 덜 만족하는 '결과'다." },
    { slug: "millers-law", diff: "밀러의 법칙은 머릿속에 붙들어 두는 양의 한계이고, 선택 과부하는 눈앞의 보기가 너무 많아 결정이 어려워지는 현상이다." },
    { slug: "satisficing", diff: "만족화는 다 비교하지 않고 조건을 채우는 첫 '이만하면 된' 보기를 고르는 결정 방식이고, 선택 과부하는 보기가 너무 많아 결정을 미루거나 덜 만족하는 것이다. 정렬·거르기는 둘 다를 돕는다 — 이 사전의 설명." },
  ],
  prompts: {
    ko: "요금제 화면의 선택 과부하를 줄여 줘. 요금제 12개를 다 펼치지 말고, 사용 목적(개인·팀·기업) 세 갈래로 먼저 고르게 한 뒤 그 안에서 2~3개만 보여 줘. 그중 하나에 '가장 많이 고름' 딱지를 달고, 전체 비교표는 '모두 비교하기' 링크로 열게.",
    en: "Reduce choice overload on the pricing page: instead of listing all 12 plans, let people pick a use case first (Personal, Team, Enterprise), then show only 2–3 plans within it. Tag one as 'Most popular' and keep a full comparison table behind a 'Compare all' link.",
    wrong: [
      { text: "보기를 줄이면 고르는 시간이 줄지?", slug: "hicks-law", why: "고르는 시간은 힉의 법칙이다. 선택 과부하는 결정을 포기하거나 덜 만족하는 결과를 다룬다." },
      { text: "상품을 무조건 6개만 남겨 줘", why: "원하는 게 분명한 사람에게는 오히려 불편하다. 거르기·추천으로 좁혀 주는 편이 낫다." },
    ],
  },
  anatomy: {
    markup: [
      "UI 구성 요소가 아니라 판단 현상이다. 화면에서는 보기 수, 묶음(분류 탭·거르기), 추천 딱지, 비교표(<table>)로 나타난다.",
      "단계를 나눠 범위를 좁히는 흐름(목적 고르기 → 2~3개 비교)으로 만든다.",
    ],
    aria: [
      "거르기로 결과가 바뀌면 '요금제 3개'처럼 개수를 role=\"status\"로 알린다.",
      "비교표는 <th scope>로 머리칸을 잇고, 추천 딱지는 글자로 읽히게 한다.",
    ],
    keyboard: ["키 조작은 없다. 거르기 칩·탭을 키보드로 바꿀 수 있게 하고, 결과로 바로 건너뛰는 길을 둔다."],
  },
  sources: [
    { title: "Nielsen Norman Group — Choice Overload (video)", url: "https://www.nngroup.com/videos/choice-overload/" },
    { title: "Iyengar & Lepper (2000) — When Choice is Demotivating, Journal of Personality and Social Psychology 79", url: "https://faculty.washington.edu/jdb/345/345%20Articles/Iyengar%20%26%20Lepper%20(2000).pdf" },
    { title: "Scheibehenne, Greifeneder & Todd (2010) — Can There Ever Be Too Many Options? A Meta-Analytic Review of Choice Overload", url: "https://econpapers.repec.org/RePEc:oup:jconrs:v:37:y:2010:i:3:p:409-425" },
    { title: "Laws of UX — Choice Overload", url: "https://lawsofux.com/choice-overload/" },
  ],
};

export default term;
