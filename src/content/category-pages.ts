import { categories, categoryPath, terms } from ".";
import { termsEn } from "./en";
import type { Category, Term } from "./schema";
import { localePath, type Locale } from "@/lib/i18n";

// 분류 페이지(/<큰 분류>, /<큰 분류>/<작은 분류>)의 제목·소개. 개수는 데이터에서 센다.
// heading: 검색되는 이름(h1·title 앞부분), tail: 큰 분류 h1의 대표 작은 분류(3~4개), intro: 그 분류가 무엇인지 한두 문장(categories.ts 주석·항목 요약에서, 사실만).
const copy: Record<string, { heading: string; tail?: string; intro: string }> = {
  components: {
    heading: "UI 컴포넌트 용어",
    tail: "버튼·입력·겹침 창·차트",
    intro: "버튼·입력칸·메뉴·겹침 창처럼 화면을 이루는 부품의 이름이에요. 차트 종류와 차트 구성, 호버·비활성 같은 상호작용 상태도 여기에 있어요.",
  },
  "components/input": { heading: "입력 컴포넌트 종류", intro: "토글·체크박스·드롭다운·텍스트 필드처럼 값을 넣거나 고르는 UI 컴포넌트와, 폼·필드셋처럼 입력칸을 묶는 틀이에요." },
  "components/action": { heading: "버튼 종류", intro: "버튼·아이콘 버튼·분할 버튼·케밥 메뉴처럼 누르거나 밀어서 동작을 실행하는 UI와, 그런 버튼을 모은 툴바·버튼 그룹이에요." },
  "components/navigation": { heading: "내비게이션 UI 종류", intro: "탭·햄버거 메뉴·하단 탭바·브레드크럼처럼 화면 사이를 오가거나 지금 위치를 알려 주는 UI예요." },
  "components/feedback": { heading: "피드백 UI 종류", intro: "토스트·스낵바·스피너·스켈레톤·진행 막대처럼 상태·진행·결과를 사용자에게 알려 주는 UI예요." },
  "components/overlay": { heading: "겹침 창 종류 (모달·팝업·툴팁)", intro: "모달·다이얼로그·바텀시트·팝오버·툴팁처럼 화면 위에 겹쳐 뜨는 UI와, 그 뒤를 덮는 백드롭이에요." },
  "components/content": { heading: "콘텐츠 컴포넌트 종류", intro: "캐러셀·아코디언·데이터 표·카드·타임라인처럼 여러 콘텐츠를 담아 보여 주는 UI예요." },
  "components/data-viz": { heading: "차트 종류", intro: "막대·선·원·산점도·히트맵처럼 데이터를 그리는 차트의 모양이에요." },
  "components/chart-parts": {
    heading: "차트 구성 요소",
    intro: "축·격자선·범례·데이터 레이블·툴팁·기준선처럼 차트 안의 부품과, 대체 설명·확대·드릴다운처럼 차트를 읽고 살피게 하는 장치예요.",
  },
  "components/states": {
    heading: "UI 상태 종류 (호버·비활성 등)",
    intro: "호버·눌림·비활성·읽기 전용·선택됨·로딩처럼 특정 위젯이 아니라 여러 컴포넌트에 공통으로 붙는 상호작용 상태예요.",
  },
  "layout-patterns": {
    heading: "레이아웃·패턴 용어",
    tail: "페이지 구역·배치·화면 유형",
    intro: "헤더·히어로 같은 페이지 구역, 카드 그리드 같은 배치, 페이지네이션 같은 흐름, 빈 상태·온보딩 같은 화면 유형의 이름이에요. 안전 영역·컨테이너처럼 화면 틀의 규칙과 단위도 함께 있어요.",
  },
  "layout-patterns/section": { heading: "페이지 구역 종류", intro: "헤더·히어로·푸터·가격표·자주 묻는 질문 구역처럼 페이지를 이루는 구역의 이름이에요." },
  "layout-patterns/arrangement": { heading: "레이아웃 배치 종류", intro: "카드 그리드·벤토 그리드·Z 패턴·스플릿 화면처럼 요소를 화면에 늘어놓는 방식이에요." },
  "layout-patterns/flow": { heading: "UX 흐름 패턴 종류", intro: "페이지네이션·무한 스크롤·위저드·체크아웃 흐름처럼 목록을 넘겨 보거나 여러 단계를 거쳐 일을 마치는 흐름과, 실행 취소·당겨서 새로고침 같은 상호작용 패턴이에요." },
  "layout-patterns/screen-type": { heading: "화면 유형 종류", intro: "빈 상태·온보딩·스플래시 화면·대시보드처럼 화면 한 장 전체가 맡는 역할이에요." },
  "layout-patterns/layout-foundation": {
    heading: "레이아웃 기초 용어",
    intro: "안전 영역·컨테이너·가로세로 비율·RTL·가상 목록처럼 보이는 구역이 아니라 화면 틀의 규칙과 단위예요.",
  },
  motion: {
    heading: "모션 용어",
    tail: "등장·퇴장, 이징, 화면 전환",
    intro: "요소가 나타나고 사라지거나 바뀌는 움직임과 그 빠르기 곡선(이징)을 부르는 이름이에요. 텍스트 효과, 스크롤 효과, 지속 시간·키프레임 같은 원칙과 만드는 기법도 있어요.",
  },
  "motion/enter-exit": { heading: "등장·퇴장 애니메이션 종류", intro: "페이드 인·페이드 업·슬라이드 업·스케일 인처럼 요소가 나타나고 사라질 때의 움직임과, 여러 요소를 차례로 등장시키는 스태거예요." },
  "motion/easing": { heading: "이징 종류", intro: "이즈 인·이즈 아웃·스프링·바운스처럼 움직이는 동안 빠르기가 어떻게 바뀌는지 정하는 곡선과, 관성 움직임처럼 속도를 이어받는 움직임이에요." },
  "motion/text-effect": { heading: "텍스트 애니메이션 효과 종류", intro: "마키·카운트 업·타이핑 효과·스크램블 텍스트처럼 글자나 숫자가 흐르거나 바뀌며 움직이는 효과예요." },
  "motion/transition": {
    heading: "화면 전환 애니메이션 종류",
    intro: "크로스페이드·공유 요소 전환·뷰 전환처럼 화면이나 내용이 바뀔 때 앞뒤를 잇는 움직임과, 모핑·모션 경로·카드 뒤집기처럼 모양·자리가 바뀌는 움직임이에요.",
  },
  "motion/scroll": { heading: "스크롤 효과 종류", intro: "패럴랙스·스크롤 연동 애니메이션·스크롤 스냅·부드러운 스크롤처럼 스크롤과 함께 일어나는 효과예요." },
  "motion/principles": { heading: "모션 원칙·타이밍 용어", intro: "지속 시간·키프레임·보간·모션 안무처럼 효과의 모양이 아니라 움직임의 시간과 짜임을 정하는 개념과, 움직임 줄이기·디즈니 애니메이션 12원칙(예비 동작·팔로우 스루 등) 같은 원칙이에요." },
  "motion/feedback-motion": { heading: "피드백 애니메이션 종류", intro: "펄스·스핀·흔들기처럼 진행 중이거나 문제가 있음을 알리는 움직임과, 작은 계기에 바로 돌아오는 반응인 마이크로인터랙션이에요." },
  "motion/technique": { heading: "모션 기법", intro: "레이아웃 애니메이션(FLIP)·로티처럼 효과의 모양이 아니라 움직임을 만드는 기법과 파일 형식이에요." },
  "ux-principles": {
    heading: "UX 원리 용어",
    tail: "인지 편향·UX 법칙·게슈탈트 원리",
    intro: "사람이 화면을 보고 고르고 기억하는 방식에서 나온 법칙과 편향이에요. 상호작용·접근성 원리와, 피해야 할 다크 패턴도 함께 있어요.",
  },
  "ux-principles/cognitive-bias": {
    heading: "인지 편향 종류",
    intro: "앵커링·손실 회피·디폴트 효과·사회적 증거처럼 판단과 선택이 한쪽으로 기우는 현상과, 상호성·권위 같은 설득 원리예요.",
  },
  "ux-principles/ux-law": { heading: "UX 법칙", intro: "힉의 법칙·피츠의 법칙·밀러의 법칙·제이콥의 법칙·포스텔의 법칙처럼 설계에 바로 옮겨 쓰는 경험칙이에요." },
  "ux-principles/memory-perception": {
    heading: "기억·지각 원리",
    intro: "피크엔드 법칙·폰 레스토프 효과·자이가르닉 효과처럼 사람이 경험을 어떻게 기억하고 지각하는지에 관한 원리예요.",
  },
  "ux-principles/gestalt": { heading: "게슈탈트 원리", intro: "근접성·유사성·공통 영역·연결성처럼 요소를 낱낱이 아니라 묶음과 전체로 보는 지각 원리예요." },
  "ux-principles/attention": {
    heading: "주의·인지 용어",
    intro: "인지 부하·작업 기억·변화 맹시·시각적 위계처럼 무엇에 주의를 쏟고 무엇을 놓치는지, 머리에 얼마나 짐을 지우는지에 관한 개념이에요.",
  },
  "ux-principles/interaction": {
    heading: "상호작용 원리",
    intro: "닐슨의 사용성 휴리스틱·어포던스·시그니파이어처럼 무엇을 할 수 있는지 알아보고 실수 없이 다루게 하는 원리예요.",
  },
  "ux-principles/accessibility": {
    heading: "접근성 원리",
    intro: "POUR·최소 터치 영역·명도 대비·초점 표시처럼 누구나 지각하고 조작하고 이해할 수 있게 하는 원리예요.",
  },
  "ux-principles/deceptive-pattern": {
    heading: "다크 패턴 종류",
    intro: "해지 방해·사전 선택·숨은 비용·거절 망신 주기처럼 사용자를 속이거나 몰아 회사에 이로운 선택을 하게 만드는 설계로, 피해야 할 것들이에요.",
  },
  style: {
    heading: "UI 스타일 용어",
    tail: "색·타이포그래피·간격",
    intro: "글래스모피즘 같은 시각 스타일과 색·타이포그래피·간격·그림자·아이콘·디자인 토큰처럼 화면의 생김새를 정하는 말이에요.",
  },
  "style/visual-style": {
    heading: "UI 디자인 스타일 종류",
    intro: "글래스모피즘·뉴모피즘·플랫 디자인·스큐어모피즘처럼 화면 전체의 생김새를 부르는 이름이에요.",
  },
  "style/color": { heading: "UI 색 용어", intro: "주색·시맨틱 색·강조색·중립색·색 팔레트처럼 화면에서 색이 맡는 역할과, 불투명도·배색·그라디언트처럼 색을 다루는 방법이에요." },
  "style/typography": { heading: "타이포그래피 용어", intro: "타입 스케일·행간·자간·커닝·글꼴 굵기처럼 글자를 고르고 배치하는 데 쓰는 말이에요." },
  "style/spacing": { heading: "간격·여백 용어", intro: "간격 스케일·기본 간격 단위·여백·밀도처럼 요소 사이의 간격과 화면 구성을 정하는 말이에요." },
  "style/depth-shape": {
    heading: "깊이·모양 용어 (그림자·모서리)",
    intro: "엘리베이션·그림자·모서리 반경·테두리·재질처럼 면의 깊이와 모양을 나타내는 방법과, 블렌드 모드·CSS 필터 같은 효과예요.",
  },
  "style/iconography": {
    heading: "아이콘·이미지 용어",
    intro: "아이콘, 외곽선·채움 아이콘, 아이콘 획 굵기, 일러스트레이션, 광학 정렬처럼 아이콘과 그림을 다루는 말이에요.",
  },
  "style/tokens-theme": {
    heading: "디자인 토큰·테마 용어",
    intro: "디자인 토큰·토큰 계층·테마·다크 모드처럼 색·간격 같은 값에 이름을 붙여 관리하고, 값 묶음을 바꿔 화면 전체의 생김새를 바꾸는 방법이에요.",
  },
};

