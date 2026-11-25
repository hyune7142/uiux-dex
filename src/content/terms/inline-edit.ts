import type { Term } from "../schema";

const term: Term = {
  slug: "inline-edit",
  nameKo: "제자리 편집",
  nameEn: "Inline edit",
  category: "components",
  subcategory: "input",
  aliases: ["인라인 편집", "인라인 에디트", "그 자리에서 고치기", "제목 바로 고치기", "이름 바꾸기 칸", "inline edit", "inline editing", "editable", "edit in place", "click to edit"],
  tagline: "읽던 글을 그 자리에서 입력칸으로 바꿔 고치는 것",
  summary:
    "평소에는 그냥 글(프로젝트 이름, 설명 값)로 보이다가 누르면 같은 자리에서 입력칸으로 바뀌어 고치고, 저장하면 다시 글로 돌아오는 부품. 애틀래시안은 '읽기와 편집을 같은 페이지에서 오가는 입력'으로, 패턴플라이는 '설명 목록 등의 읽기 전용 보기와 편집 보기를 오가게 한다'고, 차크라 UI는 Editable을 '글을 제자리에서 이름 바꾸기'라고 설명한다. 애틀래시안은 확인(✓)·취소(✕) 버튼을 접근성을 위해 남겨 두라고 한다.",
  usage: [
    "가끔 고치는 값 하나를 따로 편집 화면이나 창 없이 고칠 때(보드 이름, 할 일 제목, 설명 목록의 값).",
    "고칠 값이 여럿이고 서로 엮여 있으면 편집 화면(폼)으로 한꺼번에 고치게 한다.",
    "고칠 수 있다는 걸 알 수 있게 연필 아이콘·'이름 바꾸기' 버튼을 둔다 — 글만 눌러야 바뀌면 키보드·화면 낭독기 사용자는 모른다.",
  ],
  confusables: [
    { slug: "text-field", diff: "텍스트 필드는 늘 입력칸 모양이다. 제자리 편집은 평소에 글로 보이다가 고칠 때만 입력칸으로 바뀐다." },
    { slug: "description-list", diff: "설명 목록은 '이름: 값'을 읽기로 보여 준다. 제자리 편집은 그 값을 그 자리에서 고치게 덧붙인 동작이다(패턴플라이)." },
  ],
  prompts: {
    ko: "프로젝트 설정에서 '프로젝트 이름'을 제자리 편집으로 만들어 줘. 평소엔 이름 글 + '이름 바꾸기' 버튼(연필), 누르면 그 자리에 입력칸(값 전체 선택)과 '저장'·'취소' 버튼. Enter면 저장, Esc면 취소, 빈 값이면 저장하지 말고 오류를 칸에 이어 줘. 끝나면 '이름 바꾸기' 버튼으로 초점을 돌려주고 '저장했어요'를 알려 줘.",
    en: "Make 'Project name' in project settings an inline edit: normally the name text with a 'Rename' (pencil) button; pressing it swaps in an input (value selected) with 'Save' and 'Cancel' buttons. Enter saves, Esc cancels, an empty value isn't saved and shows an error linked to the input. When done, return focus to the 'Rename' button and announce 'Saved'.",
    wrong: [
      { text: "프로젝트 이름 수정 창 띄워 줘", slug: "modal", why: "이름 하나 고치려고 화면을 덮는 창이 뜬다. 그 자리에서 고치려면 '제자리 편집(인라인 에디트)'." },
      { text: "프로젝트 이름 입력칸 넣어 줘", slug: "text-field", why: "늘 입력칸으로 보여 읽기 화면이 폼처럼 된다. 평소엔 글, 고칠 때만 칸이면 '제자리 편집'." },
    ],
  },
  anatomy: {
    markup: [
      "읽기 상태: 값 글 + '이름 바꾸기' 버튼. 편집 상태: 같은 자리에 <label>이 있는 입력칸 + 저장(✓)·취소(✕) 버튼(애틀래시안).",
      "차크라 Editable은 미리보기·입력·편집·취소·저장 부분으로 나눈다.",
    ],
    aria: [
      "아이콘 버튼에 이름('프로젝트 이름 바꾸기'), 저장 결과는 role=\"status\"로 알린다.",
      "빈 값 같은 오류는 aria-invalid + aria-describedby로 칸에 잇는다.",
    ],
    keyboard: [
      "Enter: 저장(차크라 Editable의 submitMode 'enter'). 칸을 떠날 때 저장하는 방식도 있다(submitMode 'blur').",
      "이 사전의 체험: Esc로 취소. 저장·취소 뒤 '이름 바꾸기' 버튼으로 초점이 돌아온다.",
    ],
  },
  sources: [
    { title: "Atlassian Design System — Inline edit", url: "https://atlassian.design/components/inline-edit/examples" },
    { title: "PatternFly — Inline edit", url: "https://www.patternfly.org/components/inline-edit/" },
    { title: "Chakra UI — Editable", url: "https://chakra-ui.com/docs/components/editable" },
  ],
};

export default term;
