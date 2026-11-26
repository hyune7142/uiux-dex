import type { Term } from "../schema";

const term: Term = {
  slug: "theme",
  nameKo: "테마",
  nameEn: "Theme / Theming",
  category: "style",
  subcategory: "tokens-theme",
  aliases: ["테마", "테마 바꾸기", "테마 전환", "스킨", "테마 설정", "theme", "theming", "themes", "brand theme"],
  tagline: "같은 토큰 이름에 다른 값 묶음을 끼운다",
  summary:
    "같은 토큰 이름에 다른 값 묶음을 끼워 화면 전체의 생김새를 바꾸는 것. 애틀래시안은 '테마는 특정한 모습·스타일을 내도록 만든 토큰 값의 모음'이라 하고, 라이트 모드·다크 모드·고대비 모드가 모두 테마의 예이며 cozy·comfortable·compact 보기, 움직임 줄이기, 다른 글꼴 스타일처럼 색이 아닌 테마도 가능하다고 쓴다. 카본은 테마를 '특정 미감을 만들려고 토큰에 배정한 시각 속성의 모음'이라 하고, 토큰은 테마 사이에서 바뀌지 않고 값만 바뀐다며 White·Gray 10·Gray 90·Gray 100 네 테마를 둔다. 플루언트 토큰은 운영체제의 라이트·다크·고대비·브랜드 테마를 지원한다.",
  usage: [
    "라이트·다크·고대비·브랜드처럼 화면 전체를 바꿀 때 토큰 값 묶음만 갈아 끼운다(애틀래시안: 하나의 토큰 세트로 어디서나 색 구성과 스타일을 바꾼다).",
    "색 말고도 밀도·움직임·글꼴을 테마로 바꿀 수 있다(애틀래시안).",
    "카본: 각 테마는 기본 바탕색에서 이름을 따고(White·Gray 10·Gray 90·Gray 100), 바탕을 기준으로 층 모델을 쌓는다.",
  ],
  confusables: [
    { slug: "dark-mode", diff: "다크 모드는 어두운 색 구성을 쓰는 한 가지 모습이고, 테마는 그것을 포함해 라이트·고대비·브랜드·밀도까지 값 묶음을 바꾸는 방법 전체다 — 애틀래시안은 다크 모드를 테마의 예로 든다." },
    { slug: "design-tokens", diff: "디자인 토큰은 값에 붙인 이름이고, 테마는 그 이름들에 들어갈 값의 묶음 하나다." },
    { slug: "high-contrast-mode", diff: "고대비 모드는 사용자가 켜는 설정이고, 테마는 그 설정에 맞춰 끼울 값 묶음을 만드는 방법이다 — 애틀래시안·플루언트는 고대비를 테마의 하나로 둔다." },
    { slug: "density", diff: "밀도는 간격의 촘촘함이고, 애틀래시안은 cozy·comfortable·compact 보기를 색이 아닌 테마의 예로 든다." },
  ],
  prompts: {
    ko: "테마 3개를 만들어 줘: light, dark, high-contrast. 컴포넌트는 --color-*·--space-* 토큰 이름만 쓰고, html[data-theme=\"…\"]마다 값만 바꿔 줘. 기본은 운영체제 설정(prefers-color-scheme·prefers-contrast)을 따르게.",
    en: "Create three themes — light, dark, high-contrast. Components use only --color-* and --space-* token names; each html[data-theme=\"…\"] swaps only the values. Default to the OS settings (prefers-color-scheme, prefers-contrast).",
    wrong: [
      { text: "다크 테마용 컴포넌트를 따로 만들어 줘", why: "컴포넌트가 둘이 되면 고칠 때 둘 다 고쳐야 한다. 테마는 같은 토큰 이름에 값만 바꾼다(카본: 토큰은 테마 사이에서 바뀌지 않는다)." },
    ],
  },
  anatomy: {
    markup: [":root { --color-bg: #fff; } [data-theme=\"dark\"] { --color-bg: #111; } — 토큰 이름은 같고 값만 다르다(이 사전의 설명). 이 사전도 globals.css에서 이렇게 라이트·다크를 나눈다."],
    aria: ["테마마다 대비를 따로 확인한다 — 라이트에서 통과해도 다크에서 통과한다는 보장이 없다(이 사전의 설명)."],
    keyboard: ["테마 바꾸기 단추가 있다면 키보드로 누를 수 있고 지금 테마를 알려 준다(이 사전의 설명)."],
  },
  sources: [
    { title: "Atlassian Design — Design tokens (What are themes?)", url: "https://atlassian.design/foundations/tokens/design-tokens" },
    { title: "Carbon Design System — Themes overview", url: "https://carbondesignsystem.com/building-blocks/foundations/themes/overview/" },
    { title: "Fluent 2 — Design tokens (Theming)", url: "https://fluent2.microsoft.design/design-tokens" },
    { title: "Carbon Design System — Color overview (Themes, layering model)", url: "https://carbondesignsystem.com/building-blocks/foundations/color/overview/" },
  ],
};

export default term;