// 영어 분류 페이지 문구(T-20). 위 한국어 문구를 그대로 옮긴 것 — 영어판은 번역된 항목만 모으므로 개수는 영어 항목 수.
const copyEn: typeof copy = {
  components: {
    heading: "UI Component Terms",
    tail: "Buttons, Inputs, Overlays, Charts",
    intro: "Names of the parts that make up a screen, such as buttons, input fields, menus and overlays. Chart types, chart parts, and interaction states such as hover and disabled are here too.",
  },
  "components/input": { heading: "Types of Input Components", intro: "UI components for entering or choosing a value, such as toggles, checkboxes, dropdowns and text fields, and the frames that group input fields, such as forms and fieldsets." },
  "components/action": { heading: "Types of Buttons", intro: "UI that runs an action when pressed or swiped, such as buttons, icon buttons, split buttons and kebab menus, and the toolbars and button groups that gather them." },
  "components/navigation": { heading: "Types of Navigation UI", intro: "UI for moving between screens or showing where you are, such as tabs, hamburger menus, bottom tab bars and breadcrumbs." },
  "components/feedback": { heading: "Types of Feedback UI", intro: "UI that tells the user about status, progress and results, such as toasts, snackbars, spinners, skeletons and progress bars." },
  "components/overlay": { heading: "Types of Overlays (Modal, Popup, Tooltip)", intro: "UI that appears on top of the screen, such as modals, dialogs, bottom sheets, popovers and tooltips, and the backdrop that covers what is behind them." },
  "components/content": { heading: "Types of Content Components", intro: "UI that holds and shows multiple pieces of content, such as carousels, accordions, data tables, cards and timelines." },
  "components/data-viz": { heading: "Chart Types", intro: "The shapes of charts that draw data, such as bar, line, pie, scatter plot and heatmap." },
  "components/chart-parts": {
    heading: "Chart Parts",
    intro: "The parts inside a chart, such as axes, gridlines, legends, data labels, tooltips and reference lines, and the aids for reading and exploring a chart, such as text alternatives, zoom and drill-down.",
  },
  "components/states": {
    heading: "Types of UI States (Hover, Disabled, etc.)",
    intro: "Interaction states such as hover, pressed, disabled, read-only, selected and loading that apply to many components rather than one particular widget.",
  },
  "layout-patterns": {
    heading: "Layout & Pattern Terms",
    tail: "Page Sections, Arrangements, Screen Types",
    intro: "Names of page sections such as headers and heroes, arrangements such as card grids, flows such as pagination, and screen types such as empty states and onboarding. Rules and units of the screen frame, such as safe areas and containers, are here too.",
  },
  "layout-patterns/section": { heading: "Types of Page Sections", intro: "Names of the sections that make up a page, such as the header, hero, footer, pricing table and FAQ section." },
  "layout-patterns/arrangement": { heading: "Types of Layout Arrangements", intro: "Ways of laying out elements on the screen, such as card grids, bento grids, the Z-pattern and split screens." },
  "layout-patterns/flow": { heading: "Types of UX Flow Patterns", intro: "Flows for paging through lists or finishing a task over several steps, such as pagination, infinite scroll, wizards and checkout flows, and interaction patterns such as undo and pull to refresh." },
  "layout-patterns/screen-type": { heading: "Types of Screens", intro: "The role a whole screen plays, such as an empty state, onboarding, splash screen or dashboard." },
  "layout-patterns/layout-foundation": {
    heading: "Layout Foundation Terms",
    intro: "Not visible sections but the rules and units of the screen frame, such as safe areas, containers, aspect ratio, RTL and virtual lists.",
  },
  motion: {
    heading: "Motion Terms",
    tail: "Enter/Exit, Easing, Transitions",
    intro: "Names for the motion of elements appearing, disappearing or changing, and for the speed curves (easing) of that motion. Text effects, scroll effects, principles such as duration and keyframes, and techniques for making motion are here too.",
  },
  "motion/enter-exit": { heading: "Types of Enter/Exit Animations", intro: "Motion for elements appearing and disappearing, such as fade in, fade up, slide up and scale in, and stagger, which brings several elements in one after another." },
  "motion/easing": { heading: "Types of Easing", intro: "Curves that set how speed changes during a motion, such as ease in, ease out, spring and bounce, and motion that carries over velocity, such as inertia." },
  "motion/text-effect": { heading: "Types of Text Animation Effects", intro: "Effects where letters or numbers move by flowing or changing, such as marquee, count up, typing effect and scramble text." },
  "motion/transition": {
    heading: "Types of Screen Transition Animations",
    intro: "Motion that connects before and after when a screen or content changes, such as crossfade, shared element transition and view transition, and motion where shape or position changes, such as morphing, motion paths and card flips.",
  },
  "motion/scroll": { heading: "Types of Scroll Effects", intro: "Effects that happen along with scrolling, such as parallax, scroll-driven animation, scroll snap and smooth scrolling." },
  "motion/principles": { heading: "Motion Principle & Timing Terms", intro: "Concepts that set the time and structure of motion rather than the shape of an effect, such as duration, keyframes, interpolation and motion choreography, and principles such as reduced motion and Disney's 12 principles of animation (anticipation, follow through, etc.)." },
  "motion/feedback-motion": { heading: "Types of Feedback Animations", intro: "Motion that signals something is in progress or wrong, such as pulse, spin and shake, and microinteractions, the immediate responses to small triggers." },
  "motion/technique": { heading: "Motion Techniques", intro: "Techniques and file formats for making motion rather than the shape of an effect, such as layout animation (FLIP) and Lottie." },
  "ux-principles": {
    heading: "UX Principle Terms",
    tail: "Cognitive Biases, UX Laws, Gestalt Principles",
    intro: "Laws and biases that come from how people look at, choose from and remember a screen. Interaction and accessibility principles, and deceptive patterns to avoid, are here too.",
  },
  "ux-principles/cognitive-bias": {
    heading: "Types of Cognitive Biases",
    intro: "Effects that tilt judgment and choice one way, such as anchoring, loss aversion, the default effect and social proof, and persuasion principles such as reciprocity and authority.",
  },
  "ux-principles/ux-law": { heading: "UX Laws", intro: "Rules of thumb you can apply directly to design, such as Hick's law, Fitts's law, Miller's law, Jakob's law and Postel's law." },
  "ux-principles/memory-perception": {
    heading: "Memory & Perception Principles",
    intro: "Principles about how people remember and perceive experiences, such as the peak-end rule, the von Restorff effect and the Zeigarnik effect.",
  },
  "ux-principles/gestalt": { heading: "Gestalt Principles", intro: "Principles of perception by which we see elements as groups and wholes rather than one by one, such as proximity, similarity, common region and uniform connectedness." },
  "ux-principles/attention": {
    heading: "Attention & Cognition Terms",
    intro: "Concepts about what we pay attention to and what we miss, and how much load we put on the mind, such as cognitive load, working memory, change blindness and visual hierarchy.",
  },
  "ux-principles/interaction": {
    heading: "Interaction Principles",
    intro: "Principles that let people recognize what they can do and handle it without errors, such as Nielsen's usability heuristics, affordances and signifiers.",
  },
  "ux-principles/accessibility": {
    heading: "Accessibility Principles",
    intro: "Principles that let anyone perceive, operate and understand, such as POUR, minimum touch target size, contrast and focus indicators.",
  },
  "ux-principles/deceptive-pattern": {
    heading: "Types of Deceptive Patterns",
    intro: "Designs that deceive or push users into choices that benefit the company, such as obstructed cancellation, preselection, hidden costs and confirmshaming — things to avoid.",
  },
  style: {
    heading: "UI Style Terms",
    tail: "Color, Typography, Spacing",
    intro: "Visual styles such as glassmorphism, and the words that set how a screen looks, such as color, typography, spacing, shadows, icons and design tokens.",
  },
  "style/visual-style": {
    heading: "Types of UI Design Styles",
    intro: "Names for the overall look of a screen, such as glassmorphism, neumorphism, flat design and skeuomorphism.",
  },
  "style/color": { heading: "UI Color Terms", intro: "The roles color plays on a screen, such as primary color, semantic color, accent color, neutral color and color palette, and ways of handling color, such as opacity, color harmony and gradients." },
  "style/typography": { heading: "Typography Terms", intro: "Words for choosing and setting type, such as type scale, line height, letter spacing, kerning and font weight." },
  "style/spacing": { heading: "Spacing & Whitespace Terms", intro: "Words that set the space between elements and the composition of a screen, such as spacing scale, base spacing unit, whitespace and density." },
  "style/depth-shape": {
    heading: "Depth & Shape Terms (Shadows, Corners)",
    intro: "Ways of showing the depth and shape of a surface, such as elevation, shadow, corner radius, border and material, and effects such as blend modes and CSS filters.",
  },
  "style/iconography": {
    heading: "Icon & Imagery Terms",
    intro: "Words for handling icons and pictures, such as icons, outlined and filled icons, icon stroke weight, illustration and optical alignment.",
  },
  "style/tokens-theme": {
    heading: "Design Token & Theme Terms",
    intro: "Ways of naming and managing values such as color and spacing, and of changing the look of the whole screen by swapping sets of values, such as design tokens, token tiers, themes and dark mode.",
  },
};

