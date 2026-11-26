import type { Term } from "../schema";

const N = "https://www.nngroup.com/articles/";

const term: Term = {
  slug: "usability-heuristics",
  nameKo: "닐슨의 10가지 사용성 휴리스틱",
  nameEn: "10 usability heuristics",
  category: "ux-principles",
  subcategory: "interaction",
  aliases: ["닐슨의 10가지 사용성 휴리스틱", "사용성 휴리스틱", "닐슨 휴리스틱", "10 usability heuristics", "usability heuristics", "Nielsen's heuristics", "Nielsen-Molich heuristics"],
  tagline: "화면을 점검하는 10가지 경험칙",
  summary:
    "제이콥 닐슨(Jakob Nielsen)의 상호작용 설계 10가지 일반 원칙. 구체적인 사용성 지침이 아니라 넓은 경험칙(rules of thumb)이라 '휴리스틱'이라 부른다(NN/g). 닐슨이 롤프 몰리치(Rolf Molich)와 1990년 휴리스틱 평가용으로 처음 만들고, 1994년 사용성 문제 249개의 요인 분석으로 다듬었다 — 2020년 설명·예를 보탰지만 10가지 자체는 1994년부터 그대로다(NN/g). IxDF는 휴리스틱 평가(전문가가 경험칙으로 화면을 훑어 문제를 찾는 방법)에서 가장 흔히 쓰는 도구라고 쓴다.",
  table: {
    head: ["번호", "원문 이름 (NN/g)", "한국어", "NN/g 정의 요약", "NN/g 개별 글"],
    rows: [
      ["1", "Visibility of System Status", "시스템 상태 가시성", "적절한 피드백으로, 알맞은 시간 안에, 지금 무슨 일이 일어나는지 늘 알린다", "/articles/visibility-system-status/"],
      ["2", "Match Between the System and the Real World", "시스템과 현실 세계의 일치", "내부 용어가 아니라 사용자의 말·개념을 쓰고, 현실의 관례대로 자연스러운 순서로 보여 준다", "/articles/match-system-real-world/"],
      ["3", "User Control and Freedom", "사용자 통제와 자유", "실수로 한 동작에서 긴 과정 없이 빠져나올 '비상구'를 분명히 둔다 — 실행 취소·다시 실행, 취소 버튼", "/articles/user-control-and-freedom/"],
      ["4", "Consistency and Standards", "일관성과 표준", "다른 말·상황·동작이 같은 뜻인지 고민하게 하지 않는다. 플랫폼·업계 관례를 따른다", "/articles/consistency-and-standards/"],
      ["5", "Error Prevention", "오류 예방", "좋은 오류 메시지보다 문제를 애초에 막는 설계가 낫다 — 오류가 나기 쉬운 조건을 없애거나, 실행 전에 확인을 받는다", "/articles/slips/"],
      ["6", "Recognition Rather than Recall", "회상보다 재인", "요소·동작·선택지를 보이게 해 기억 부담을 줄인다", "/articles/recognition-and-recall/"],
      ["7", "Flexibility and Efficiency of Use", "사용의 유연성과 효율성", "초보에게는 숨긴 지름길로 숙련자를 빠르게 하고, 자주 하는 동작을 맞춤 설정하게 한다", "/articles/flexibility-efficiency-heuristic/"],
      ["8", "Aesthetic and Minimalist Design", "심미적이고 간결한 디자인", "관련 없거나 드물게 필요한 정보를 넣지 않는다 — 덧붙인 정보는 필요한 정보와 경쟁해 눈에 덜 띄게 한다", "/articles/aesthetic-minimalist-design/"],
      ["9", "Help Users Recognize, Diagnose, and Recover from Errors", "오류를 알아보고 진단하고 복구하도록 돕기", "오류 메시지는 쉬운 말로(오류 코드 없이) 문제를 정확히 짚고 해결책을 제안한다", "/articles/error-message-guidelines/"],
      ["10", "Help and Documentation", "도움말과 문서", "설명이 필요 없는 것이 가장 좋지만, 필요하면 찾기 쉽고 과제에 맞춘, 구체적 단계를 적은 짧은 도움말을 둔다", "/articles/help-and-documentation/"],
    ],
  },
  usage: [
    "휴리스틱 평가(IxDF): 전문가 몇 명이 따로 화면을 훑으며 어긴 휴리스틱을 적고, 모아서 심각도 순으로 정리한다. IxDF는 평가자 3~5명을 권하고, 실제 사용자 시험을 대신하지는 못한다고 쓴다 — 한 비교 연구(Bailey 외)에서 휴리스틱 평가가 찾은 '문제'의 43%는 실제 문제가 아니었다.",
    "4번 '일관성과 표준'의 설명에서 NN/g는 제이콥의 법칙(사용자는 대부분의 시간을 다른 제품에서 보낸다)을 근거로 든다. 내부 일관성(한 제품 안)과 외부 일관성(업계 관례)을 둘 다 지킨다.",
    "5번 '오류 예방'은 오류를 슬립(주의 부족으로 생기는 무의식적 오류)과 착오(멘탈 모델과 설계가 어긋나 생기는 의식적 오류) 두 가지로 나눈다(NN/g) — 실수와 착오 항목 참고.",
    "8번 '심미적이고 간결한 디자인'은 플랫 디자인을 하라는 뜻이 아니라, 내용과 시각 디자인을 핵심에 맞추라는 뜻이다(NN/g). 보기 좋은 디자인을 더 쓰기 쉽다고 '느끼는' 심미적 사용성 효과와는 다른 이야기다 — 이 사전의 설명.",
    "10번 '도움말과 문서'는 필요한 순간 그 자리에서 보여 주라고 한다(NN/g) — 맥락 도움말(토글팁 등)이 그런 예다.",
  ],
  confusables: [
    { slug: "recognition-over-recall", diff: "회상보다 재인은 10가지 중 6번째 원칙 하나를 따로 다룬 항목이다(NN/g·IxDF)." },
    { slug: "undo", diff: "실행 취소는 UI 패턴이고, 3번 '사용자 통제와 자유'가 그 근거다 — NN/g는 이 원칙의 팁으로 '실행 취소와 다시 실행 지원'을 든다." },
    { slug: "jakobs-law", diff: "제이콥의 법칙은 '사용자는 다른 사이트에서 익힌 대로 기대한다'는 법칙이고, 4번 '일관성과 표준'은 그 기대에 맞춰 관례를 따르라는 원칙이다. NN/g는 4번의 설명에서 제이콥의 법칙을 근거로 든다." },
    { slug: "aesthetic-usability-effect", diff: "8번 '심미적이고 간결한 디자인'은 관련 없는 정보를 빼라는 설계 원칙이고, 심미적 사용성 효과는 보기 좋은 디자인을 더 쓰기 쉽다고 지각하는 현상이다. 이름은 비슷해도 다른 개념이다 — 이 사전의 설명." },
    { slug: "toggletip", diff: "토글팁은 그 자리에서 여는 도움말 UI이고, 10번 '도움말과 문서'는 도움말을 필요한 순간 그 자리에서 보여 주라는 원칙이다(NN/g)." },
    { slug: "slips-and-mistakes", diff: "실수와 착오는 5번 '오류 예방'이 나누는 두 오류 유형을 자세히 다룬 항목이다." },
    { slug: "minimalism", diff: "8번 '심미적이고 간결한 디자인'은 관련 없는 정보를 빼라는 사용성 원칙이고, 미니멀리즘은 덜어 내기를 겉모습 전체로 밀고 간 시각 스타일이다(NN/g: 112곳 분석의 특징 — 플랫·제한된 색·적은 요소·여백·극적인 글자)." },
  ],
  prompts: {
    ko: "이 설정 화면을 닐슨의 10가지 사용성 휴리스틱으로 평가해 줘. 문제마다 어긴 휴리스틱 번호와 이름, 화면의 위치, 심각도(높음·중간·낮음), 고칠 방법을 표로 정리하고 심각도 순으로 정렬해 줘.",
    en: "Run a heuristic evaluation of this settings screen against Nielsen's 10 usability heuristics. For each issue list the violated heuristic (number and name), where it occurs, severity (high/medium/low) and a fix, in a table sorted by severity.",
    wrong: [
      { text: "휴리스틱 평가를 했으니 사용자 시험은 안 해도 돼", why: "IxDF는 휴리스틱 평가가 실제 사용자 시험을 대신하지 못한다고 쓴다. 둘을 함께 쓴다." },
      { text: "8번 원칙대로 화면을 예쁘게 다듬어 줘", slug: "aesthetic-usability-effect", why: "8번은 꾸미기가 아니라 관련 없는 정보를 빼라는 원칙이다. 보기 좋으면 쓰기 쉽다고 느끼는 것은 심미적 사용성 효과다." },
    ],
  },
  anatomy: {
    markup: ["UI 구성 요소가 아니라 평가·설계 원칙 묶음이다. 화면에서는 진행 표시(1), 쉬운 말(2), 취소·실행 취소(3), 관례를 따른 배치(4), 확인·제약(5), 보이는 선택지(6), 단축키(7), 덜어 낸 화면(8), 알기 쉬운 오류 메시지(9), 맥락 도움말(10)로 나타난다."],
    aria: ["1번 시스템 상태는 화면 낭독기에도 알린다 — 저장·업로드 결과는 role=\"status\", 급한 오류는 role=\"alert\"."],
    keyboard: ["7번 지름길(단축키)은 숨은 기능일 뿐 유일한 길이 되지 않게, 같은 일을 하는 보이는 버튼·메뉴도 둔다."],
  },
  sources: [
    { title: "Nielsen Norman Group — 10 Usability Heuristics for User Interface Design", url: `${N}ten-usability-heuristics/` },
    { title: "Interaction Design Foundation — Heuristic Evaluation", url: "https://ixdf.org/literature/topics/heuristic-evaluation" },
    { title: "NN/g — #1 Visibility of System Status", url: `${N}visibility-system-status/` },
    { title: "NN/g — #2 Match Between the System and the Real World", url: `${N}match-system-real-world/` },
    { title: "NN/g — #3 User Control and Freedom", url: `${N}user-control-and-freedom/` },
    { title: "NN/g — #4 Consistency and Standards", url: `${N}consistency-and-standards/` },
    { title: "NN/g — #5 Preventing User Errors: Avoiding Unconscious Slips", url: `${N}slips/` },
    { title: "NN/g — #6 Memory Recognition and Recall in User Interfaces", url: `${N}recognition-and-recall/` },
    { title: "NN/g — #7 Flexibility and Efficiency of Use", url: `${N}flexibility-efficiency-heuristic/` },
    { title: "NN/g — #8 Aesthetic and Minimalist Design", url: `${N}aesthetic-minimalist-design/` },
    { title: "NN/g — #9 Error-Message Guidelines", url: `${N}error-message-guidelines/` },
    { title: "NN/g — #10 Help and Documentation", url: `${N}help-and-documentation/` },
  ],
};

export default term;
