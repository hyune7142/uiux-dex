import type { Term } from "../schema";

const term: Term = {
  slug: "attachment",
  nameKo: "첨부 파일",
  nameEn: "Attachment / File",
  category: "components",
  subcategory: "content",
  aliases: ["첨부 파일", "첨부", "첨부물", "파일 카드", "파일 항목", "내려받기 파일", "attachment", "file", "file item", "download"],
  tagline: "이미 붙은 파일 하나를 이름·크기·상태와 함께 보이는 것",
  summary:
    "올린 첨부 파일이나 내려받을 PDF처럼 파일 하나를 아이콘·이름·종류·크기와 함께 보인다. component.gallery는 File('올린 첨부 파일이나 내려받을 PDF 같은 파일의 표현', 다른 이름 Attachment·Download)로, 섀드씨엔은 Attachment('미디어·정보·올리기 상태·동작과 함께 파일이나 그림 첨부를 보임')로 부른다. 섀드씨엔 Attachment의 상태(idle·uploading·processing·error·done)는 앱이 넣어 준다('Set state to reflect the upload lifecycle') — 파일을 고르는 입력은 파일 업로드다.",
  usage: [
    "채팅 입력창·메시지 대화·올린 목록에 붙은 파일과 그림을 보일 때(섀드씨엔).",
    "내려받을 문서를 이름·형식·크기와 함께 보일 때(component.gallery 'Download').",
    "실패하면 이유를 글로 적어 색만으로 오류를 알리지 않는다(섀드씨엔).",
  ],
  confusables: [
    { slug: "file-upload", diff: "파일 업로드는 기기에서 파일을 고르는 입력이다. 첨부 파일은 이미 붙었거나 받을 수 있는 파일 하나를 보이는 표시로, 업로드 뒤 목록에 줄지어 나온다." },
    { slug: "chip", diff: "칩은 짧은 낱말 하나를 둥근 알약 모양으로 보이고 ×로 뺀다. 첨부 파일은 아이콘·파일 이름·종류·크기·상태를 함께 보이는 카드에 가깝다." },
  ],
  prompts: {
    ko: "메시지 입력창 위에 붙인 파일들을 첨부 파일 카드로 보여 줘. 카드마다 형식 아이콘, 파일 이름, '형식 · 크기' 또는 '올리는 중 · 64%', 실패면 이유 글과 '다시 시도'. 아이콘만 있는 빼기 버튼에는 '○○ 빼기' aria-label, 빼면 다음 카드로 초점.",
    en: "Show the files attached above the message composer as attachment cards: a format icon, the file name, 'Type · size' or 'Uploading · 64%', and on failure a reason and 'Retry'. The icon-only remove button gets an aria-label like 'Remove <name>', and removing moves focus to the next card.",
    wrong: [
      { text: "파일 업로드 만들어 줘", slug: "file-upload", why: "파일을 고르는 입력부터 나온다. 이미 붙은 파일을 보이기만 하려면 '첨부 파일(attachment)'." },
      { text: "파일 이름을 칩으로 보여 줘", slug: "chip", why: "낱말만 든 알약이 나와 크기·상태 자리가 없다. '첨부 파일 카드'라고 말한다." },
    ],
  },
  anatomy: {
    markup: [
      "아이콘이나 그림 미리보기 + 이름 + 보조 정보(종류·크기·올리기 상태) + 동작 버튼 (섀드씨엔 Media·Title·Description·Actions).",
      "카드 전체를 누르는 트리거(<button>)는 동작 버튼 뒤에 깔려 둘 다 따로 초점·누르기가 된다(섀드씨엔).",
    ],
    aria: [
      "아이콘만 있는 동작 버튼에는 동작과 대상을 함께 적은 aria-label(섀드씨엔 예: 'Remove sales-dashboard.pdf').",
      "글이 없는 카드 트리거에도 누르면 무엇을 하는지 aria-label(섀드씨엔).",
      "실패 이유는 설명 글에 남겨 색만으로 알리지 않는다(섀드씨엔).",
    ],
    keyboard: [
      "카드 트리거와 동작 버튼에 따로 초점이 간다(섀드씨엔).",
      "이 사전의 체험: 빼면 초점이 다음 카드로(없으면 입력칸으로) 옮겨 가고 role=\"status\"로 알린다.",
    ],
  },
  sources: [
    { title: "component.gallery — File", url: "https://component.gallery/components/file/" },
    { title: "shadcn/ui — Attachment", url: "https://ui.shadcn.com/docs/components/base/attachment" },
  ],
};

export default term;
