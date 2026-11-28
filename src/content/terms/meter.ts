import type { Term } from "../schema";

const term: Term = {
  slug: "meter",
  nameKo: "미터",
  nameEn: "Meter",
  category: "components",
  subcategory: "feedback",
  aliases: ["미터", "게이지", "계량 막대", "사용량 막대", "용량 막대", "meter", "gauge", "<meter>", "게이지 차트", "gauge chart"],
  tagline: "정해진 범위 안에서 지금 값이 어디쯤인지 보이는 막대",
  summary:
    "배터리 잔량·연료량처럼 최솟값과 최댓값이 정해진 범위 안의 값 하나를 그림으로 보인다. APG는 '정해진 범위 안에서 바뀌는 숫자 값을 그림으로 보이는 것'이라 정의하고, 로딩이나 작업 완료율 같은 진행에는 쓰지 말고 progressbar를 쓰라고 한다. HTML에는 <meter> 요소가 있고, low·high·optimum으로 범위의 어느 쪽이 좋은 값인지 알려 줄 수 있고, MDN은 '값이 optimum 이하인지에 따라 브라우저가 막대 색을 달리 칠할 수 있다'고 한다.",
  usage: [
    "배터리 잔량, 연료량처럼 범위가 정해진 지금 값(APG의 예).",
    "세계 인구처럼 끝이 정해지지 않은 값에는 쓰지 않는다(APG).",
    "로딩·작업 완료율처럼 진행을 보이려면 진행 막대(progressbar)를 쓴다(APG).",
    "퍼센트만으로는 알기 어려우면 '64GB 중 18GB'처럼 알아들을 글로 값을 알린다(APG aria-valuetext).",
    "둥근 게이지 차트로 그리기도 한다(MUI·앤트 Gauge). NN/g는 아날로그 계기를 흉내 낸 게이지가 직선 그래프보다 읽기 어렵다고 하고, 목표·구간까지 보이려면 불릿 차트가 좁은 곳에 맞는다.",
  ],
  confusables: [
    { slug: "progress-bar", diff: "진행 막대는 작업이 얼마나 진행됐는지 보인다(role=\"progressbar\"). 미터는 진행이 아니라 배터리처럼 범위 안의 지금 값을 보인다(role=\"meter\"). APG는 진행에 미터를 쓰지 말라고 한다." },
    { slug: "circular-progress", diff: "원형 진행 표시는 작업 진행률을 고리로 보인다. 둥근 계기판 모양이어도 진행이 아니라 범위 안의 지금 값이면 미터다." },
    { slug: "slider", diff: "슬라이더는 손잡이를 움직여 값을 바꾸는 입력이다. 미터는 값을 보여 주기만 하고 키 조작이 없다(APG '해당 없음')." },
    { slug: "chart", diff: "차트는 값 여러 개를 함께 그린다. 미터는 범위 안의 값 하나를 막대 하나로 보인다." },
    { slug: "bullet-chart", diff: "불릿 차트는 실적 막대에 목표선과 평가 구간을 더해 목표 대비를 보인다. 미터는 범위 안 값 하나만." },
  ],
  prompts: {
    ko: "설정의 저장 공간 화면에 미터를 넣어 줘. <meter min=\"0\" max=\"64\" low=\"40\" high=\"56\" optimum=\"0\" value=\"18\">에 <label>을 잇고, 옆에 '64GB 중 18GB 사용'을 글로도 보여 줘. 진행 막대(<progress>)는 쓰지 마.",
    en: "Add a meter to the storage settings screen: <meter min=\"0\" max=\"64\" low=\"40\" high=\"56\" optimum=\"0\" value=\"18\"> tied to a <label>, with '18 GB of 64 GB used' shown as text beside it. Don't use a progress bar (<progress>).",
    wrong: [
      { text: "저장 공간 진행 바 넣어 줘", slug: "progress-bar", why: "진행이 아닌데 <progress>·role=\"progressbar\"가 나온다. 범위 안의 지금 값은 '미터'(APG 정의)." },
      { text: "용량 슬라이더 보여 줘", slug: "slider", why: "끌어서 값을 바꾸는 입력이 나온다. 보여 주기만 하면 '미터'." },
    ],
  },
  anatomy: {
    markup: [
      "<label for> + <meter min max value>. min을 빼면 0, max를 빼면 1이다(MDN).",
      "low·high로 범위를 낮음·중간·높음으로 나누고 optimum으로 좋은 쪽을 알린다. optimum이 min과 low 사이면 낮은 쪽이 좋은 값이다(MDN).",
    ],
    aria: [
      "<meter>의 기본 역할은 meter다(MDN). 직접 만들면 role=\"meter\"에 aria-valuenow·aria-valuemin·aria-valuemax(APG).",
      "퍼센트로만 알리면 알기 어려울 때 aria-valuetext에 알아들을 글을 준다. 보이는 라벨이 있으면 aria-labelledby로 잇는다(APG).",
    ],
    keyboard: ["키 조작 없음 — APG 미터 패턴의 키보드 항목은 '해당 없음'이다."],
  },
  sources: [
    { title: "WAI-ARIA APG — Meter Pattern", url: "https://www.w3.org/WAI/ARIA/apg/patterns/meter/" },
    { title: "MDN — <meter>", url: "https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/meter" },
    { title: "Nielsen Norman Group — Dashboards: Making Charts and Graphs Easier to Understand", url: "https://www.nngroup.com/articles/dashboards-preattentive/" },
  ],
};

export default term;
