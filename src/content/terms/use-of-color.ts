import type { Term } from "../schema";

const term: Term = {
  slug: "use-of-color",
  nameKo: "색에만 의존하지 않기",
  nameEn: "Use of color",
  category: "ux-principles",
  subcategory: "accessibility",
  aliases: ["색에만 의존하지 않기", "use of color", "color alone"],
  tagline: "색 말고 모양·글로도 알린다",
  summary:
    "색을 정보 전달·동작 표시·응답 요청·요소 구분의 유일한 시각 수단으로 쓰지 않는다 — WCAG 2.2 성공 기준 1.4.1(A). 색을 잘 못 보는 사람(부분 시력·색각 이상·많은 노인)이나 흑백·제한된 색 화면을 쓰는 사람도 같은 정보를 얻게 하려는 것이다(W3C). 예: 폼의 필수 칸을 빨간색으로만 표시하지 말고 '필수' 라벨이 붙은 별표 같은 것을 함께 쓴다(MDN).",
  usage: [
    "W3C가 든 색만으로 전하는 예: '필수 칸은 빨간색', '오류는 빨간색으로 표시', '메리의 판매는 빨강, 톰은 파랑', 새 창으로 열리는 링크를 색으로만 표시, 비워 둔 필수 칸을 강조색으로만 알리기.",
    "색을 쓰지 말라는 뜻이 아니다 — 다른 시각 표시가 함께 있으면 색 구분도 좋다(W3C).",
    "밝기 차이도 다른 시각 구분으로 친다: 두 색이 색조뿐 아니라 밝기도 크게 달라 대비 비율이 3:1 이상이면 통과 — 예: 연한 초록과 진한 빨강. 글자색과 바탕색을 뒤집어 구분하는 것도 대비가 충분하면 통과(W3C). 단, 특정 색을 알아봐야 뜻이 통하는 경우(초록=맞음/빨강=틀림 테두리)는 대비와 상관없이 다른 표시가 필요하다(W3C).",
    "본문 속 링크: 주변 글과 색으로만 다르면 그 둘의 대비가 3:1 이상이어야 하는 기법(G183)이 있고, 밑줄 등을 함께 쓰면 된다. 방문한 링크를 색으로만 구분하는 것은 작성자가 다룰 수 없는 부분이라 실패로 보지 않는다(W3C).",
    "애플 HIG도 '물체를 구분하거나, 누를 수 있음을 나타내거나, 꼭 필요한 정보를 전할 때 색에만 의존하지 마라'고 하고, 글 라벨이나 글리프 모양으로 같은 정보를 함께 주라고 한다.",
    "차트에서는 선마다 점선·데이터 점 모양을 달리해 색 없이도 구별한다(USWDS). 카본: 색 대신 또는 색과 함께 질감(무늬)을 쓸 수 있다. 애플 HIG: 데이터끼리 구별할 때 색에만 기대지 않는다.",
  ],
  confusables: [
    { slug: "color-contrast", diff: "명도 대비는 글자·요소와 바탕의 밝기 차이가 충분한지이고, 색에만 의존하지 않기는 정보를 색 차이 하나로만 전하지 말라는 기준이다. W3C는 특정 색을 정확히 알아봐야 뜻이 통하는 경우(예: 초록 테두리=맞음, 빨강 테두리=틀림)에는 두 색의 대비와 상관없이 다른 시각 표시가 더 필요하다고 쓴다." },
    { slug: "status-dot", diff: "상태 표시점은 색으로 상태를 보여 주기 쉬운 UI다. 색 점만 두지 말고 모양·글(정상·장애)을 함께 둔다 — 1.4.1이 그 근거다." },
    { slug: "semantic-color", diff: "시맨틱 색(성공·경고·오류 색)은 뜻을 실은 색이고, 색에만 의존하지 않기는 그 뜻을 색만으로 전하지 말라는 기준이다 — 플루언트도 시맨틱 색을 다른 표시와 짝지으라고 한다." },
    { slug: "chart-text-alternative", diff: "차트 대체 설명은 차트를 볼 수 없는 사람에게 내용을 글·표로 전한다. 색에만 의존하지 않기는 보이는 차트 안에서도 색 말고 모양·글로 구별하라는 원리." },
  ],
  prompts: {
    ko: "주문 상태 목록이 색 점(초록·노랑·빨강)으로만 상태를 보여 줘. 색은 그대로 두고 점 모양을 상태마다 다르게(원·반원·삼각형) 하고 옆에 '배송 완료·준비 중·취소' 글을 붙여 줘. 폼의 필수 칸도 빨간 테두리만이 아니라 라벨에 '(필수)'를 써 줘.",
    en: "The order list shows status only with colored dots (green, yellow, red). Keep the colors but give each status a different dot shape (circle, half circle, triangle) plus a text label ('Delivered', 'Preparing', 'Canceled'). In the form, mark required fields with '(required)' in the label, not just a red border.",
    wrong: [
      { text: "색약 사용자를 위해 빨강·초록 대신 파랑·주황으로 바꾸면 돼", why: "흑백 화면이나 색을 전혀 못 보는 사용자에게는 여전히 색만으로 전하는 것이다. W3C는 색 말고 다른 시각 수단을 함께 쓰라고 한다(밝기 차이 3:1 이상도 인정 — 단, 특정 색을 알아봐야 뜻이 통하는 경우(초록=맞음/빨강=틀림 테두리)는 대비와 상관없이 다른 표시가 필요하다)." },
      { text: "오류 칸은 빨간 테두리로만 표시해 줘", slug: "inline-error", why: "W3C가 색만으로 전하는 예로 든 '오류는 빨간색'이다. 오류 문구와 아이콘을 함께 둔다." },
    ],
  },
  anatomy: {
    markup: ["색 표시 옆에 글(라벨·상태 이름)이나 모양(아이콘·무늬·밑줄)을 함께 둔다. 차트는 범례 글·무늬·직접 라벨을 쓴다."],
    aria: ["색만 다른 상태 점은 화면 낭독기에도 아무것도 전하지 않는다 — 글을 보이게 두거나 숨은 글로 상태 이름을 단다(1.3.1과 함께, W3C 주석이 1.3 쪽을 가리킴)."],
    keyboard: ["키보드와 직접 관계는 없지만, 선택·초점 상태도 색 바꾸기만이 아니라 윤곽·굵기로 함께 보인다."],
  },
  sources: [
    { title: "W3C — Understanding SC 1.4.1: Use of Color", url: "https://www.w3.org/WAI/WCAG22/Understanding/use-of-color.html" },
    { title: "MDN — Understanding the WCAG: Perceivable (1.4.1 Use of color)", url: "https://developer.mozilla.org/en-US/docs/Web/Accessibility/Guides/Understanding_WCAG/Perceivable" },
    { title: "Apple HIG — Color (Inclusive color)", url: "https://developer.apple.com/design/human-interface-guidelines/color" },
    { title: "U.S. Web Design System — Data visualizations", url: "https://designsystem.digital.gov/components/data-visualizations/" },
    { title: "Carbon Design System — Color palettes", url: "https://carbondesignsystem.com/data-visualization/color-palettes/" },
  ],
};

export default term;
