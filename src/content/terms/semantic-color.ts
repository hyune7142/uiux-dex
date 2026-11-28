import type { Term } from "../schema";

const term: Term = {
  slug: "semantic-color",
  nameKo: "시맨틱 색",
  nameEn: "Semantic colors",
  category: "style",
  subcategory: "color",
  aliases: ["시맨틱 색", "상태 색", "의미 색", "기능 색", "피드백 색", "성공 색", "경고 색", "오류 색", "semantic colors", "status colors", "state colors", "functional colours", "feedback colors", "success warning error"],
  tagline: "성공·경고·오류처럼 뜻을 실어 나르는 색",
  summary:
    "성공·경고·오류·정보처럼 메시지의 뜻을 알리는 데만 쓰는 색. 플루언트는 '공유 팔레트의 일부 색은 피드백·상태·긴급함을 알리는 데 쓰이며 이를 시맨틱 색이라 부르고, 늘 중요한 정보를 전해야 한다'고 하고, '위험은 빨강, 주의는 노랑, 긍정적 피드백은 초록'처럼 현실의 연상에 기댄다고 쓴다. USWDS는 상태 색 토큰을 'warning, error 등 상태를 위한 유연하고 접근성 있는 색'이라 하며 info·error·warning·success·emergency·disabled 무리로 나눈다. GOV.UK는 error·success 같은 '기능 색(functional colours)'을 정해진 쓰임에만 쓰라고 하고, 머티리얼 3는 error를 '정적 색'(동적 색 구성에서도 바뀌지 않음)으로 둔다.",
  kinds: {
    parent: "시맨틱 색",
    children: [
      { name: "성공 (success)", note: "좋은 결과 — USWDS success, 애틀래시안 '좋은 결과를 알릴 때'" },
      { name: "경고 (warning)", note: "실수나 오류를 막으려는 주의 — 애틀래시안" },
      { name: "오류·위험 (error·danger)", note: "위험하거나 심각한 오류 상태 — 애틀래시안 danger, 머티리얼 3 error" },
      { name: "정보 (info)", note: "정보 아이콘이나 무언가 진행 중임을 알리는 UI — 애틀래시안 information, USWDS info" },
    ],
  },
  usage: [
    "알림·배너·인라인 오류·상태 표시점처럼 '무슨 일이 있었는지'를 알리는 곳에만 쓴다. 플루언트: '중요한 메시지에 쓰고, 장식에는 쓰지 마라'.",
    "한 화면에서 빨강을 경고로 썼다면 다른 곳에서 다른 뜻으로 쓰지 않는다(NN/g, 애플 HIG '같은 색으로 다른 뜻을 내지 마라').",
    "색과 함께 아이콘·글을 둔다 — 플루언트는 '일관되게 쓰고 다른 표시와 짝지으면' 맥락이 강해지고 인지 부하가 준다고 하고, 애플 HIG는 빨강이 어떤 문화에서는 긍정의 뜻이라고 예를 든다(주식 앱 중국어판).",
    "애틀래시안: 진한 노란 경고 바탕(bold warning backgrounds) 위에는 WCAG AA를 통과하도록 따로 만든 warning.inverse 토큰을 쓴다.",
    "클라우드스케이프는 차트용으로 '상태·심각도를 나타내는 데이터의 색 팔레트(Status and severity palette)'를 따로 둔다.",
  ],
  confusables: [
    { slug: "color-role", diff: "색 역할은 배경·글자·테두리까지 모든 색을 쓰임으로 부르는 체계이고, 시맨틱 색은 그중 '정보의 뜻'(성공·경고·오류·정보)을 가진 역할만 가리킨다." },
    { slug: "interaction-state-color", diff: "상호작용 상태 색은 마우스 올림·누름·고름처럼 조작에 따라 바뀌는 색이다. 시맨틱 색(상태 색)은 '저장됨', '오류'처럼 결과·상황의 뜻을 알리는 색이다 — 둘 다 '상태'라고 불려 헷갈린다." },
    { slug: "use-of-color", diff: "시맨틱 색은 뜻을 실은 색 자체이고, 색에만 의존하지 않기는 그 뜻을 색만으로 전하지 말라는 접근성 기준이다. 빨간 테두리만으로 오류를 알리면 기준을 어긴다." },
    { slug: "accent-color", diff: "애틀래시안은 accent를 '특정한 뜻이 묶이지 않은 색'이라 하고 '색에 의미가 있을 때는 accent를 쓰지 마라'고 한다. 시맨틱 색은 반대로 뜻이 있어야 쓰는 색이다." },
    { slug: "chart-color-palette", diff: "차트 색 팔레트는 데이터 계열·값을 구별하는 색 묶음이다. 의미 색은 성공·경고·오류 같은 상태를 화면 전체에서 같은 색으로 알린다(클라우드스케이프의 상태·심각도 팔레트는 둘이 겹친다)." },
  ],
  prompts: {
    ko: "알림 컴포넌트에 시맨틱 색 4종(성공·경고·오류·정보)을 토큰으로 만들어 줘. 각각 연한 바탕 + 진한 글자·아이콘 짝으로, 바탕과 글자 대비 4.5:1 이상, 아이콘과 제목 글('저장했어요', '확인이 필요해요')을 함께 둬서 색만으로 뜻을 전하지 않게 해 줘.",
    en: "Create semantic color tokens for the alert component — success, warning, error, info — each as a light background with dark text/icon at 4.5:1 or more, always paired with an icon and a title so meaning never relies on color alone.",
    wrong: [
      { text: "에러는 빨간 테두리로만 보여 줘", slug: "use-of-color", why: "색 하나로만 뜻을 전한다. 색을 구분하기 어려운 사람에게는 보이지 않는다 — 오류 문구와 아이콘을 함께 말한다." },
      { text: "강조하고 싶은 카드를 경고 노랑으로 칠해 줘", why: "시맨틱 색을 장식에 쓰면 진짜 경고가 덜 눈에 띄고 뜻이 흐려진다(플루언트 '장식에 쓰지 마라'). 강조는 주색이나 강조색으로 말한다." },
    ],
  },
  anatomy: {
    markup: [
      "이 사전의 설명: --color-success / --color-warning / --color-error / --color-info와 각각의 바탕·글자 짝을 토큰으로 두고, 컴포넌트는 변수만 쓴다.",
      "GOV.UK: hex를 복사하지 말고 기능 함수(govuk-functional-colour(\"error\"))로 쓰며, 그 쓰임이 아닌 곳에서 빨강이 필요하면 팔레트 색(govuk-colour(\"red\"))을 쓴다.",
    ],
    aria: [
      "색만으로 뜻을 전하지 않는다 — 아이콘·글을 함께(플루언트, 애플 HIG).",
      "오류·성공 메시지가 동적으로 나타나면 role=\"alert\"나 role=\"status\"로 화면 낭독기에도 알린다(이 사전의 설명 — 알림·토스트 항목 참고).",
    ],
    keyboard: ["색 체계라 키보드 동작은 바뀌지 않는다."],
  },
  sources: [
    { title: "Fluent 2 — Color (Semantic colors)", url: "https://fluent2.microsoft.design/color" },
    { title: "USWDS — State color tokens", url: "https://designsystem.digital.gov/design-tokens/color/state-tokens/" },
    { title: "Atlassian Design — Color (roles)", url: "https://atlassian.design/foundations/color" },
    { title: "GOV.UK Design System — Colour (functional colours)", url: "https://design-system.service.gov.uk/styles/colour/" },
    { title: "Material Design 3 — Color roles (Error)", url: "https://m3.material.io/styles/color/roles" },
    { title: "Cloudscape — Data visualization colors", url: "https://cloudscape.design/foundation/visual-foundation/data-vis-colors/" },
  ],
};

export default term;
