import type { Term } from "../schema";

const term: Term = {
  slug: "file-upload",
  nameKo: "파일 업로드",
  nameEn: "File upload",
  category: "components",
  subcategory: "input",
  aliases: ["파일 첨부", "파일 올리기", "업로드 영역", "드롭존", "끌어다 놓기 영역", "file upload", "file input", "file uploader", "dropzone", "drop zone", "drag and drop upload", "input type=file"],
  tagline: "내 기기의 파일을 골라 보내는 입력",
  summary:
    "'파일 선택' 버튼으로 기기의 파일을 골라 보내는 입력. 넓은 화면에서는 파일을 끌어다 놓는 영역(드롭존)을 함께 두고, 고른 파일마다 이름·크기·올리는 진행·빼기 버튼을 보여 준다. 기본은 HTML <input type=\"file\">이라 키보드·화면 낭독기가 그대로 쓸 수 있다. 끌어다 놓기는 보조일 뿐 — 끌기를 못 하는 사람을 위해 같은 일을 누르기 하나로도 할 수 있어야 한다(WCAG 2.5.7).",
  usage: [
    "서류 제출·사진 첨부·자료 가져오기처럼 사용자 기기의 파일이 필요할 때.",
    "받는 형식·크기 한도를 버튼 옆에 미리 적는다(예: 그림·PDF, 5MB까지). 고른 뒤 틀리면 그 파일 옆에 이유를 적는다.",
    "여러 파일이면 파일마다 진행 막대와 '빼기'를 둔다. 영국 정부 디자인 시스템(GOV.UK)은 음성 인식 도구 사용자가 브라우저 기본 파일 입력을 명령으로 누르기 어렵다는 조사 결과를 밝히고, 끌어다 놓을 자리가 눈에 보이는 개선판을 내놓았다.",
  ],
  confusables: [
    { slug: "progress-bar", diff: "진행 막대는 '얼마나 됐나'를 보여 주는 표시이고, 파일 업로드는 파일을 고르는 입력이다. 파일 업로드 안에 파일마다 진행 막대가 들어간다." },
    { slug: "empty-state", diff: "빈 상태는 내용이 없을 때 그 자리를 안내로 채운 화면이다. 점선 테두리의 드롭존은 비어 보여도 파일을 받는 입력 자리다 — '아직 파일 없음' 빈 상태 안에 업로드 버튼을 두기도 한다." },
    { slug: "attachment", diff: "첨부 파일은 이미 붙었거나 받을 수 있는 파일 하나를 이름·크기·상태와 함께 보이는 표시다. 파일 업로드는 파일을 고르는 입력이다." },
  ],
  prompts: {
    ko: "서류 첨부용 파일 업로드를 만들어 줘. 라벨이 '파일 선택' 버튼처럼 보이는 네이티브 <input type=\"file\" multiple accept=\"image/*,.pdf\">, 둘레에 끌어다 놓기 영역(보조), 형식·5MB 한도 안내를 aria-describedby로 연결. 고른 파일마다 이름·크기·<progress> 진행·'○○ 빼기' 버튼, 너무 크면 그 파일 옆에 이유. 올리는 상태는 role=\"status\"로 알려 줘.",
    en: "Build a file upload for document attachments: a native <input type=\"file\" multiple accept=\"image/*,.pdf\"> whose label looks like a 'Choose files' button, a surrounding drag-and-drop area as an extra, and the format/5MB limit hint linked with aria-describedby. For each chosen file show the name, size, a <progress> bar and a 'Remove <name>' button, with the reason next to any file that's too large. Announce upload status with role=\"status\".",
    wrong: [
      { text: "업로드 진행 바 만들어 줘", slug: "progress-bar", why: "진행 막대 하나만 나온다. 파일을 고르는 입력부터 필요하면 '파일 업로드'라고 말한다." },
      { text: "끌어다 놓는 박스 만들어 줘", why: "끌기만 되는 영역이 나와 키보드·끌기 어려운 사람이 못 쓴다. '파일 선택 버튼 + 끌어다 놓기 보조'라고 말한다." },
    ],
  },
  anatomy: {
    markup: [
      "<input type=\"file\" id=\"f\" multiple accept=\"image/*,.pdf\"> + <label for=\"f\">파일 선택</label>. 버튼처럼 꾸밀 때 입력을 display: none으로 숨기지 않는다(초점이 사라진다) — 화면 밖으로만 숨긴다.",
      "드롭존: dragover에서 preventDefault, drop에서 e.dataTransfer.files를 읽는다.",
      "파일마다 <progress value max>와 '빼기' 버튼. 크기·형식 검사는 브라우저에서 한 번, 서버에서 다시.",
    ],
    aria: [
      "형식·한도 안내는 aria-describedby로 입력에 연결한다.",
      "올리는 중·완료·실패는 role=\"status\"로 알린다(WCAG 4.1.3). 빼기 버튼 이름에 파일 이름을 넣는다.",
      "끌어다 놓기만으로 끝나는 기능이면 안 된다(WCAG 2.5.7 Dragging Movements).",
    ],
    keyboard: ["Tab: 파일 선택으로", "Enter·Space: 파일 고르기 창 열기", "Tab: 파일마다 빼기 버튼"],
  },
  sources: [
    { title: "MDN — <input type=\"file\">", url: "https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/input/file" },
    { title: "GOV.UK Design System — File upload", url: "https://design-system.service.gov.uk/components/file-upload/" },
    { title: "WCAG 2.2 — Understanding 2.5.7 Dragging Movements", url: "https://www.w3.org/WAI/WCAG22/Understanding/dragging-movements.html" },
  ],
};

export default term;
