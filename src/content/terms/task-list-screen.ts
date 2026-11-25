import type { Term } from "../schema";

const term: Term = {
  slug: "task-list-screen",
  nameKo: "작업 목록 화면",
  nameEn: "Task list / Setup guide",
  category: "layout-patterns",
  subcategory: "screen-type",
  aliases: ["할 일 체크리스트", "할 일 목록 화면", "작업 목록", "설정 안내", "설정 체크리스트", "시작 체크리스트", "온보딩 체크리스트", "신청 작업 목록", "task list", "task list page", "complete multiple tasks", "setup guide", "onboarding checklist"],
  tagline: "해야 할 여러 작업과 각 상태를 한 화면에 늘어놓는 목록",
  summary:
    "긴 신청·설정을 여러 작업으로 나눠 한 화면에 늘어놓고, 작업마다 '완료'·'시작 전' 같은 상태를 보여 주는 화면. GOV.UK 디자인 시스템(Complete multiple tasks)은 이 화면이 거래에 어떤 작업이 있는지, 어떤 순서로 할지, 무엇을 끝냈는지 이해하게 돕는다고 하며, 여러 번에 걸쳐 끝낼 수도 있는 긴 거래에만 쓰고 먼저 거래를 단순하게 만들어 보라고 한다. 거래를 시작할 때와 돌아올 때마다 이 화면을 보이고, 관련 동작을 '작업'으로 묶어 동사로 시작하는 이름을 붙이며, 상태 이름은 동사가 아닌 형용사로 짧게 쓴다. 다른 작업을 먼저 끝내야 하는 작업은 'Cannot start yet'으로 링크 없이 두고, 가능하면 작업을 아무 순서로 하게 하며, 사용자가 끝냄을 정하게 하려면 작업 끝에 '이 구역을 다 했나요?'를 묻는다. 쇼피파이(Setup guide)는 새 판매자의 첫 설정·구성 작업을 진행 표시가 있는 대화형 체크리스트로 안내하고, 끝낸 작업을 완료로 표시해 진행을 북돋우라고 하며, 예시는 '0 out of 3 steps completed'와 안내 닫기 버튼을 둔다.",
  usage: [
    "여러 번에 걸쳐 끝내는 긴 신청(GOV.UK), 새 사용자의 첫 설정 작업(쇼피파이).",
    "작업마다 상태(완료·시작 전·진행 중·시작할 수 없음)를 붙인다(GOV.UK). 진행 개수는 위에 '3개 중 1개 완료'처럼 보인다(쇼피파이 예시: '0 out of 3 steps completed').",
    "앞 작업을 끝내야 하는 작업은 링크 없이 '시작할 수 없음'으로(GOV.UK).",
  ],
  confusables: [
    { slug: "onboarding", diff: "온보딩은 처음 쓰는 사람에게 실제 화면에 들어가기 전 안내 화면을 넘겨 보여 준다. 작업 목록 화면은 할 일과 상태를 늘어놓고 사용자가 골라 하며, 돌아올 때마다 다시 보인다." },
    { slug: "step-indicator", diff: "단계 표시기는 순서대로 가는 절차의 지금 위치를 보여 주는 줄이다. 작업 목록 화면은 작업마다 상태를 보이고 가능하면 아무 순서로 하게 하는 화면 한 장이다." },
    { slug: "wizard", diff: "위저드는 정해진 순서로 한 단계씩 앞으로 나아간다. 작업 목록 화면은 작업을 늘어놓고 가능하면 아무 순서로 하게 하며(GOV.UK), 작업 하나 안을 위저드처럼 나눌 수 있다." },
  ],
  prompts: {
    ko: "신청서 작업 목록 화면을 만들어 줘. 위에 '4개 중 1개 완료', 작업 목록(<ul>)에 '연락처 적기'·'서류 고르기'·'받는 방법 고르기'·'신청서 보내기', 작업마다 상태(완료·시작 전·시작할 수 없음). 앞 세 개를 다 끝내기 전에는 '신청서 보내기'를 링크 없이 '시작할 수 없음'으로. 작업을 누르면 그 작업 화면에서 '이 구역을 다 했나요?'(예/아니오, 나중에 할게요)를 묻고, 돌아오면 상태를 바꾸고 그 작업 링크로 초점.",
    en: "Build an application task list page: '1 of 4 completed' on top, then a task list (<ul>) with 'Add contact details', 'Choose documents', 'Choose how to receive' and 'Send application', each with a status (Completed, Not yet started, Cannot start yet). Until the first three are done, 'Send application' is unlinked with 'Cannot start yet'. Opening a task asks 'Have you completed this section?' (Yes / No, I'll come back later) and, on return, updates the status and focuses that task's link.",
    wrong: [
      { text: "첫 실행 안내 화면 만들어 줘", slug: "onboarding", why: "넘겨 보는 소개 화면이 나온다. 할 일과 상태를 늘어놓는 화면이면 '작업 목록 화면(할 일 체크리스트)'." },
      { text: "신청 과정에 단계 표시 넣어 줘", slug: "step-indicator", why: "순서대로 가는 진행 줄이 나온다. 작업마다 상태를 보이고 골라 하게 하려면 '작업 목록 화면'." },
    ],
  },
  anatomy: {
    markup: [
      "<h2> 제목 → 진행 <p>('4개 중 1개 완료') → 작업 <ul>(줄마다 작업 이름 링크 + 상태 글, 시작할 수 없는 작업은 링크 없이).",
      "작업 화면 끝: '이 구역을 다 했나요?' <fieldset>(예 / 아니오, 나중에 할게요) → '저장하고 돌아가기' <button>.",
    ],
    aria: [
      "작업 링크에 aria-describedby로 상태 글을 잇는다(GOV.UK 예제).",
      "이 사전의 체험: 작업 화면에서 돌아오면 그 작업 링크로 초점을 돌려주고, 바뀐 상태를 role=\"status\"로 읽는다.",
    ],
    keyboard: ["Tab으로 작업 링크를 지나고 Enter로 연다. 작업 화면의 라디오는 화살표 키."],
  },
  sources: [
    { title: "GOV.UK Design System — Complete multiple tasks", url: "https://design-system.service.gov.uk/patterns/complete-multiple-tasks/" },
    { title: "Shopify App Home — Setup guide (composition)", url: "https://shopify.dev/docs/api/app-home/latest/patterns/compositions/setup-guide" },
  ],
};

export default term;
