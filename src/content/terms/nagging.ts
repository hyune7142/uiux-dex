import type { Term } from "../schema";

const term: Term = {
  slug: "nagging",
  nameKo: "반복 간섭",
  nameEn: "Nagging",
  category: "ux-principles",
  subcategory: "deceptive-pattern",
  aliases: ["반복 간섭", "반복 요구", "거듭 묻기", "nagging", "continuous prompting"],
  tagline: "거절해도 '나중에'만 주고 또 묻는다",
  summary:
    "하려는 일을 하는 동안, 사용자에게 이롭지 않을 수 있는 다른 요청으로 끈질기게 끼어드는 다크 패턴(deceptive.design). 끼어들 때마다 시간과 주의를 빼앗는 일종의 '세금'이라, 쌓이면 사용자가 차라리 들어주는 편이 낫다고 포기하게 된다. FTC 부록 A는 거듭·방해되게 묻거나, 영구히 거절할 수 없게 해 놓고 계속 다시 묻는 것으로, EDPB는 'Continuous prompting'(지침 각주: 학술 문헌의 'Nagging'과 밀접)으로 정의한다.",
  usage: [
    "FTC 부록 A의 예: 데이터 제공이나 쿠키 허용을 묻고는 보기를 '예'·'아니요'가 아니라 '예'·'나중에'로 거듭 내민다. deceptive.design의 예: 2018년 인스타그램이 몇 달 동안 알림을 켜라고 거듭 물었고, 거절 보기는 'Not Now'뿐이라 요청이 계속됐다(Gray 외, 2018).",
    "EDPB 'Continuous prompting': 필요한 것보다 많은 개인정보나 새 처리 목적에 대한 동의를 거듭 요청한다. 한 기기나 여러 기기에서 반복될 수 있고, 쓸 때마다 거절하느라 지친 사용자는 결국 들어주기 쉽다.",
    "NN/g의 예: 이미 거절한 요청을 계속 조른다 — 모바일 앱 권한 요청이 거듭 뜨면 거절하는 데 힘이 너무 들어 포기할 수 있다.",
    "정직한 대안: 거절 보기를 '아니요'로 분명히 두고, 거절을 기억해 다시 묻지 않는다 — 다시 물어야 하면 사용자가 그 기능을 쓰려는 순간에 한 번 — 이 사전의 설명.",
    "한국 법(현행 본문, 2026-07-21 시행): 전자상거래법 제21조의2 제1항 제5호는 소비자가 이미 선택·결정한 내용을 바꾸라고 팝업창 등으로 반복 요구해 자유로운 의사결정을 방해하는 행위를 정한다. 단서: 그 요구를 대통령령으로 정하는 기간 이상 받지 않도록 선택할 수 있게 한 경우는 제외 — 시행령 제27조의2는 그 기간을 7일로 정한다. 해당 여부 판단은 하지 않는다(법률 자문 아님).",
  ],
  confusables: [
    { slug: "dark-pattern", diff: "다크 패턴은 속이는 설계 전체이고, 반복 간섭은 그중 거절을 받아들이지 않고 계속 묻는 유형이다." },
    { slug: "popup", diff: "팝업은 페이지가 띄우는 창이고, 반복 간섭은 이미 거절한 요청을 팝업 등으로 또 띄우는 것이다. 전자상거래법 제21조의2 제1항 제5호가 '팝업창 등을 통하여 반복적으로 요구'를 정한다." },
    { slug: "modal", diff: "모달은 뒤를 막고 답을 받는 창이다. 반복 간섭을 모달로 띄우면 할 일을 할 때마다 같은 요청에 막혀 답해야 한다 — 이 사전의 설명." },
    { slug: "permission-priming", diff: "권한 요청 사전 안내는 기능을 쓰려는 순간 한 번 이유를 설명하는 화면이다. NN/g는 모바일 앱 권한 요청이 거듭 뜨는 것을 반복 간섭의 예로 든다." },
  ],
  prompts: {
    ko: "앱의 알림 허용 요청을 정직하게 바꿔 줘. 보기는 '알림 켜기'와 '아니요' 두 개로 두고, '아니요'를 고르면 그 선택을 저장해 다시 묻지 마. 나중에 켜고 싶은 사람을 위해 설정 화면에 알림 토글을 두고, 요청은 사용자가 알림이 필요한 기능(예: 배송 알림 받기)을 누를 때만 띄워.",
    en: "Make the notification request honest: offer 'Turn on notifications' and 'No', and when people choose 'No', remember it and stop asking. Put a notifications toggle in Settings for anyone who wants it later, and show the request only when the user taps a feature that needs notifications (e.g. delivery updates).",
    wrong: [
      { text: "거절 보기는 '나중에'로만 두고 앱 켤 때마다 다시 띄워 줘", why: "FTC 부록 A가 반복 간섭의 예로 드는 '예/나중에' 모양 그대로다." },
      { text: "알림 권한 묻기 전에 이유 설명 화면 넣어 줘", slug: "permission-priming", why: "기능을 쓰려는 순간 한 번 이유를 설명하는 권한 요청 사전 안내다. 거절한 뒤 계속 다시 묻지만 않으면 반복 간섭이 아니다." },
    ],
  },
  anatomy: {
    markup: ["요청에는 '아니요'처럼 영구히 거절하는 보기를 두고, 거절한 상태를 저장한다. 다시 켜는 길은 설정 화면에 둔다 — 이 사전의 설명."],
    aria: ["요청 창이 뜨면 초점을 창 안으로 옮기고, 닫히면 하던 자리로 돌려준다. 거절 버튼 이름에 결과를 담는다('아니요, 다시 묻지 않기') — 이 사전의 설명."],
    keyboard: ["Esc로 요청 창을 닫을 수 있어야 하고, Esc를 거절로 기억할지는 화면에 밝힌다 — 이 사전의 설명."],
  },
  sources: [
    { title: "Deceptive Patterns (deceptive.design) — Nagging", url: "https://www.deceptive.design/types/nagging" },
    { title: "FTC Staff Report (2022) — Bringing Dark Patterns to Light (Nagging, Appendix A)", url: "https://www.ftc.gov/system/files/ftc_gov/pdf/P214800%20Dark%20Patterns%20Report%209.14.2022%20-%20FINAL.pdf" },
    { title: "FTC — Bringing Dark Patterns to Light (보고서 쪽, 2022년 9월)", url: "https://www.ftc.gov/reports/bringing-dark-patterns-light" },
    { title: "EDPB — Guidelines 03/2022 (Continuous prompting, 4.1.1)", url: "https://www.edpb.europa.eu/system/files/documents/2023-02/edpb_03-2022_guidelines_on_deceptive_design_patterns_in_social_media_platform_interfaces_v2_en_0.pdf" },
    { title: "Nielsen Norman Group — Deceptive Patterns in UX (Nagging)", url: "https://www.nngroup.com/articles/deceptive-patterns/" },
    { title: "국가법령정보센터 — 전자상거래법 제21조의2 제1항 제5호", url: "https://www.law.go.kr/%EB%B2%95%EB%A0%B9/%EC%A0%84%EC%9E%90%EC%83%81%EA%B1%B0%EB%9E%98%EB%93%B1%EC%97%90%EC%84%9C%EC%9D%98%EC%86%8C%EB%B9%84%EC%9E%90%EB%B3%B4%ED%98%B8%EC%97%90%EA%B4%80%ED%95%9C%EB%B2%95%EB%A5%A0/%EC%A0%9C21%EC%A1%B0%EC%9D%982" },
    { title: "국가법령정보센터 — 전자상거래법 시행령 제27조의2 (변경 요구의 제한 기간 7일)", url: "https://www.law.go.kr/%EB%B2%95%EB%A0%B9/%EC%A0%84%EC%9E%90%EC%83%81%EA%B1%B0%EB%9E%98%EB%93%B1%EC%97%90%EC%84%9C%EC%9D%98%EC%86%8C%EB%B9%84%EC%9E%90%EB%B3%B4%ED%98%B8%EC%97%90%EA%B4%80%ED%95%9C%EB%B2%95%EB%A5%A0%EC%8B%9C%ED%96%89%EB%A0%B9/%EC%A0%9C27%EC%A1%B0%EC%9D%982" },
  ],
};

export default term;
