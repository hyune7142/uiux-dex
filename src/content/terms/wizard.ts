import type { Term } from "../schema";

const term: Term = {
  slug: "wizard",
  nameKo: "위저드",
  nameEn: "Wizard / Multi-step form",
  category: "layout-patterns",
  subcategory: "flow",
  aliases: ["다단계 폼", "단계별 입력", "단계별 신청", "마법사", "한 화면 한 질문", "여러 단계 양식", "wizard", "multi-step form", "multistep form", "step-by-step form", "one thing per page"],
  tagline: "긴 입력을 순서 있는 단계로 나눠 한 단계씩 묻는 흐름",
  summary:
    "하나의 목표를 이루는 긴 입력을 여러 단계로 나눠, 한 번에 한 단계씩 보여 주며 앞으로 이끄는 흐름. 닐슨 노먼 그룹(Raluca Budiu, 2017)은 위저드를 '사용자가 정해진 순서로 정보를 넣고, 뒤 단계가 앞 단계에서 넣은 정보에 따라 달라질 수 있는 단계별 과정'으로 정의하고, 처음 하거나 드물게 하는 일에 쓰며, 단계 목록과 지금 단계를 보여 주고, 순서를 지키게 하고, 중간에 나가도 저장해 이어 하게 하라고 한다. 같은 글은 'Next'·'Previous' 같은 일반 버튼 이름보다 다음에 할 일을 버튼에 쓰는 편이 낫다고 한다. ui-patterns.com은 단계마다 목적을 알리는 제목, 쉬운 말, 끝나기 전 고른 내용의 요약, 좋은 기본값을 권한다. 같은 위저드를 거듭 써야 하면 금세 성가셔질 수 있다(닐슨 노먼 그룹).",
  usage: [
    "가입·신청·설정처럼 처음 하거나 드물게 하는 긴 입력. 거듭 쓰면 금세 성가시고 지나치게 통제하는 느낌이 들 수 있으니, 지난번 선택을 다음 기본값으로 쓰는 것을 고려하고(\"Consider reusing the user's selections from previous use as the defaults\"), 자주 반복하는 사용자에게는 더 빠른 다른 입력 방법을 함께 준다(\"consider offering them another faster alternative for inputting their data\") — 둘 다 닐슨 노먼 그룹.",
    "단계 목록과 지금 단계를 보여 주고, 앞 단계 답에 따라 다음 단계를 바꾼다(닐슨 노먼 그룹). 마지막에 고른 내용을 요약해 다시 확인하게 한다(ui-patterns.com).",
    "GOV.UK 디자인 시스템의 질문 페이지(Question pages)는 한 화면에 한 가지를 묻는 방식(one thing per page)으로, 화면마다 뒤로 링크·그 질문의 제목·'Continue'(‘Next’가 아니라) 버튼을 두고, 진행 표시는 시험해 보고 도움이 될 때만 넣으라고 한다.",
  ],
  confusables: [
    { slug: "step-indicator", diff: "단계 표시기는 '① 배송 ② 결제'처럼 지금 위치를 보여 주는 부품 하나다. 위저드는 그 표시와 단계별 화면·이전·다음 버튼을 묶은 흐름 전체다." },
    { slug: "single-column-form", diff: "한 단 폼은 한 화면 안에서 입력칸을 한 줄로 쌓는 배치다. 위저드는 입력을 여러 화면(단계)으로 나누고, 각 단계 안은 한 단 폼으로 쌓을 수 있다." },
    { slug: "progressive-disclosure", diff: "닐슨 노먼 그룹(점진적 공개 글)은 위저드를 '단계적 공개(staged disclosure)'의 대표 예로 든다. 점진적 공개는 대부분 첫 화면에서 끝나고 고급 설정만 원할 때 펼치며, 위저드는 모든 단계를 순서대로 거친다." },
    { slug: "task-list-screen", diff: "작업 목록 화면은 여러 작업을 목록으로 보여 주고 가능하면 아무 순서로 하게 한다(GOV.UK). 위저드는 정해진 순서대로 한 단계씩 앞으로 나아간다." },
    { slug: "commitment-consistency", diff: "일관성 원리는 처음의 작은 약속이 다음 행동으로 이어지게 하는 설득 원리다. 위저드의 첫 단계를 쉽고 부담 적게 두면 그 원리가 돕는다 — 이 사전의 설명." },
    { slug: "hard-to-cancel", diff: "해지 방해는 해지 절차를 가입보다 길고 복잡하게 만드는 다크 패턴이다. 해지에 위저드처럼 여러 단계를 늘어놓으면 FTC가 말한 '지루하고 시간이 드는 해지 절차'가 된다 — 이 사전의 설명." },
  ],
  prompts: {
    ko: "배송 신청 위저드를 만들어 줘. 위에 단계 목록(<ol>, 지금 단계는 aria-current=\"step\"), 1단계 '받는 방법'(택배·매장 수령), 2단계는 1단계 답에 따라 '받는 시간' 또는 '매장 고르기'로 바뀌고, 3단계 '확인'에서 고른 내용을 요약하고 바꾸기 링크. 버튼은 '이전'과 '다음: 받는 시간'처럼 다음에 할 일을 쓰고, 마지막은 '신청하기'. 단계를 옮기면 그 단계 제목으로 초점.",
    en: "Build a delivery request wizard: a step list on top (<ol>, current step aria-current=\"step\"); step 1 'How to receive' (delivery or store pickup); step 2 switches to 'Delivery time' or 'Choose a store' depending on step 1; step 3 'Check' summarises the answers with change links. Buttons are 'Back' and a forward button naming the next task like 'Next: delivery time', ending with 'Submit request'. Move focus to the step heading on each step change.",
    wrong: [
      { text: "가입 폼에 1 2 3 단계 표시 넣어 줘", slug: "step-indicator", why: "단계 표시 줄만 나오고 입력을 단계로 나누지는 않는다. 화면을 단계로 나누려면 '위저드(다단계 폼)'라고 말한다." },
      { text: "긴 폼을 한 줄로 쌓아 줘", slug: "single-column-form", why: "한 화면에 모든 칸을 한 단으로 쌓은 폼이 나온다. 단계마다 화면을 나누려면 '위저드'." },
    ],
  },
  anatomy: {
    markup: [
      "단계 목록 <ol>(끝낸 단계·지금 단계·남은 단계) → 지금 단계의 <form>(<fieldset>과 <legend>로 묻는 것) → '이전' <button>·'다음: …' <button>.",
      "마지막 단계는 답 요약 <dl>과 '신청하기' 버튼.",
    ],
    aria: [
      "지금 단계는 aria-current=\"step\".",
      "이 사전의 체험: 단계를 옮기면 그 단계의 질문(legend)으로 초점을 옮기고, 신청 결과는 role=\"status\"로 읽는다.",
    ],
    keyboard: ["Tab으로 선택지·버튼을 지나고, 라디오 묶음 안에서는 화살표 키로 고른다. Enter로 다음 단계."],
  },
  sources: [
    { title: "Nielsen Norman Group — Wizards: Definition and Design Recommendations", url: "https://www.nngroup.com/articles/wizards/" },
    { title: "Nielsen Norman Group — Progressive Disclosure", url: "https://www.nngroup.com/articles/progressive-disclosure/" },
    { title: "ui-patterns.com — Wizard", url: "https://ui-patterns.com/patterns/Wizard" },
    { title: "GOV.UK Design System — Question pages", url: "https://design-system.service.gov.uk/patterns/question-pages/" },
  ],
};

export default term;
