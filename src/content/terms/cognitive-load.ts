import type { Term } from "../schema";

const term: Term = {
  slug: "cognitive-load",
  nameKo: "인지 부하",
  nameEn: "Cognitive load",
  category: "ux-principles",
  subcategory: "attention",
  aliases: ["인지 부하", "인지 부하 이론", "cognitive load", "cognitive load theory", "내재적 인지 부하", "외재적 인지 부하", "intrinsic cognitive load", "extraneous cognitive load"],
  tagline: "화면을 이해하고 쓰는 데 드는 머리의 몫",
  summary:
    "화면을 이해하고 다루는 데 필요한 정신적 자원의 양. Laws of UX는 '인터페이스를 이해하고 상호작용하는 데 필요한 정신적 자원의 양', NN/g는 '시스템을 다루는 데 필요한 정신적 자원의 양 — 좀 더 정확히는 작업 기억의 칸'이라고 정의한다. 인지 부하 이론은 스웰러(John Sweller)가 1980년대 후반 문제 풀이 연구에서 발전시켜 1988년 논문으로 정리한 학습 설계 이론이다(Laws of UX, The Decision Lab).",
  table: {
    head: ["종류", "뜻", "화면 설계에서"],
    rows: [
      ["내재적(intrinsic)", "내용 자체의 어려움(The Decision Lab)", "없앨 수 없고 없애서도 안 된다 — 새 정보를 받아들이고 자기 목표를 붙들어 두는 노력(NN/g, Laws of UX)"],
      ["외재적(extraneous)", "내용을 보여 주는 방식 때문에 드는 수고(The Decision Lab)", "줄일 대상 — 이해에 도움이 안 되는데 자원을 쓰게 하는 것. 예: 아무 뜻 없이 섞인 여러 글꼴(NN/g)"],
      ["germane(스키마 만들기)", "새 지식을 머릿속 틀(스키마)에 정리해 넣는 노력(The Decision Lab)", "학습 이론의 셋째 종류. Laws of UX·NN/g의 화면 설명은 내재적·외재적 둘만 다룬다"],
    ],
  },
  usage: [
    "들어오는 정보가 감당할 수 있는 양을 넘으면 이해가 느려지고, 중요한 것을 놓치고, 버거워 일을 그만두기도 한다(NN/g, Laws of UX). 인지 부하를 아예 없앨 수는 없다 — 사람들은 모르는 것을 알려고 화면에 오기 때문이다(NN/g). 줄일 것은 외재적 부하다.",
    "NN/g가 드는 세 가지: ① 시각적 잡동사니를 뺀다 — 겹치는 링크, 상관없는 그림, 뜻 없는 글꼴 장식(뜻이 있는 링크·그림·글꼴은 값지고, 지나칠 때만 해롭다) ② 이미 익숙한 멘탈 모델 위에 짓는다 — 다른 사이트에서 본 이름표·배치를 쓰면 새로 배울 것이 준다 ③ 일을 덜어 준다 — 글 대신 그림, 앞에서 넣은 정보를 다시 보여 주기, 똑똑한 기본값.",
    "덩어리로 나누기(청킹)나 빠른 응답 같은 기본 지침도 대부분 인지 부하를 줄이려는 것이다(NN/g). 인지 부하는 밀러의 법칙과 가까운 개념이다(Laws of UX).",
  ],
  confusables: [
    { slug: "working-memory", diff: "작업 기억은 일하는 동안 정보를 붙들어 두는 그릇이고, 인지 부하는 그 그릇에 얹히는 짐이다. 인지 부하가 높다는 것은 보통 작업 기억에 짐이 크다는 뜻이다(NN/g)." },
    { slug: "millers-law", diff: "밀러의 법칙은 짧게 붙들어 두는 기억이 몇 덩어리뿐이라는 용량의 한계이고, 인지 부하는 화면이 그 머리에 지우는 짐 전체다. Laws of UX는 둘을 가까운 개념으로 묶는다." },
    { slug: "hicks-law", diff: "힉의 법칙은 보기 수가 늘수록 고르는 시간이 늘어난다는 한 가지 관계이고, 인지 부하는 읽고 기억하고 결정하는 모든 정신적 수고의 합이다. 이 사전의 설명: 보기를 줄이는 것은 인지 부하를 줄이는 여러 방법 중 하나다." },
    { slug: "progressive-disclosure", diff: "점진적 공개는 덜 쓰는 기능을 뒤로 미뤄 두는 화면 패턴이고, 인지 부하는 그런 패턴으로 줄이려는 대상이다. 이 사전의 설명: 지금 필요 없는 것을 미루면 한 번에 처리할 양이 준다." },
    { slug: "mental-model", diff: "멘탈 모델은 사용자가 시스템이 어떻게 움직인다고 믿는 생각이고, 인지 부하는 화면을 쓰는 데 드는 수고다. 익숙한 멘탈 모델을 따르면 새로 배울 것이 줄어 인지 부하가 준다(NN/g)." },
  ],
  prompts: {
    ko: "결제 화면의 외재적 인지 부하를 줄여 줘. 굵기·색·글꼴이 뜻 없이 섞인 글은 한 가지 본문 스타일로 통일하고, 같은 곳으로 가는 링크는 하나만 남겨. 앞 단계에서 입력한 배송지는 위에 요약해 다시 보여 주고, 배송 방법은 '일반 배송'을 기본값으로 골라 둬. 금액·배송지처럼 꼭 필요한 정보는 빼지 마.",
    en: "Reduce the extraneous cognitive load of the checkout screen: unify text that mixes weights, colors and fonts for no reason into one body style, keep only one link per destination, re-display the shipping address entered in the previous step as a summary at the top, and preselect 'Standard shipping' as the default. Don't remove essentials like the total and the address.",
    wrong: [
      { text: "화면에서 정보를 최대한 다 빼 줘", why: "사용자가 알아야 할 정보(내재적 부하)까지 없애면 화면에 온 목적을 못 이룬다. 줄일 것은 도움이 안 되는 외재적 부하다(NN/g)." },
      { text: "보기만 줄여서 빨리 고르게 해 줘", slug: "hicks-law", why: "고르는 시간 하나만 다룬다. 인지 부하는 읽기·기억·결정 전체의 수고다." },
    ],
  },
  anatomy: {
    markup: [
      "UI 구성 요소가 아니라 설계 원리다. 화면에서는 장식 줄이기, 앞 단계 값 다시 보여 주기, 기본값, 익숙한 배치로 나타난다.",
      "강조(굵게·색)는 뜻이 있는 곳에만 — 뜻 없는 글꼴 변화는 외재적 부하다(NN/g).",
    ],
    aria: ["WCAG 3.3.7(중복 입력): 같은 과정에서 앞서 넣은 정보를 다시 넣게 하지 않는다 — 미리 채우거나 고를 수 있게 한다."],
    keyboard: ["키 조작은 없다."],
  },
  sources: [
    { title: "Laws of UX — Cognitive Load", url: "https://lawsofux.com/cognitive-load/" },
    { title: "Nielsen Norman Group — Minimize Cognitive Load to Maximize Usability", url: "https://www.nngroup.com/articles/minimize-cognitive-load/" },
    { title: "Interaction Design Foundation — What is Cognitive Load?", url: "https://ixdf.org/literature/topics/cognitive-load" },
    { title: "The Decision Lab — Cognitive Load Theory", url: "https://thedecisionlab.com/reference-guide/psychology/cognitive-load-theory" },
    { title: "W3C — Understanding SC 3.3.7: Redundant Entry", url: "https://www.w3.org/WAI/WCAG22/Understanding/redundant-entry.html" },
  ],
};

export default term;
