import { describe, expect, it } from "vitest";
import { getTerm, librarySearchNames, terms } from "@/content";
import { matches, normalize, toChosung } from "./search";

const find = (q: string) => terms.filter((t) => matches(t, q)).map((t) => t.slug);

describe("검색", () => {
  it("빈 검색어는 모두 보여 준다", () => {
    expect(find("  ")).toHaveLength(terms.length);
  });

  it("한글 이름으로 찾는다", () => {
    expect(find("토글").sort()).toEqual(["button-group", "pill-shape", "selected-state", "toggle", "toggle-button-group", "toggletip", "toolbar"]); // 선택됨 상태 요약의 "토글 버튼"(aria-pressed) // 알약 모양 설명의 "토글의 홈", 토글 버튼 그룹·토글팁도 "토글"을 품고, 툴바 설명에 "토글 버튼", 버튼 그룹 설명에 "토글 그룹"이 나온다
    expect(find("체크박스").sort()).toEqual(["accent-color", "checkbox", "multi-select", "selected-state"]); // 선택됨 상태 요약의 "체크박스·라디오 버튼" // 멀티 셀렉트의 별칭 "체크박스 드롭다운", 강조색 요약의 "체크박스·라디오 같은 폼 컨트롤"(CSS accent-color)
  });

  it("영문은 대소문자·공백·하이픈을 가리지 않는다", () => {
    expect(find("Bottom-Sheet")).toEqual(["bottom-sheet"]);
    expect(find("bottomsheet")).toEqual(["bottom-sheet"]);
  });

  it("풀어 쓴 별칭으로 찾는다", () => {
    expect(find("아래서 올라오는")).toContain("bottom-sheet");
  });

  it("초성으로 찾는다", () => {
    expect(find("ㅌㄱ")).toContain("toggle");
    // 초성은 부분 일치라 '시간 선택기'(피커)·'날짜 선택기'(데이트 피커)·'해시태그'(칩·태그 입력)·'선택 과부하'·'색상 선택기'·'기간 선택기'도 걸린다
    expect(find("ㅅㅌㄱ").sort()).toEqual(["chip", "choice-overload", "color-picker", "date-picker", "date-range-picker", "guest-checkout", "highlight", "histogram", "language-switcher", "overscroll-bounce", "picker", "shadow", "stagger", "system-font", "tag-input"]); // 히(스토그)램 // 오버스크롤 바운스의 별칭 '끝에(서 튕기)는' // 시스템 글꼴의 '(시)스템 글(꼴)', 그림자의 별칭 '(텍)스트 그(림자)', 언어 전환의 별칭 '언어 선택기', 하이라이트의 '(텍)스트 강(조)', 게스트 체크아웃의 '게(스트 결)제'
    expect(find("ㄹㄷㅇㅂㅌ").sort()).toEqual(["radio-button", "split-button"]); // (드)롭다운 버튼 — 분할 버튼의 별칭
    expect(find("ㅂㅌㅅㅌ").sort()).toEqual(["bottom-sheet", "button-group", "interaction-states", "scramble-text"]); // 상호작용 상태의 별칭 "버튼 상태" // 스크램(블 텍스트)·버튼 세트(버튼 그룹) — 초성은 부분 일치
  });

  it("모든 항목의 이름(한·영)·별칭은 정규화(띄어쓰기·기호 제거) 뒤에도 다른 항목과 겹치지 않는다 (T-13 정리)", () => {
    const owner = new Map<string, Set<string>>();
    const namesOf = (t: (typeof terms)[number]) => [t.nameKo, t.nameEn, ...t.aliases];
    for (const t of terms) for (const a of namesOf(t)) owner.set(normalize(a), (owner.get(normalize(a)) ?? new Set()).add(t.slug));
    const clash = [...owner].filter(([, s]) => s.size > 1).map(([k, s]) => `${k}: ${[...s].join(",")}`);
    expect(clash).toEqual([]);
    expect(find("그레이스케일")).toEqual(["css-filter"]); // 중립색의 '그레이 스케일'과 겹치던 것(묶음 2 검증 지적)
  });

  it("다른 항목과 겹치는 말은 둘 다 찾는다", () => {
    expect(find("dialog")).toContain("modal");
    expect(find("alertdialog").sort()).toEqual(["alert", "confirm"]); // 위험한 컨펌도 알럿 대화 상자로 만든다
    expect(find("알림").sort()).toEqual(["added-to-cart", "alert", "badge", "banner", "callout", "cookie-banner", "hidden-subscription", "notification-center", "permission-priming", "primary-color", "productive-expressive-motion", "snackbar", "toast"]); // 주색·보조색 요약의 3차 색 예 "배지·알림", 숨은 구독 요약의 "메일·알림도 보내지 않아", 콜아웃의 "알림 상자", 알림 센터, 쿠키 동의 배너의 별칭 "쿠키 알림", 담기 확인의 "장바구니 담김 알림", 권한 사전 안내의 "알림 허용 안내", 생산적·표현적 모션 요약의 "시스템 알림"(카본: 표현적 모션을 쓰는 곳)
  });

  it("옮긴 별칭은 새 항목에서 찾는다 (T-07)", () => {
    expect(find("date picker")).toEqual(["date-picker"]); // 피커는 휠 방식만 남김
    expect(getTerm("picker")!.aliases).not.toContain("date picker");
    expect(getTerm("toggle-button-group")!.aliases).not.toContain("button group");
    expect(find("button group").sort()).toEqual(["button-group", "toggle-button-group"]); // 'toggle button group'이 'button group'을 품는다
    expect(find("collapsible")).toEqual(["disclosure"]); // 묶음 2: 하나짜리 펼치기는 디스클로저로 옮김
    expect(find("details summary")).toEqual(["disclosure"]);
    expect(getTerm("accordion")!.aliases).not.toContain("collapsible");
    expect(find("첨부 파일")).toEqual(["attachment"]); // 묶음 3: 붙은 파일 표시는 첨부 파일로, 파일 업로드에는 '파일 첨부'(동작)만 남김
    expect(getTerm("file-upload")!.aliases).not.toContain("첨부 파일");
  });

  it("디자인 시스템의 다른 이름으로 이징 항목을 찾는다 (T-09 묶음 1)", () => {
    expect(find("exit easing")).toEqual(["ease-in"]); // 카본: 나가며 빨라지는 곡선
    expect(find("entrance easing")).toEqual(["ease-out"]); // 카본: 들어오는 곡선(값이 감속형)
    expect(find("sequencing")).toEqual(["choreography"]); // 머티리얼 2 안무의 시퀀싱
    expect(find("FastOutSlowInInterpolator")).toEqual(["standard-easing"]); // 머티리얼 2 안드로이드 이름
  });

  it("옮긴 별칭과 새 별칭으로 항목을 찾는다 (T-09 묶음 2)", () => {
    expect(find("fade through").sort()).toEqual(["crossfade", "fade-through"]); // 별칭은 옮겼고, 크로스페이드 요약이 차이를 설명하며 이름을 말한다
    expect(getTerm("crossfade")!.aliases).not.toContain("fade through");
    expect(find("container transform")).toEqual(["shared-element-transition"]); // 관제탑 판단으로 항목을 빼고 별칭을 되돌림(머티리얼 이름)
    expect(find("startViewTransition")).toEqual(["view-transition"]);
    expect(getTerm("shared-element-transition")!.aliases).not.toContain("view transition");
    expect(find("appear-above")).toEqual(["fade-up"]); // 폴라리스 토큰 이름
    expect(find("appear-below")).toEqual([]); // 반대 방향이라 넣지 않음
    expect(find("auto-forwarding")).toEqual(["carousel"]); // 닐슨 노먼 그룹
    expect(find("animate-spin")).toEqual(["spin"]); // 테일윈드 CSS
  });

  it("디자인 시스템·연구 글의 다른 이름으로 기존 항목을 찾는다 (T-08 묶음 3)", () => {
    expect(find("primary-detail")).toEqual(["list-detail"]); // 패턴플라이
    expect(find("card view")).toEqual(["card-grid"]); // 패턴플라이
    expect(find("global header")).toEqual(["header"]); // 카본
    expect(find("blank slate")).toEqual(["empty-state"]); // 프라이머 Blankslate
    expect(find("continuous scrolling")).toEqual(["infinite-scroll"]); // 닐슨 노먼 그룹
    expect(find("mini footer")).toEqual(["footer"]); // 닐슨 노먼 그룹 Footers 101
    expect(find("partially persistent header")).toEqual(["sticky-header"]);
    expect(find("instructional overlay")).toEqual(["coachmark"]);
    expect(find("exit-intent popup")).toEqual(["popup"]);
    expect(find("spotlight")).toContain("coachmark"); // 애틀래시안 Spotlight
    expect(find("no results page")).toEqual(["search-results"]); // 베이마드 'No Results' 쪽 = 검색 결과 0개 화면
    expect(find("banner landmark")).toEqual(["landmarks"]);
    expect(getTerm("infinite-scroll")!.aliases).not.toContain("feed"); // APG Feed(role=feed)는 별도 구조 — anatomy에서 연결
    expect(getTerm("popup")!.aliases).not.toContain("exit popup");
    expect(find("pancake stack")).toEqual(["sticky-footer"]);
    expect(find("plan matrix")).toEqual(["pricing-table"]);
  });

  it("주의·인지와 기억 항목을 별칭으로 찾고, 겹치는 이름은 둘 다 찾는다 (T-10 묶음 2)", () => {
    expect(find("초두 효과")).toEqual(["serial-position-effect"]);
    expect(find("recency effect")).toEqual(["serial-position-effect"]);
    expect(find("프라이밍").sort()).toEqual(["permission-priming", "priming"]); // 권한 사전 안내(퍼미션 프라이밍)와 같은 낱말을 쓴다 — 서로 연결
    expect(find("배너 맹시")).toEqual(["banner-blindness"]);
    expect(find("recognition rather than recall")).toEqual(["recognition-over-recall"]);
    expect(find("작업 기억")).toContain("working-memory");
  });

  it("T-10 새 항목의 이름·별칭은 다른 항목의 이름·별칭과 겹치지 않는다 (검증 반영)", () => {
    const t10 = ["closure", "common-fate", "common-region", "continuity", "figure-ground", "gestalt-principles", "pragnanz", "proximity", "similarity", "symmetry", "uniform-connectedness", "banner-blindness", "change-blindness", "cognitive-load", "inattentional-blindness", "mental-model", "preattentive-attributes", "priming", "recognition-over-recall", "selective-attention", "serial-position-effect", "visual-hierarchy", "working-memory", "authority-principle", "availability-heuristic", "commitment-consistency", "endowment-effect", "halo-effect", "ikea-effect", "negativity-bias", "occams-razor", "pareto-principle", "reciprocity-principle", "satisficing", "teslers-law", "affordance", "color-contrast", "discoverability", "focus-visible", "pour", "signifier", "slips-and-mistakes", "target-size", "usability-heuristics", "use-of-color", "confirmshaming", "dark-pattern", "hard-to-cancel", "hidden-costs", "hidden-subscription", "nagging", "preselection", "sneak-into-basket", "visual-interference", "comparison-prevention", "disguised-ads", "fake-scarcity", "fake-social-proof", "fake-urgency", "forced-action", "sludge", "trick-wording"];
    const names = (slug: string) => new Set([getTerm(slug)!.nameKo, getTerm(slug)!.nameEn, ...getTerm(slug)!.aliases].map(normalize));
    for (const slug of t10) {
      const mine = names(slug);
      const clash = terms.filter((o) => o.slug !== slug && [...names(o.slug)].some((n) => mine.has(n))).map((o) => o.slug);
      expect(clash, slug).toEqual([]);
    }
    // 출처에 없는 영문 별칭·다른 개념 별칭은 뺐다
    expect(getTerm("teslers-law")!.aliases).not.toContain("waterbed theory");
    expect(getTerm("commitment-consistency")!.aliases).not.toContain("commitment bias");
    expect(getTerm("commitment-consistency")!.aliases).not.toContain("약속 편향");
    expect(getTerm("visual-interference")!.aliases).not.toContain("hidden in plain sight");
    expect(getTerm("confirmshaming")!.aliases).not.toContain("emotional steering");
    expect(getTerm("social-proof")!.aliases).not.toContain("별점"); // 별점(star-rating)과 겹쳤고, 사회적 증거의 출처(NN/g)에는 star·rating이 없다
    // 한글 검색용 별칭은 그 항목을 찾는다
    for (const [q, slug] of [["슬립", "slips-and-mistakes"], ["미스테이크", "slips-and-mistakes"], ["색 대비", "color-contrast"], ["대비 비율", "color-contrast"], ["순차 공개 가격", "hidden-costs"], ["거절 망신 주기", "confirmshaming"], ["잘못된 위계", "visual-interference"]]) {
      expect(find(q), q).toContain(slug);
    }
  });

  it("UX 법칙과 편향·설득 항목을 별칭으로 찾는다 (T-10 묶음 3)", () => {
    expect(find("복잡성 보존의 법칙")).toEqual(["teslers-law"]);
    expect(find("Ockham's razor")).toEqual(["occams-razor"]);
    expect(find("80/20 rule")).toEqual(["pareto-principle"]);
    expect(find("halo error")).toEqual(["halo-effect"]);
    expect(find("이케아 효과")).toEqual(["ikea-effect"]);
    expect(find("availability bias")).toEqual(["availability-heuristic"]);
    expect(find("satisficer")).toEqual(["satisficing"]);
    expect(find("authority bias")).toEqual(["authority-principle"]);
    expect(find("commitment and consistency")).toEqual(["commitment-consistency"]); // 한글 이름은 상호성 원리 요약(여섯 원리 목록)에도 나온다
    expect(find("소유 효과")).toEqual(["endowment-effect"]);
  });

  it("상호작용·접근성 원리 항목을 별칭으로 찾는다 (T-10 묶음 4)", () => {
    expect(find("Nielsen's heuristics")).toEqual(["usability-heuristics"]);
    expect(find("perceived affordance")).toEqual(["affordance"]);
    expect(find("signifiers")).toEqual(["signifier"]);
    expect(find("discoverability")).toEqual(["discoverability"]);
    expect(find("slips and mistakes")).toEqual(["slips-and-mistakes"]);
    expect(find("POUR")).toEqual(["pour"]);
    expect(find("touch target size")).toEqual(["target-size"]);
    expect(find("contrast ratio")).toEqual(["color-contrast"]);
    expect(find("use of color")).toEqual(["use-of-color"]);
    expect(find("focus ring")).toEqual(["focus-visible"]);
  });

  it("다크 패턴 항목을 출처의 이름으로 찾는다 (T-10 묶음 5)", () => {
    expect(find("deceptive pattern")).toEqual(["dark-pattern"]);
    expect(find("roach motel")).toEqual(["hard-to-cancel"]);
    expect(find("roadblocks to cancellation")).toEqual(["hard-to-cancel"]);
    expect(find("false hierarchy")).toEqual(["visual-interference"]);
    expect(find("continuous prompting")).toEqual(["nagging"]);
    expect(find("deceptive snugness")).toEqual(["preselection"]);
    expect(find("drip pricing")).toEqual(["hidden-costs"]);
    expect(find("forced continuity")).toEqual(["hidden-subscription"]);
    expect(find("sneak-into-basket")).toEqual(["sneak-into-basket"]);
    expect(find("confirmshaming")).toEqual(["confirmshaming"]);
    expect(find("컨펌셰이밍")).toEqual(["confirmshaming"]);
  });

  it("다크 패턴 항목을 출처의 이름으로 찾는다 (T-10 묶음 6)", () => {
    expect(find("trick questions")).toEqual(["trick-wording"]);
    expect(find("forced registration")).toEqual(["forced-action"]);
    expect(find("baseless countdown timer")).toEqual(["fake-urgency"]);
    expect(find("false low stock message")).toEqual(["fake-scarcity"]);
    expect(find("false activity messages")).toEqual(["fake-social-proof"]);
    expect(find("disguised ads")).toEqual(["disguised-ads"]);
    expect(find("price comparison prevention")).toEqual(["comparison-prevention"]);
    expect(find("슬러지")).toEqual(["sludge"]);
  });

  it("라이브러리 컴포넌트 이름으로 찾고, 뜻이 다른 같은 이름은 뜻별 항목으로 간다 (T-14)", () => {
    const cards = terms.map((t) => ({ ...t, libs: librarySearchNames(t.slug) }));
    const lib = (q: string) => cards.filter((t) => matches(t, q)).map((t) => t.slug).sort();
    expect(lib("AlertDialog")).toEqual(["alert", "confirm", "dialog"]); // Compose BasicAlertDialog는 다이얼로그
    expect(lib("ModalBottomSheet")).toEqual(["bottom-sheet"]);
    expect(lib("Sonner")).toEqual(["toast"]);
    expect(lib("ExposedDropdownMenuBox")).toEqual(["dropdown"]);
    // Drawer: MUI(메뉴 판)·shadcn(바텀시트)·Ant(사이드 시트) — 뜻마다 다른 항목
    expect(lib("Drawer")).toEqual(expect.arrayContaining(["bottom-sheet", "drawer", "side-sheet"]));
    // shadcn·Radix Toggle은 토글 버튼 — 토글(스위치)은 자기 이름으로만 걸린다
    expect(lib("Toggle")).toContain("toggle-button-group");
  });

  it("상호작용 상태 항목을 이름·속성으로 찾는다 (T-15)", () => {
    expect(find("interaction states")).toEqual(["interaction-states"]); // 상호작용 상태 색에서 옮긴 별칭
    expect(getTerm("interaction-state-color")!.aliases).not.toContain("interaction states");
    expect(find("aria-disabled")).toContain("disabled-state");
    expect(find("readonly")).toEqual(["read-only-state"]);
    expect(find("aria-busy")).toContain("loading-state");
    expect(find(":visited")).toEqual(["visited-link"]);
    expect(find("dragged state")).toEqual(["sortable-list"]); // 끌기 상태는 두 번째 출처를 못 찾아 별칭으로
    expect(find("indeterminate").sort()).toEqual(["checkbox", "circular-progress"]); // 원형 진행 표시 요약의 불확정(indeterminate)
    expect(find("aria-expanded")).toContain("disclosure");
    expect(find("focus state")).toEqual(["focus-visible"]);
  });

  it("애니메이션 원칙과 기존 항목에 돌린 원칙 이름, 포스텔의 법칙 (T-19)", () => {
    expect(find("슬로우 인 슬로우 아웃")).toEqual(["ease-in-out"]); // 새 항목 대신 별칭
    expect(find("포즈 투 포즈")).toEqual(["keyframes"]);
    expect(find("아크")).toEqual(["motion-path"]);
    expect(find("arc")).toContain("motion-path"); // 영문 한 낱말 별칭. 검색은 순위 없이 사전 순서로 거르므로 search·arch 등을 품은 다른 항목도 함께 나온다
    expect(find("타이밍").sort()).toEqual(["asymmetric-timing", "duration"]); // 비대칭 타이밍도 이름에 품는다
    expect(find("오버래핑 액션")).toEqual(["follow-through"]);
    expect(find("스테이징")).toEqual(["staging"]);
    expect(find("과장")).toEqual(["exaggeration"]);
    expect(find("견고성 원칙")).toEqual(["postels-law"]);
  });

  it("모션 보강 항목과 옮긴 별칭 (T-16)", () => {
    expect(find("스크롤 트리거")).toEqual(["scroll-triggered-animation"]); // 스크롤 연동에서 옮김
    expect(getTerm("scroll-driven-animation")!.aliases).not.toContain("스크롤 트리거");
    expect(find("scroll snap").sort()).toEqual(["horizontal-scroll", "scroll-snap"]); // 별칭은 옮겼고, 가로 스크롤 요약이 scroll-snap을 말한다
    expect(getTerm("horizontal-scroll")!.aliases).not.toContain("scroll snap");
    expect(find("FLIP")).toEqual(expect.arrayContaining(["card-flip", "layout-animation"])); // 이름이 겹치는 두 항목 — 서로 짝(요약에 flip을 쓰는 다른 항목도 걸린다)
    expect(find("rubber banding")).toEqual(["overscroll-bounce"]);
    expect(find("layoutId")).toEqual(["shared-element-transition"]);
    expect(find("웨이브")).toEqual(["skeleton"]);
    expect(find("lottie")).toEqual(["lottie"]);
  });

  it("레이아웃 기초 항목 (T-17 묶음 1)", () => {
    expect(find("safe area")).toEqual(["safe-area"]);
    expect(find("windowing")).toEqual(["virtual-list"]);
    expect(find("above the fold")).toEqual(["above-the-fold"]);
    expect(find("aspect-ratio")).toEqual(expect.arrayContaining(["aspect-ratio"]));
    expect(find("grid-container")).toEqual(["container"]);
    expect(find("activity stream")).toEqual(["feed"]);
    expect(find("sticky section header")).toEqual(["sticky-section-header"]);
    expect(find("scroll indicator")).toEqual(["scrollbar"]);
    expect(find("ScrollArea")).toEqual(["scrollbar"]);
  });

  it("화면·구역·흐름 항목과 옮긴 별칭 (T-17 묶음 2)", () => {
    expect(find("첫 화면")).toContain("above-the-fold"); // 히어로에서 옮김(폴드 출처의 정의)
    expect(getTerm("hero")!.aliases).not.toContain("첫 화면");
    expect(find("lead space")).toEqual(["hero"]);
    expect(find("2FA")).toEqual(["two-factor-auth"]);
    expect(find("forgot password")).toEqual(["password-reset"]);
    expect(find("contact us")).toEqual(["contact-section"]);
    expect(find("CTA banner")).toEqual(["cta-section"]);
    expect(find("로고 띠")).toContain("logo-wall"); // 마키에서 옮김
    expect(getTerm("marquee")!.aliases).not.toContain("로고 띠");
    expect(find("grabber")).toEqual(["bottom-sheet"]);
    expect(find("navigation menu")).toContain("mega-menu");
    expect(find("HorizontalPager")).toEqual(["carousel"]);
    expect(find("glyph")).toEqual(["icon"]);
  });

  it("없는 말은 결과가 없다", () => {
    expect(find("캐러셀슬라이더없음")).toEqual([]);
  });

  it("보조 함수", () => {
    expect(normalize("Fade-Up ·x")).toBe("fadeupx");
    expect(toChosung("토글 a")).toBe("ㅌㄱ a");
  });
});