export type CategoryPage = {
  path: string;
  cat: Category;
  sub: Category["subcategories"][number] | null;
  /** h1 (개수 포함) */
  h1: string;
  /** 페이지 title (사이트 이름은 레이아웃 템플릿이 붙인다) */
  title: string;
  /** 소개: 쓴 문장 + 개수 문장(데이터에서) */
  intro: string;
  items: Term[];
};

/** 항목이 있는 분류마다 한 페이지. 문구가 빠졌거나 남으면 빌드가 멈춘다(영어는 번역된 분류만 페이지가 되므로 남는 문구는 허용). */
export function buildCategoryPages(cats: Category[], all: Term[], locale: Locale = "ko"): CategoryPage[] {
  const en = locale === "en";
  const pages: CategoryPage[] = [];
  for (const cat of cats) {
    const catItems = all.filter((t) => t.category === cat.slug);
    if (!catItems.length) continue;
    for (const sub of [null, ...cat.subcategories]) {
      const items = sub ? catItems.filter((t) => t.subcategory === sub.slug) : catItems;
      if (!items.length) continue;
      const key = sub ? `${cat.slug}/${sub.slug}` : cat.slug;
      const c = (en ? copyEn : copy)[key];
      if (!c) throw new Error(`분류 페이지 문구 없음: ${key}`);
      const n = items.length;
      pages.push(
        en
          ? {
              path: localePath("en", categoryPath(cat.slug, sub?.slug)),
              cat,
              sub,
              h1: sub ? `${c.heading} (${n})` : `${c.heading} (${n}) — ${c.tail}`,
              title: sub ? `${c.heading} (${n}): Meanings and Examples` : `${c.heading} (${n}) — ${c.tail}`,
              intro: `${c.intro} This page gathers the ${n} term${n === 1 ? "" : "s"} of this category translated into English so far, each with a one-line summary.`,
              items,
            }
          : {
              path: categoryPath(cat.slug, sub?.slug),
              cat,
              sub,
              // 숫자는 분류 전체에 붙인다: "UX 원리 용어 79개 — 인지 편향·…"
              h1: sub ? `${c.heading} ${n}가지` : `${c.heading} ${n}개 — ${c.tail}`,
              title: sub ? `${c.heading} ${n}가지 뜻과 예시` : `${c.heading} ${n}개 — ${c.tail}`,
              intro: `${c.intro} 이 분류의 ${n}개 용어를 한글·영문 이름과 한 줄 요약으로 모았어요.`,
              items,
            },
      );
    }
  }
  const used = new Set(pages.map((p) => p.path.slice(1)));
  if (!en) for (const k of Object.keys(copy)) if (!used.has(k)) throw new Error(`분류 페이지 문구가 남음(없는 분류): ${k}`);
  // 영어 문구는 한국어 문구와 같은 열쇠여야 한다(오타 방지)
  for (const k of Object.keys(copyEn)) if (!(k in copy)) throw new Error(`영어 분류 페이지 문구가 한국어에 없음: ${k}`);
  return pages;
}

export const categoryPages = buildCategoryPages(categories, terms);
/** 영어 분류 페이지(T-20): 번역된 항목이 있는 분류만. 주소는 /en/<c>[/<s>] */
export const categoryPagesEn = buildCategoryPages(categories, termsEn, "en");

export const categoryPagesFor = (locale: Locale) => (locale === "en" ? categoryPagesEn : categoryPages);

export const getCategoryPage = (c: string, s: string | null = null, locale: Locale = "ko") =>
  categoryPagesFor(locale).find((p) => p.cat.slug === c && (p.sub?.slug ?? null) === s);
