import type { Term } from "../schema";

const term: Term = {
  slug: "doherty-threshold",
  nameKo: "도허티 임계",
  nameEn: "Doherty threshold",
  category: "ux-principles",
  subcategory: "ux-law",
  aliases: ["도허티 임계", "도허티 임곗값", "도허티 문턱", "Doherty threshold", "400ms 규칙", "응답 400ms", "응답 속도", "응답 시간 한계", "response time limits"],
  tagline: "응답이 1초 안쪽으로 빨라지면 작업 흐름이 끊기지 않는다",
  summary:
    "컴퓨터가 사람을 기다리게 하지 않을 만큼(대략 0.4초 안쪽) 빠르게 응답하면 사람의 작업 속도가 크게 오른다는 원리. IBM의 도허티와 타드하니(Walter J. Doherty & Arvind J. Thadhani, 1982)가 낸 보고서에서 왔다: 시스템 응답이 3초일 때 개발자는 시간당 약 180건을 처리했는데 0.3초로 줄이자 371건으로 106% 늘었다. '400ms'라는 숫자는 이 결과를 정리한 대중적 표현이다(Laws of UX).",
  usage: [
    "근거의 무게: 원전은 동료 심사 실험이 아니라 1980년대 메인프레임 작업 현장의 측정을 담은 IBM 보고서다. 더 널리 쓰는 기준은 Nielsen Norman Group의 응답 시간 세 한계 — 0.1초(즉시 반응으로 느낌), 1초(생각의 흐름이 이어짐), 10초(주의가 머무는 한계)다.",
    "실제로 빠르게 하기가 먼저다. 그다음에 체감 속도를 지킨다 — 누르는 즉시 눌림 표시, 결과를 미리 반영(낙관적 갱신), 1초가 넘으면 스피너나 스켈레톤, 10초가 넘으면 진행 막대와 취소 버튼.",
    "기다림을 숨기려 일부러 꾸밈 애니메이션을 길게 넣지 않는다. 움직임이 응답을 늦추면 도허티 임계를 스스로 깨는 셈이다.",
  ],
  confusables: [
    { slug: "duration", diff: "도허티 임계는 누른 뒤 시스템이 응답하기까지의 시간이고, 지속 시간은 응답으로 나온 움직임 하나가 재생되는 길이다." },
    { slug: "fitts-law", diff: "피츠의 법칙은 사람이 목표까지 옮겨 누르는 시간이고, 도허티 임계는 누른 뒤 시스템이 응답하는 시간이다." },
    { slug: "spinner", diff: "스피너는 기다리는 동안 '처리 중'을 알리는 표시이고, 도허티 임계는 그런 표시가 필요 없을 만큼 빨리 응답하자는 기준이다. 1초가 넘으면 스피너를 보인다." },
    { slug: "skeleton", diff: "스켈레톤은 느린 응답을 덜 지루하게 느끼게 하는 자리 표시이고, 도허티 임계는 응답 자체를 0.4초 안쪽으로 줄이자는 기준이다." },
  ],
  prompts: {
    ko: "검색 화면을 도허티 임계에 맞춰 줘. 글자를 칠 때마다 0.1초 안에 입력이 보이고, 결과는 0.4초 안쪽을 목표로 해. 1초가 넘으면 결과 자리에 스켈레톤을, 10초가 넘으면 진행 상황과 취소 버튼을 보여 줘. 꾸밈 애니메이션으로 결과를 늦추지 마.",
    en: "Tune the search screen to the Doherty threshold: echo every keystroke within 0.1s and aim for results under 0.4s. If it takes over 1s show a skeleton in the results area; over 10s show progress and a cancel button. Don't delay results with decorative animation.",
    wrong: [
      { text: "로딩 중에 스피너 넣어 줘", slug: "spinner", why: "기다림을 알리는 표시만 생긴다. 도허티 임계는 기다림 자체를 줄이자는 기준이다." },
      { text: "버튼을 크게 해서 빠르게 느끼게", slug: "fitts-law", why: "누르기까지의 이동 시간(피츠)이다. 누른 뒤 응답 속도와는 다르다." },
    ],
  },
  anatomy: {
    markup: [
      "UI 구성 요소가 아니라 설계 기준이다. 화면에서는 누름 즉시 반응(:active 상태, 낙관적 갱신), 지연 표시(스피너·스켈레톤·진행 막대), 미리 불러오기(<link rel=\"prefetch\">)로 나타난다.",
      "지연 표시는 바로 띄우지 말고 약 0.3~1초 뒤에 띄워 빠른 응답에서 깜빡이지 않게 한다.",
    ],
    aria: [
      "결과가 바뀌면 role=\"status\"(aria-live=\"polite\")로 '결과 12개'처럼 알린다(WCAG 4.1.3). 기다리는 동안은 aria-busy=\"true\".",
      "응답이 늦다고 시간 제한을 두어 입력을 끊지 않는다(WCAG 2.2.1).",
    ],
    keyboard: ["키 조작은 없다. 응답을 기다리는 동안에도 초점이 사라지거나 엉뚱한 곳으로 튀지 않게 하고, 결과가 오면 초점을 함부로 옮기지 않는다."],
  },
  sources: [
    { title: "Laws of UX — Doherty Threshold", url: "https://lawsofux.com/doherty-threshold/" },
    { title: "IBM (1982) — The Economic Value of Rapid Response Time (Computer History Museum 보관본)", url: "https://archive.computerhistory.org/resources/access/text/2024/03/102751398-05-01-acc.pdf" },
    { title: "Nielsen Norman Group — Response Times: The 3 Important Limits", url: "https://www.nngroup.com/articles/response-times-3-important-limits/" },
  ],
};

export default term;
