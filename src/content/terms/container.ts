import type { Term } from "../schema";

const term: Term = {
  slug: "container",
  nameKo: "컨테이너(최대 폭)",
  nameEn: "Container (max width)",
  category: "layout-patterns",
  subcategory: "layout-foundation",
  aliases: ["컨테이너", "최대 폭", "최대 너비", "가운데 정렬 래퍼", "본문 래퍼", "container", "max-width container", "width container", "grid-container", "govuk-width-container", "page container"],
  tagline: "넓은 화면에서도 내용 폭을 일정 이상 넓히지 않는 바깥 틀",
  summary:
    "페이지 내용을 감싸 가운데에 두고 최대 폭을 정하는 바깥 틀. 화면이 아무리 넓어도 내용은 그 폭을 넘지 않는다. GOV.UK: govuk-width-container는 내용의 최대 폭을 정하되 위아래 여백은 더하지 않는다. USWDS: grid-container는 컨테이너를 가운데에 두고 최대 폭을 desktop(1024px)으로 준다 — 그리드 시스템은 컨테이너·행·열로 내용을 배치한다.",
  table: {
    head: ["디자인 시스템", "이름 · 하는 일"],
    rows: [
      ["GOV.UK", "govuk-width-container — 최대 폭만, 그 안에 govuk-main-wrapper가 위아래 여백"],
      ["USWDS", "grid-container — 가운데 + 최대 폭 1024px. 전체 폭으로 펼치려면 쓰지 않는다"],
    ],
  },
  usage: [
    "넓은 모니터에서 본문 줄이 너무 길어지지 않게 페이지 내용을 감싼다.",
    "머리줄·본문·푸터가 같은 컨테이너를 쓰면 왼쪽 끝 선이 맞는다(이 사전의 설명).",
    "배경 띠만 화면 끝까지 넓히고 그 안 글은 다시 컨테이너에 넣는다(풀블리드와 함께, 이 사전의 설명).",
  ],
  confusables: [
    { slug: "grid-system", diff: "그리드 시스템은 단·거터로 내용을 나누는 체계이고, 컨테이너는 그 그리드를 감싸 최대 폭과 가운데 자리를 정하는 바깥 틀이다(USWDS: 컨테이너·행·열)." },
    { slug: "full-bleed", diff: "풀블리드는 컨테이너 폭을 벗어나 화면 끝까지 넓히는 것이고, 컨테이너는 그 기준이 되는 최대 폭이다." },
    { slug: "line-length", diff: "줄 길이는 글 한 줄의 글자 수이고, 컨테이너는 페이지 내용 전체의 최대 폭이다. 본문 글은 컨테이너 안에서 다시 줄 길이를 좁히기도 한다." },
  ],
  prompts: {
    ko: "페이지 내용을 컨테이너로 감싸 줘: max-width 1200px, margin-inline auto, 좌우 패딩 16px(넓은 화면 32px). 머리줄·본문·푸터 모두 같은 컨테이너를 써서 왼쪽 끝 선을 맞춰 줘.",
    en: "Wrap page content in a container: max-width 1200px, margin-inline auto, 16px side padding (32px on wide screens). Use the same container for header, main and footer so their left edges line up.",
    wrong: [
      { text: "그리드 만들어 줘", slug: "grid-system", why: "12단 그리드가 나오지만 화면이 넓어질 때 끝없이 늘어날 수 있다. 최대 폭을 정하는 바깥 틀은 '컨테이너(최대 폭)'." },
      { text: "가운데로 모아 줘", why: "text-align: center로 글만 가운데 정렬될 수 있다. '최대 폭 컨테이너를 가운데에'라고 말한다." },
    ],
  },
  anatomy: {
    markup: ["바깥 <div class=\"container\">: max-width + margin-inline: auto + 좌우 padding. 랜드마크(main 등)는 그 안이나 바깥 어디든 하나씩(이 사전의 설명)."],
    aria: ["모양 틀이라 ARIA가 필요 없다."],
    keyboard: ["키보드 조작은 없다."],
  },
  sources: [
    { title: "GOV.UK Design System — Layout", url: "https://design-system.service.gov.uk/styles/layout/" },
    { title: "USWDS — Layout grid", url: "https://designsystem.digital.gov/utilities/layout-grid/" },
  ],
};

export default term;
