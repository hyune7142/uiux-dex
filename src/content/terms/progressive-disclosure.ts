import type { Term } from "../schema";

const term: Term = {
  slug: "progressive-disclosure",
  nameKo: "점진적 공개",
  nameEn: "Progressive disclosure",
  category: "layout-patterns",
  subcategory: "flow",
  aliases: ["단계적 공개", "점진적 노출", "고급 설정 숨기기", "필요할 때 펼치기", "더 보기 옵션", "progressive disclosure", "staged disclosure", "advanced options", "show advanced settings"],
  tagline: "꼭 필요한 것만 먼저 보이고 나머지는 원할 때 펼치는 설계",
  summary:
    "처음에는 가장 중요한 몇 가지만 보여 주고, 덜 쓰거나 고급인 기능·정보는 사용자가 원할 때 펼쳐 보이는 설계 방식. 닐슨 노먼 그룹(Jakob Nielsen, 2006)은 대표 예로 인쇄 창(처음엔 매수·범위·프린터 정도, '고급 설정' 버튼을 눌러야 배율·거꾸로 인쇄 같은 드문 설정)을 들고, 이렇게 하면 배우기 쉬움·쓰는 효율·오류율이 나아진다고 한다. 지켜야 할 두 가지로 첫 화면과 뒤 화면의 기능 나누기를 바르게 할 것(자주 쓰는 것은 모두 앞에), 다음 단계로 가는 방법을 분명히 하고 그 버튼·링크 이름이 무엇이 나올지 알려 줄 것을 들며, 공개 단계가 둘을 넘으면 대개 쓰기 어려워진다고 한다. 위저드처럼 순서대로 한 묶음씩 보이는 것은 '단계적 공개(staged disclosure)'로 따로 구분한다. ui-patterns.com은 단순한 'Show more' 링크를 가장 단순한 형태로 들고, 복잡하거나 덜 쓰는 선택지를 주 화면 밖으로 옮기라고 한다.",
  usage: [
    "기능이 많은 설정·창: 자주 쓰는 것만 앞에, 나머지는 '고급 설정' 뒤로(닐슨 노먼 그룹).",
    "펼치는 버튼 이름에 무엇이 나오는지 쓴다('고급 설정: 배율·양면·거꾸로'). 공개 단계는 둘까지(닐슨 노먼 그룹).",
    "펼치는 부품으로는 디스클로저·아코디언·'더 보기' 링크, 또는 따로 된 창을 쓸 수 있다(이 사전의 설명).",
    "차트에서는 세부 값을 필요할 때 보이게 한다 — 머티리얼: 점진적 공개로 차트 세부를 드러내 사용자가 특정 데이터 점을 필요한 만큼 본다(툴팁·드릴다운).",
  ],
  confusables: [
    { slug: "disclosure", diff: "디스클로저는 버튼 하나로 내용 하나를 펼치고 접는 부품이다. 점진적 공개는 무엇을 앞에 두고 무엇을 뒤로 미룰지 정하는 설계 방식으로, 그 뒤쪽을 여는 데 디스클로저를 쓸 수 있다." },
    { slug: "accordion", diff: "아코디언은 제목 여러 개를 쌓아 하나씩 펼치는 부품이다. 점진적 공개는 덜 쓰는 것을 뒤로 미루는 원칙이고, 아코디언은 그것을 구현하는 한 방법이다." },
    { slug: "wizard", diff: "닐슨 노먼 그룹은 위저드를 '단계적 공개'로 따로 구분한다. 위저드는 모든 사용자가 모든 단계를 순서대로 거치고, 점진적 공개는 대부분 첫 화면에서 끝나고 필요한 사람만 뒤 화면으로 간다." },
    { slug: "load-more", diff: "더 보기 버튼은 목록의 다음 묶음을 이어 붙이는 버튼이다. 점진적 공개는 덜 쓰는 기능·정보를 뒤로 미루는 넓은 원칙으로, ui-patterns.com은 'Show more' 링크를 그 가장 단순한 형태로 든다." },
    { slug: "cognitive-load", diff: "인지 부하는 화면을 쓰는 데 드는 정신적 수고이고, 점진적 공개는 덜 쓰는 기능을 뒤로 미뤄 한 번에 처리할 양을 줄이는 화면 패턴이다. 이 사전의 설명." },
    { slug: "teslers-law", diff: "테슬러의 법칙은 줄일 수 없는 복잡성은 누군가 떠안아야 한다는 원리이고, 점진적 공개는 덜 쓰는 기능을 뒤로 미뤄 지금 보이는 양을 줄이는 화면 패턴이다. 접어 둔 복잡성도 사라지지 않는다 — 이 사전의 설명." },
    { slug: "drill-down", diff: "드릴다운은 차트의 값을 골라 아래 단계 데이터로 내려가는 구체적 상호작용이다. 점진적 공개는 자세한 내용을 필요할 때 펼치는 원리 전반." },
  ],
  prompts: {
    ko: "인쇄 설정 창에 점진적 공개를 적용해 줘. 처음엔 매수·범위·인쇄 버튼만, 그 아래 '고급 설정: 배율·양면·거꾸로' 버튼(aria-expanded)을 누르면 그 세 가지를 펼쳐. 고급 설정을 바꾼 채 접으면 버튼 옆에 '바꾼 설정 1개'를 보여 줘.",
    en: "Apply progressive disclosure to a print settings panel: show only copies, page range and the Print button at first; below them an 'Advanced: scale, two-sided, reverse order' button (aria-expanded) reveals those three settings. If an advanced setting was changed and the section is collapsed, show '1 setting changed' next to the button.",
    wrong: [
      { text: "설정을 아코디언으로 나눠 줘", slug: "accordion", why: "모든 설정을 같은 무게의 제목으로 접어 버려 자주 쓰는 것도 숨는다. 자주 쓰는 것은 앞에, 드문 것만 뒤로 하려면 '점진적 공개'라고 말한다." },
      { text: "가입을 단계별로 나눠 줘", slug: "wizard", why: "모든 단계를 순서대로 거치는 위저드가 나온다. 고급 선택지만 숨기려면 '점진적 공개'." },
    ],
  },
  anatomy: {
    markup: ["자주 쓰는 설정(fieldset) → '고급 설정: …' <button aria-expanded aria-controls> → 숨긴 영역(고급 설정) → 주 버튼."],
    aria: [
      "펼치는 버튼은 aria-expanded로 열림·닫힘을, 펼쳐 있을 때 aria-controls로 그 영역을 가리킨다(이 사전의 체험은 접힌 동안 영역을 문서에서 빼므로 aria-controls도 뺀다).",
      "이 사전의 체험: 고급 설정을 바꾼 채 접으면 버튼 옆에 바꾼 수를 보여, 숨은 곳에 바뀐 값이 있음을 알린다.",
    ],
    keyboard: ["Tab으로 '고급 설정' 버튼에 가서 Enter·Space로 펼치고 접는다."],
  },
  sources: [
    { title: "Nielsen Norman Group — Progressive Disclosure", url: "https://www.nngroup.com/articles/progressive-disclosure/" },
    { title: "ui-patterns.com — Progressive Disclosure", url: "https://ui-patterns.com/patterns/ProgressiveDisclosure" },
    { title: "Material Design 2 — Data visualization", url: "https://m2.material.io/design/communication/data-visualization.html" },
  ],
};

export default term;
