import type { Term } from "../schema";

const term: Term = {
  slug: "progress-bar",
  nameKo: "진행 막대",
  nameEn: "Progress bar",
  category: "components",
  subcategory: "feedback",
  aliases: ["프로그레스 바", "진행 바", "진행률 표시", "로딩 바", "업로드 바", "progress bar", "progress indicator", "linear progress", "퍼센트 막대"],
  tagline: "작업이 몇 % 됐는지 가로 막대를 채워 보여 주는 표시",
  summary:
    "업로드·설치처럼 시간이 걸리는 작업이 얼마나 됐는지 가로 막대를 채워 보여 주는 표시. 남은 양을 알면 '확정형'으로 %를 채우고, 모르면 막대 안을 오가는 '불확정형'으로 쓴다. 사용자가 움직일 수 없는 '보여 주기 전용'이다.",
  usage: [
    "10초 넘게 걸리는 작업에는 몇 % 됐는지 보여 주는 진행 막대가 기다림을 견디게 한다(Nielsen Norman Group).",
    "%와 남은 시간을 글로도 함께 보여 주고, 오래 걸리면 취소 버튼을 둔다.",
    "남은 양이 아니라 '이미 정해진 범위 안의 값'(디스크 사용량, 비밀번호 강도)을 보여 주면 진행 막대가 아니라 미터(meter)다.",
  ],
  confusables: [
    { slug: "spinner", diff: "스피너는 끝을 모를 때 돌기만 하고, 진행 막대는 몇 % 됐는지 채워 보여 준다." },
    { slug: "skeleton", diff: "스켈레톤은 불러올 내용의 모양을 미리 그리고, 진행 막대는 작업의 진행 정도를 보여 준다." },
    { slug: "slider", diff: "슬라이더는 손잡이를 끌어 값을 바꾸는 입력이고, 진행 막대는 보여 주기만 해 움직일 수 없다." },
    { slug: "count-up", diff: "카운트 업은 정해진 숫자를 꾸밈으로 올려 보일 뿐이고, 진행 막대는 실제 작업이 얼마나 됐는지 보여 준다." },
    { slug: "goal-gradient-effect", diff: "목표 기울기 효과는 끝이 가까워 보일수록 사람이 서두르는 원리이고, 진행 막대는 그 진행 정도를 보여 주는 UI다." },
    { slug: "scroll-driven-animation", diff: "글 위의 '얼마나 읽었나' 막대는 작업 진행이 아니라 스크롤 위치에 묶인 장식이라 스크롤 연동 애니메이션으로 만든다." },
    { slug: "file-upload", diff: "파일 업로드는 파일을 고르는 입력이다. 고른 파일마다 올리는 정도를 진행 막대로 보여 준다." },
    { slug: "step-indicator", diff: "단계 표시기는 단계마다 이름과 끝냄·현재 상태가 있다. 진행 막대는 이름 없이 % 만큼 찬다." },
    { slug: "circular-progress", diff: "원형 진행 표시는 같은 비율을 고리로 보여 줘 좁은 정사각형 자리에 맞다. 진행 막대는 넓은 가로 자리에 맞다." },
    { slug: "meter", diff: "미터는 진행이 아니라 배터리·연료량처럼 정해진 범위 안의 지금 값을 보인다(role=\"meter\"). APG는 진행에는 미터 대신 progressbar를 쓰라고 한다." },
    { slug: "continuity", diff: "연속성은 이어진 선을 따라 읽는 지각 원리다. IxDF는 한 일과 남은 양을 한 줄로 보여 주는 진행 막대를 그 예로 든다." },
    { slug: "bullet-chart", diff: "불릿 차트는 지표 실적을 목표선·평가 구간과 견주는 차트다. 진행 막대는 작업이 얼마나 끝났는지만 보인다." },
  ],
  prompts: {
    ko: "파일 업로드 진행 막대를 만들어 줘. <progress max=\"100\" value>에 라벨 '사진 업로드'를 잇고, 옆에 '45%'와 남은 시간을 글로 보여 줘. 끝나면 role=\"status\"로 '업로드 완료'를 알리고, 진행 중엔 '취소' 버튼을 둬.",
    en: "Build a file-upload progress bar: <progress max=\"100\" value> labelled 'Photo upload', with '45%' and the time remaining shown as text beside it. Announce 'Upload complete' via role=\"status\" when done, and show a 'Cancel' button while it runs.",
    wrong: [
      { text: "업로드 로딩 표시 넣어 줘", slug: "spinner", why: "도는 원이 나와 얼마나 남았는지 알 수 없다. 남은 양을 알면 진행 막대라고 말한다." },
      { text: "업로드 슬라이더 넣어 줘", slug: "slider", why: "사용자가 끌어서 바꾸는 입력이 나온다." },
    ],
  },
  anatomy: {
    markup: ["<progress max=\"100\" value=\"45\">. value를 빼면 불확정형.", "직접 만들면 role=\"progressbar\" + aria-valuenow·aria-valuemin·aria-valuemax."],
    aria: ["이름은 <label for>나 aria-label로('사진 업로드').", "불확정형은 aria-valuenow를 두지 않는다. 끝나면 role=\"status\"로 결과를 알린다."],
    keyboard: ["진행 막대는 초점을 받지 않는다. 함께 두는 '취소' 버튼만 Tab으로 닿는다."],
  },
  sources: [
    { title: "MDN — <progress>", url: "https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/progress" },
    { title: "MDN — ARIA progressbar role", url: "https://developer.mozilla.org/en-US/docs/Web/Accessibility/ARIA/Reference/Roles/progressbar_role" },
    { title: "Nielsen Norman Group — Progress Indicators Make a Slow System Less Insufferable", url: "https://www.nngroup.com/articles/progress-indicators/" },
    { title: "WAI-ARIA APG — Meter Pattern", url: "https://www.w3.org/WAI/ARIA/apg/patterns/meter/" },
  ],
};

export default term;
