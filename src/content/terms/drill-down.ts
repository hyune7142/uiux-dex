import type { Term } from "../schema";

const term: Term = {
  slug: "drill-down",
  nameKo: "드릴다운(차트 파고들기)",
  nameEn: "Drill down / Metric drill down",
  category: "components",
  subcategory: "chart-parts",
  aliases: ["드릴다운", "드릴 다운", "차트 파고들기", "하위 단계 보기", "드릴업", "drill down", "drill-down", "drilldown", "drill up", "metric drill down"],
  tagline: "차트의 한 값을 골라 아래 단계 데이터로 내려가기",
  summary:
    "차트에서 한 막대·조각을 골라 그 값을 이루는 아래 단계 데이터(분기 → 달, 전체 → 지역)로 내려가 보는 상호작용. 클라우드스케이프: 가장 높은 단계의 데이터에서 시작해 낮은 단계를 살피며 차트 지표를 파고든다 — 지표 쪼개 보기, 차트 하나 거르기, 쪽 전체 거르기로 나눈다. SAP Fiori(스마트 차트): 상호작용 경로 표시(breadcrumb)가 드릴다운 경로의 기록을 보여 이전 보기로 돌아가게 하고, 고른 데이터 점이 있으면 그 점을 바탕으로 파고든다.",
  usage: [
    "합계에서 이상한 값을 보고 '무엇 때문인지' 아래 단계로 내려가 볼 때.",
    "지금 어느 단계인지 경로(올해 › 2분기)를 보이고 위 단계로 돌아가는 길을 둔다(SAP Fiori).",
    "누를 수 있는 막대는 단추처럼 이름 짓고('2분기 1,110명 — 달별로 보기'), 내려간 뒤에는 새 제목으로 초점을 옮긴다(이 사전의 체험).",
  ],
  confusables: [
    { slug: "progressive-disclosure", diff: "점진적 공개는 화면 전반에서 자세한 내용을 필요할 때 펼치는 원리다. 드릴다운은 차트의 값을 골라 아래 단계 데이터로 내려가는 구체적 상호작용." },
    { slug: "filter-panel", diff: "필터 패널은 조건을 골라 목록·차트를 거른다. 드릴다운은 차트의 값 자체를 눌러 그 안으로 들어간다(클라우드스케이프는 쪽 전체 거르기도 드릴다운의 한 종류로 둔다)." },
    { slug: "chart-zoom", diff: "확대·이동은 같은 단계에서 볼 구간만 좁힌다. 드릴다운은 한 값을 이루는 아래 단계로 데이터 자체가 바뀐다." },
  ],
  prompts: {
    ko: "분기별 가입자 막대 차트에 드릴다운을 넣어 줘: 막대를 누르거나 Enter를 치면 그 분기의 달별 막대로 바뀌고, 위에 '올해 › 2분기' 경로를 보여 '올해'를 누르면 돌아가. 분기 막대는 role=button에 '2분기 1,110명 — 달별로 보기' 이름, 바뀐 뒤 초점은 새 제목으로.",
    en: "Add drill-down to the quarterly sign-ups bar chart: clicking a bar or pressing Enter shows that quarter's monthly bars, with a breadcrumb 'This year › Q2' whose 'This year' link goes back. Quarter bars are role=button named like 'Q2, 1,110 — view by month', and focus moves to the new heading after the change.",
    wrong: [
      { text: "분기 막대 누르면 상세 팝업 띄워 줘", slug: "chart-tooltip", why: "값 몇 개를 보이는 툴팁·팝오버가 나온다. 아래 단계 차트로 바꾸려면 '드릴다운'." },
    ],
  },
  anatomy: {
    markup: ["경로 <nav> + 단계 제목 + 차트, 위 단계 막대는 role=button(이 사전의 체험)."],
    aria: ["경로의 지금 단계에 aria-current=page, 막대 이름에 '— 달별로 보기'(이 사전의 체험)."],
    keyboard: ["이 사전의 체험: 막대 묶음에 Tab 한 번, ←/→로 고르고 Enter·Space로 파고든다. 내려간 뒤 초점은 새 단계 제목."],
  },
  sources: [
    { title: "Cloudscape — Chart metric drill down", url: "https://cloudscape.design/patterns/general/data-vis/chart-metric-drill-down/" },
    { title: "SAP Fiori Design Guidelines — Smart Chart", url: "https://www.sap.com/design-system/fiori-design-web/v1-148/ui-elements/smart-chart/usage" },
    { title: "Carbon Design System — Dashboards", url: "https://carbondesignsystem.com/data-visualization/dashboards/" },
  ],
};

export default term;
