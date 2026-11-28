import type { Term } from "../schema";

const term: Term = {
  slug: "full-bleed",
  nameKo: "풀블리드",
  nameEn: "Full-bleed / Grid wrapper",
  category: "layout-patterns",
  subcategory: "arrangement",
  aliases: ["풀 블리드", "풀블리드", "화면 끝까지", "가장자리까지", "전체 폭 띠", "full bleed", "full-bleed", "grid wrapper", "breakout", "full width section", "edge to edge"],
  tagline: "본문 폭 안에서 일부만 화면 양끝까지 넓히는 배치",
  summary:
    "본문은 가운데 정해진 폭 안에 두고, 그중 몇몇 요소(큰 사진·띠 배경 구역)만 화면 양끝까지 펼치는 배치. MDN 레이아웃 쿡북(Grid wrapper)은 격자 내용을 가운데 최대 폭 '래퍼'에 맞추면서 일부 항목은 밖으로 나와 감싸는 요소나 페이지의 가장자리에 맞추게 하는 패턴이라 하고, 항목이 가운데 최대 폭 래퍼, 격자 바깥 끝, 또는 둘 다에 맞출 수 있어야 한다는 요구 사항을 든다. 가운데 단은 minmax()로 최대 크기를 정하고 바깥 두 단은 1fr로 남는 공간을 채운다. NICE 디자인 시스템(Full Bleed)은 안의 내용을 페이지 전체 폭으로 펼치는 구성 요소라 하고, 어떤 그릇에서든 나와 화면 전체 폭을 차지하며 흔히 배경 그림이나 색과 함께 큰 구분 띠나 머리로 쓴다고 한다. 안의 내용은 container로 감싸 페이지의 다른 내용과 줄을 맞추고, 배경 그림 위 글은 WCAG AA 대비(작은 글 4.5:1, 큰 글 3:1)를 지키며, 그림에는 알맞은 대체 글을 두라고 한다.",
  usage: [
    "본문은 가운데 최대 폭 래퍼에, 펼칠 항목만 바깥 끝까지(MDN Grid wrapper).",
    "눈길을 끌어야 하는 홍보·마케팅 내용이나 큰 구분 띠에 쓴다. 펼친 띠 안 글은 container로 감싸 다른 내용과 줄을 맞춘다(NICE).",
    "격자로 아무 데나 놓을 수 있어도 밑바탕 마크업은 논리적인 순서를 지킨다(MDN 접근성 절).",
  ],
  confusables: [
    { slug: "grid-system", diff: "그리드 시스템은 단·거터·여백으로 된 정렬 틀이다. 풀블리드는 그 틀을 바깥 단·가운데 단으로 나눠, 대부분은 가운데에 두고 일부만 바깥 끝까지 꺼내는 방법이다(MDN Grid wrapper)." },
    { slug: "hero", diff: "히어로는 페이지 맨 위 첫 화면 구역(큰 제목·주 버튼)이다. 풀블리드는 자리와 상관없이 일부를 화면 끝까지 넓히는 배치로, NICE는 큰 구분 띠나 머리로 쓴다고 한다 — 히어로를 풀블리드로 만들 수도 있다." },
    { slug: "safe-area", diff: "안전 영역은 화면 끝까지 넓혀도 글·버튼은 들어와 있어야 하는 안쪽 경계이고, 풀블리드는 배경·사진을 끝까지 넓히는 배치다." },
    { slug: "container", diff: "컨테이너는 내용의 최대 폭(기준)이고, 풀블리드는 그 폭을 벗어나 화면 끝까지 넓히는 것이다." },
  ],
  prompts: {
    ko: "블로그 글 화면을 풀블리드 배치로 만들어 줘. 글 본문은 가운데 최대 42rem 래퍼에 두고, 대표 사진과 '함께 읽기' 띠만 화면 양끝까지. CSS grid로 grid-template-columns: [full-start] minmax(1rem, 1fr) [content-start] minmax(0, 42rem) [content-end] minmax(1rem, 1fr) [full-end], 기본 항목은 grid-column: content, 펼칠 항목은 grid-column: full. 펼친 띠 안 글은 다시 본문 폭에 맞추고, 배경 위 글 대비는 4.5:1 이상.",
    en: "Lay out the blog post with full-bleed sections: keep the article text in a centered wrapper of at most 42rem and let only the cover photo and the 'Read next' band span edge to edge. Use CSS grid with grid-template-columns: [full-start] minmax(1rem, 1fr) [content-start] minmax(0, 42rem) [content-end] minmax(1rem, 1fr) [full-end]; default items use grid-column: content and full-bleed items grid-column: full. Re-align the band's text to the content width and keep text contrast on backgrounds at 4.5:1 or more.",
    wrong: [
      { text: "페이지 전체를 꽉 차게 넓혀 줘", why: "본문 글까지 화면 끝까지 늘어날 수 있다. 일부만 끝까지 넓히려면 '풀블리드(그리드 래퍼)'라고 말한다." },
      { text: "히어로 만들어 줘", slug: "hero", why: "맨 위 첫 화면 구역만 나온다. 본문 중간의 사진·띠를 화면 끝까지 넓히려면 '풀블리드'." },
    ],
  },
  anatomy: {
    markup: ["격자 단을 바깥·가운데로 나누고(가운데 minmax(0, 최대 폭), 바깥 1fr), 기본 항목은 가운데, 펼칠 항목만 바깥 끝 선까지(MDN Grid wrapper). 펼친 띠 안에서 글은 다시 가운데 폭에 맞춘다(NICE container)."],
    aria: ["배치 자체에 필요한 ARIA는 없다. 펼친 그림의 대체 글과 배경 위 글의 AA 대비를 챙긴다(NICE)."],
    keyboard: ["배치 자체에 키 조작은 없다. 체험의 선택은 라디오(←/→)와 체크 상자(Space)."],
  },
  sources: [
    { title: "MDN — Layout cookbook: Grid wrapper", url: "https://developer.mozilla.org/en-US/docs/Web/CSS/How_to/Layout_cookbook/Grid_wrapper" },
    { title: "NICE Design System — Full Bleed", url: "https://design-system.nice.org.uk/components/full-bleed/" },
  ],
};

export default term;
