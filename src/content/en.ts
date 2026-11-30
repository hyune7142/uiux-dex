import { getTerm, librariesOf, terms } from ".";
import type { Locale } from "@/lib/i18n";
import { termEnSchema, type Term } from "./schema";
import coachmark from "./terms-en/coachmark";
import modal from "./terms-en/modal";
import tooltip from "./terms-en/tooltip";
import toast from "./terms-en/toast";
import snackbar from "./terms-en/snackbar";
import spinner from "./terms-en/spinner";
import skeleton from "./terms-en/skeleton";
import dropdown from "./terms-en/dropdown";
import toggle from "./terms-en/toggle";
import checkbox from "./terms-en/checkbox";
import radioButton from "./terms-en/radio-button";
import tabs from "./terms-en/tabs";
import carousel from "./terms-en/carousel";
import accordion from "./terms-en/accordion";
import floatingActionButton from "./terms-en/floating-action-button";
import navigationBar from "./terms-en/navigation-bar";
import hamburgerMenu from "./terms-en/hamburger-menu";
import pagination from "./terms-en/pagination";
import hero from "./terms-en/hero";
import bentoGrid from "./terms-en/bento-grid";
import typingEffect from "./terms-en/typing-effect";
import fadeIn from "./terms-en/fade-in";
import easeIn from "./terms-en/ease-in";
import parallax from "./terms-en/parallax";
import fittsLaw from "./terms-en/fitts-law";
import hicksLaw from "./terms-en/hicks-law";
import jakobsLaw from "./terms-en/jakobs-law";
import gestaltPrinciples from "./terms-en/gestalt-principles";
import glassmorphism from "./terms-en/glassmorphism";
import colorHarmony from "./terms-en/color-harmony";
import bottomTabBar from "./terms-en/bottom-tab-bar";
import popover from "./terms-en/popover";
import disclosure from "./terms-en/disclosure";
import menuButton from "./terms-en/menu-button";
import segmentedControl from "./terms-en/segmented-control";
import alert from "./terms-en/alert";
import confirm from "./terms-en/confirm";
import dialog from "./terms-en/dialog";
import backdrop from "./terms-en/backdrop";
import bottomSheet from "./terms-en/bottom-sheet";
import drawer from "./terms-en/drawer";
import dohertyThreshold from "./terms-en/doherty-threshold";
import figureGround from "./terms-en/figure-ground";
import changeBlindness from "./terms-en/change-blindness";
import closure from "./terms-en/closure";
import confirmshaming from "./terms-en/confirmshaming";
import header from "./terms-en/header";
import pageHeader from "./terms-en/page-header";
import cardGrid from "./terms-en/card-grid";
import masonryLayout from "./terms-en/masonry-layout";
import ctaSection from "./terms-en/cta-section";
import scaleIn from "./terms-en/scale-in";
import countUp from "./terms-en/count-up";
import expandCollapseAnimation from "./terms-en/expand-collapse-animation";
import duration from "./terms-en/duration";
import material from "./terms-en/material";
import rule603010Rule from "./terms-en/60-30-10-rule";
import primaryColor from "./terms-en/primary-color";
import accentColor from "./terms-en/accent-color";
import brandColor from "./terms-en/brand-color";
import popup from "./terms-en/popup";
import banner from "./terms-en/banner";
import lightbox from "./terms-en/lightbox";
import sideSheet from "./terms-en/side-sheet";
import breadcrumb from "./terms-en/breadcrumb";
import backLink from "./terms-en/back-link";
import callout from "./terms-en/callout";
import inlineError from "./terms-en/inline-error";
import imageGallery from "./terms-en/image-gallery";
import iconButton from "./terms-en/icon-button";
import toolbar from "./terms-en/toolbar";
import continuity from "./terms-en/continuity";
import commonRegion from "./terms-en/common-region";
import proximity from "./terms-en/proximity";
import nagging from "./terms-en/nagging";
import darkPattern from "./terms-en/dark-pattern";
import emptyState from "./terms-en/empty-state";
import errorPage from "./terms-en/error-page";
import faqSection from "./terms-en/faq-section";
import gridSystem from "./terms-en/grid-system";
import fullBleed from "./terms-en/full-bleed";
import fadeOut from "./terms-en/fade-out";
import crossfade from "./terms-en/crossfade";
import fadeThrough from "./terms-en/fade-through";
import marquee from "./terms-en/marquee";
import colorRole from "./terms-en/color-role";
import colorPalette from "./terms-en/color-palette";
import hsl from "./terms-en/hsl";
import gradient from "./terms-en/gradient";
import semanticColor from "./terms-en/semantic-color";
import toggleButtonGroup from "./terms-en/toggle-button-group";
import buttonGroup from "./terms-en/button-group";
import splitButton from "./terms-en/split-button";
import button from "./terms-en/button";
import link from "./terms-en/link";
import loadingState from "./terms-en/loading-state";
import chip from "./terms-en/chip";
import contextMenu from "./terms-en/context-menu";
import kebabMenu from "./terms-en/kebab-menu";
import swipeActions from "./terms-en/swipe-actions";
import progressBar from "./terms-en/progress-bar";
import disguisedAds from "./terms-en/disguised-ads";
import bannerBlindness from "./terms-en/banner-blindness";
import fakeUrgency from "./terms-en/fake-urgency";
import fakeScarcity from "./terms-en/fake-scarcity";
import scarcityEffect from "./terms-en/scarcity-effect";
import fakeSocialProof from "./terms-en/fake-social-proof";
import container from "./terms-en/container";
import horizontalScroll from "./terms-en/horizontal-scroll";
import magazineLayout from "./terms-en/magazine-layout";
import testimonials from "./terms-en/testimonials";
import logoWall from "./terms-en/logo-wall";
import reducedMotion from "./terms-en/reduced-motion";
import linear from "./terms-en/linear";
import microinteraction from "./terms-en/microinteraction";
import baseUnit from "./terms-en/base-unit";
import baselineGrid from "./terms-en/baseline-grid";
import blendMode from "./terms-en/blend-mode";
import cssFilter from "./terms-en/css-filter";
import designTokens from "./terms-en/design-tokens";
import circularProgress from "./terms-en/circular-progress";
import cookieBanner from "./terms-en/cookie-banner";
import copyButton from "./terms-en/copy-button";
import disabledState from "./terms-en/disabled-state";
import errorSummary from "./terms-en/error-summary";
import fileUpload from "./terms-en/file-upload";
import attachment from "./terms-en/attachment";
import hoverCard from "./terms-en/hover-card";
import toggletip from "./terms-en/toggletip";
import card from "./terms-en/card";
import socialProof from "./terms-en/social-proof";
import authorityPrinciple from "./terms-en/authority-principle";
import hardToCancel from "./terms-en/hard-to-cancel";
import hiddenSubscription from "./terms-en/hidden-subscription";
import lossAversion from "./terms-en/loss-aversion";
import pragnanz from "./terms-en/pragnanz";
import onboarding from "./terms-en/onboarding";
import permissionPriming from "./terms-en/permission-priming";
import progressiveDisclosure from "./terms-en/progressive-disclosure";
import loadMore from "./terms-en/load-more";
import infiniteScroll from "./terms-en/infinite-scroll";
import morph from "./terms-en/morph";
import scrambleText from "./terms-en/scramble-text";
import scrollDrivenAnimation from "./terms-en/scroll-driven-animation";
import fadeUp from "./terms-en/fade-up";
import tokenTiers from "./terms-en/token-tiers";
import elevation from "./terms-en/elevation";
import shadow from "./terms-en/shadow";
import neumorphism from "./terms-en/neumorphism";
import border from "./terms-en/border";
import badge from "./terms-en/badge";
import pageIndicator from "./terms-en/page-indicator";
import stepIndicator from "./terms-en/step-indicator";
import notificationCenter from "./terms-en/notification-center";
import divider from "./terms-en/divider";
import slider from "./terms-en/slider";
import stepper from "./terms-en/stepper";
import starRating from "./terms-en/star-rating";
import meter from "./terms-en/meter";
import textField from "./terms-en/text-field";
import label from "./terms-en/label";
import wizard from "./terms-en/wizard";
import taskListScreen from "./terms-en/task-list-screen";
import singleColumnForm from "./terms-en/single-column-form";
import virtualList from "./terms-en/virtual-list";
import feed from "./terms-en/feed";
import slideUp from "./terms-en/slide-up";
import stagger from "./terms-en/stagger";
import easeOut from "./terms-en/ease-out";
import sharedElementTransition from "./terms-en/shared-element-transition";
import uniformConnectedness from "./terms-en/uniform-connectedness";
import symmetry from "./terms-en/symmetry";
import vonRestorffEffect from "./terms-en/von-restorff-effect";
import similarity from "./terms-en/similarity";
import commonFate from "./terms-en/common-fate";
import selectiveAttention from "./terms-en/selective-attention";
import skeuomorphism from "./terms-en/skeuomorphism";
import flatDesign from "./terms-en/flat-design";
import minimalism from "./terms-en/minimalism";
import brutalism from "./terms-en/brutalism";
import placeholder from "./terms-en/placeholder";
import combobox from "./terms-en/combobox";
import listbox from "./terms-en/listbox";
import multiSelect from "./terms-en/multi-select";
import list from "./terms-en/list";
import timeline from "./terms-en/timeline";
import meatballMenu from "./terms-en/meatball-menu";
import backToTop from "./terms-en/back-to-top";
import skipLink from "./terms-en/skip-link";
import sideNavigation from "./terms-en/side-navigation";
import tableOfContents from "./terms-en/table-of-contents";
import stickyHeader from "./terms-en/sticky-header";
import safeArea from "./terms-en/safe-area";
import splitScreen from "./terms-en/split-screen";
import zigzagLayout from "./terms-en/zigzag-layout";
import zPattern from "./terms-en/z-pattern";
import easeInOut from "./terms-en/ease-in-out";
import viewTransition from "./terms-en/view-transition";
import slideIn from "./terms-en/slide-in";
import pulse from "./terms-en/pulse";
import visualInterference from "./terms-en/visual-interference";
import visualHierarchy from "./terms-en/visual-hierarchy";
import preattentiveAttributes from "./terms-en/preattentive-attributes";
import aestheticUsabilityEffect from "./terms-en/aesthetic-usability-effect";
import usabilityHeuristics from "./terms-en/usability-heuristics";
import slipsAndMistakes from "./terms-en/slips-and-mistakes";
import whitespace from "./terms-en/whitespace";
import spacingScale from "./terms-en/spacing-scale";
import typeScale from "./terms-en/type-scale";
import cornerRadius from "./terms-en/corner-radius";
import treeView from "./terms-en/tree-view";
import dataTable from "./terms-en/data-table";
import sortableList from "./terms-en/sortable-list";
import descriptionList from "./terms-en/description-list";
import kanbanBoard from "./terms-en/kanban-board";
import splitter from "./terms-en/splitter";
import statCard from "./terms-en/stat-card";
import chart from "./terms-en/chart";
import searchField from "./terms-en/search-field";
import commandPalette from "./terms-en/command-palette";
import avatar from "./terms-en/avatar";
import undo from "./terms-en/undo";
import fPattern from "./terms-en/f-pattern";
import splashScreen from "./terms-en/splash-screen";
import footer from "./terms-en/footer";
import landmarks from "./terms-en/landmarks";
import scrollTriggeredAnimation from "./terms-en/scroll-triggered-animation";
import scrollSnap from "./terms-en/scroll-snap";
import smoothScrolling from "./terms-en/smooth-scrolling";
import layoutAnimation from "./terms-en/layout-animation";
import peakEndRule from "./terms-en/peak-end-rule";
import recognitionOverRecall from "./terms-en/recognition-over-recall";
import cognitiveLoad from "./terms-en/cognitive-load";
import mentalModel from "./terms-en/mental-model";
import millersLaw from "./terms-en/millers-law";
import pillShape from "./terms-en/pill-shape";
import neutralColor from "./terms-en/neutral-color";
import surfaceColor from "./terms-en/surface-color";
import inverseColor from "./terms-en/inverse-color";
import interactionStateColor from "./terms-en/interaction-state-color";
import speedDial from "./terms-en/speed-dial";
import tagInput from "./terms-en/tag-input";
import tag from "./terms-en/tag";
import statusDot from "./terms-en/status-dot";
import readOnlyState from "./terms-en/read-only-state";
import colorPicker from "./terms-en/color-picker";
import picker from "./terms-en/picker";
import richTextEditor from "./terms-en/rich-text-editor";
import textarea from "./terms-en/textarea";
import megaMenu from "./terms-en/mega-menu";
import menubar from "./terms-en/menubar";
import sidebarLayout from "./terms-en/sidebar-layout";
import holyGrailLayout from "./terms-en/holy-grail-layout";
import stickyFooter from "./terms-en/sticky-footer";
import listDetail from "./terms-en/list-detail";
import dashboardLayout from "./terms-en/dashboard-layout";
import shake from "./terms-en/shake";
import bounce from "./terms-en/bounce";
import spring from "./terms-en/spring";
import cardFlip from "./terms-en/card-flip";
import workingMemory from "./terms-en/working-memory";
import choiceOverload from "./terms-en/choice-overload";
import zeigarnikEffect from "./terms-en/zeigarnik-effect";
import goalGradientEffect from "./terms-en/goal-gradient-effect";
import inattentionalBlindness from "./terms-en/inattentional-blindness";
import opacity from "./terms-en/opacity";
import highContrastMode from "./terms-en/high-contrast-mode";
import theme from "./terms-en/theme";
import darkMode from "./terms-en/dark-mode";
import density from "./terms-en/density";
import codeBlock from "./terms-en/code-block";
import transferList from "./terms-en/transfer-list";
import mentions from "./terms-en/mentions";
import characterCount from "./terms-en/character-count";
import inputGroup from "./terms-en/input-group";
import fieldset from "./terms-en/fieldset";
import form from "./terms-en/form";
import inlineEdit from "./terms-en/inline-edit";
import languageSwitcher from "./terms-en/language-switcher";
import treeGrid from "./terms-en/tree-grid";
import settingsScreen from "./terms-en/settings-screen";
import listScreen from "./terms-en/list-screen";
import searchResults from "./terms-en/search-results";
import filterPanel from "./terms-en/filter-panel";
import detailScreen from "./terms-en/detail-screen";
import followThrough from "./terms-en/follow-through";
import cubicBezier from "./terms-en/cubic-bezier";
import stepEasing from "./terms-en/step-easing";
import serialPositionEffect from "./terms-en/serial-position-effect";
import occamsRazor from "./terms-en/occams-razor";
import teslersLaw from "./terms-en/teslers-law";
import defaultEffect from "./terms-en/default-effect";
import preselection from "./terms-en/preselection";
import sludge from "./terms-en/sludge";
import textStyle from "./terms-en/text-style";
import lineHeight from "./terms-en/line-height";
import lineLength from "./terms-en/line-length";
import letterSpacing from "./terms-en/letter-spacing";
import kerning from "./terms-en/kerning";
import fontWeight from "./terms-en/font-weight";

// 영어판 항목(T-20, docs/adr/0003-i18n.md). 파일이 있는 항목만 영어 상세·목록·사이트맵에 나온다.
// 번역 묶음 목록·상태는 docs/research/i18n-batches.md.
const raw: unknown[] = [
  coachmark,
  modal,
  tooltip,
  toast,
  snackbar,
  spinner,
  skeleton,
  dropdown,
  toggle,
  checkbox,
  radioButton,
  tabs,
  carousel,
  accordion,
  floatingActionButton,
  navigationBar,
  hamburgerMenu,
  pagination,
  hero,
  bentoGrid,
  typingEffect,
  fadeIn,
  easeIn,
  parallax,
  fittsLaw,
  hicksLaw,
  jakobsLaw,
  gestaltPrinciples,
  glassmorphism,
  colorHarmony,
  bottomTabBar,
  popover,
  disclosure,
  menuButton,
  segmentedControl,
  alert,
  confirm,
  dialog,
  backdrop,
  bottomSheet,
  drawer,
  dohertyThreshold,
  figureGround,
  changeBlindness,
  closure,
  confirmshaming,
  header,
  pageHeader,
  cardGrid,
  masonryLayout,
  ctaSection,
  scaleIn,
  countUp,
  expandCollapseAnimation,
  duration,
  material,
  rule603010Rule,
  primaryColor,
  accentColor,
  brandColor,
  popup,
  banner,
  lightbox,
  sideSheet,
  breadcrumb,
  backLink,
  callout,
  inlineError,
  imageGallery,
  iconButton,
  toolbar,
  continuity,
  commonRegion,
  proximity,
  nagging,
  darkPattern,
  emptyState,
  errorPage,
  faqSection,
  gridSystem,
  fullBleed,
  fadeOut,
  crossfade,
  fadeThrough,
  marquee,
  colorRole,
  colorPalette,
  hsl,
  gradient,
  semanticColor,
  toggleButtonGroup,
  buttonGroup,
  splitButton,
  button,
  link,
  loadingState,
  chip,
  contextMenu,
  kebabMenu,
  swipeActions,
  progressBar,
  disguisedAds,
  bannerBlindness,
  fakeUrgency,
  fakeScarcity,
  scarcityEffect,
  fakeSocialProof,
  container,
  horizontalScroll,
  magazineLayout,
  testimonials,
  logoWall,
  reducedMotion,
  linear,
  microinteraction,
  baseUnit,
  baselineGrid,
  blendMode,
  cssFilter,
  designTokens,
  circularProgress,
  cookieBanner,
  copyButton,
  disabledState,
  errorSummary,
  fileUpload,
  attachment,
  hoverCard,
  toggletip,
  card,
  socialProof,
  authorityPrinciple,
  hardToCancel,
  hiddenSubscription,
  lossAversion,
  pragnanz,
  onboarding,
  permissionPriming,
  progressiveDisclosure,
  loadMore,
  infiniteScroll,
  morph,
  scrambleText,
  scrollDrivenAnimation,
  fadeUp,
  tokenTiers,
  elevation,
  shadow,
  neumorphism,
  border,
  badge,
  pageIndicator,
  stepIndicator,
  notificationCenter,
  divider,
  slider,
  stepper,
  starRating,
  meter,
  textField,
  label,
  wizard,
  taskListScreen,
  singleColumnForm,
  virtualList,
  feed,
  slideUp,
  stagger,
  easeOut,
  sharedElementTransition,
  uniformConnectedness,
  symmetry,
  vonRestorffEffect,
  similarity,
  commonFate,
  selectiveAttention,
  skeuomorphism,
  flatDesign,
  minimalism,
  brutalism,
  placeholder,
  combobox,
  listbox,
  multiSelect,
  list,
  timeline,
  meatballMenu,
  backToTop,
  skipLink,
  sideNavigation,
  tableOfContents,
  stickyHeader,
  safeArea,
  splitScreen,
  zigzagLayout,
  zPattern,
  easeInOut,
  viewTransition,
  slideIn,
  pulse,
  visualInterference,
  visualHierarchy,
  preattentiveAttributes,
  aestheticUsabilityEffect,
  usabilityHeuristics,
  slipsAndMistakes,
  whitespace,
  spacingScale,
  typeScale,
  cornerRadius,
  treeView,
  dataTable,
  sortableList,
  descriptionList,
  kanbanBoard,
  splitter,
  statCard,
  chart,
  searchField,
  commandPalette,
  avatar,
  undo,
  fPattern,
  splashScreen,
  footer,
  landmarks,
  scrollTriggeredAnimation,
  scrollSnap,
  smoothScrolling,
  layoutAnimation,
  peakEndRule,
  recognitionOverRecall,
  cognitiveLoad,
  mentalModel,
  millersLaw,
  pillShape,
  neutralColor,
  surfaceColor,
  inverseColor,
  interactionStateColor,
  speedDial,
  tagInput,
  tag,
  statusDot,
  readOnlyState,
  colorPicker,
  picker,
  richTextEditor,
  textarea,
  megaMenu,
  menubar,
  sidebarLayout,
  holyGrailLayout,
  stickyFooter,
  listDetail,
  dashboardLayout,
  shake,
  bounce,
  spring,
  cardFlip,
  workingMemory,
  choiceOverload,
  zeigarnikEffect,
  goalGradientEffect,
  inattentionalBlindness,
  opacity,
  highContrastMode,
  theme,
  darkMode,
  density,
  codeBlock,
  transferList,
  mentions,
  characterCount,
  inputGroup,
  fieldset,
  form,
  inlineEdit,
  languageSwitcher,
  treeGrid,
  settingsScreen,
  listScreen,
  searchResults,
  filterPanel,
  detailScreen,
  followThrough,
  cubicBezier,
  stepEasing,
  serialPositionEffect,
  occamsRazor,
  teslersLaw,
  defaultEffect,
  preselection,
  sludge,
  textStyle,
  lineHeight,
  lineLength,
  letterSpacing,
  kerning,
  fontWeight,
];

const same = (a: unknown[], b: unknown[], what: string, slug: string) => {
  if (a.length !== b.length) throw new Error(`${slug}(영어): ${what} 개수가 한국어와 다름 (${b.length} → ${a.length})`);
};

/**
 * 영어 글을 한국어 항목에 덮어 한 항목(Term 모양)으로 만든다. 글 필드만 영어, 구조 필드는 한국어 파일 값.
 * 빠뜨림·더함을 막으려고 배열 개수·연결 slug·순서가 한국어와 같아야 한다. 하나라도 틀리면 빌드가 멈춘다.
 */
export function mergeEn(items: unknown[], all: Term[]): Term[] {
  const bySlug = new Map(all.map((t) => [t.slug, t]));
  const seen = new Set<string>();
  return items.map((x) => {
    const en = termEnSchema.parse(x);
    const ko = bySlug.get(en.slug);
    if (!ko) throw new Error(`영어판: 없는 항목 ${en.slug}`);
    if (seen.has(en.slug)) throw new Error(`영어판: 중복 ${en.slug}`);
    seen.add(en.slug);
    const s = en.slug;
    same(en.usage, ko.usage, "usage", s);
    same(en.confusables, ko.confusables, "confusables", s);
    same(en.wrong, ko.prompts.wrong, "prompts.wrong", s);
    for (const k of ["markup", "aria", "keyboard"] as const) same(en.anatomy[k], ko.anatomy[k], `anatomy.${k}`, s);
    if (!!en.kinds !== !!ko.kinds) throw new Error(`${s}(영어): kinds 유무가 한국어와 다름`);
    if (en.kinds && ko.kinds) same(en.kinds.children, ko.kinds.children, "kinds", s);
    if (!!en.table !== !!ko.table) throw new Error(`${s}(영어): table 유무가 한국어와 다름`);
    if (en.table && ko.table) {
      same(en.table.head, ko.table.head, "table.head", s);
      same(en.table.rows, ko.table.rows, "table.rows", s);
      en.table.rows.forEach((r, i) => same(r, ko.table!.rows[i], `table.rows[${i}]`, s));
    }
    en.confusables.forEach((c, i) => {
      const k = ko.confusables[i];
      if (c.slug !== k.slug || !!c.term !== !!k.term) throw new Error(`${s}(영어): confusables[${i}] 연결이 한국어와 다름`);
    });
    en.wrong.forEach((w, i) => {
      if (w.slug !== ko.prompts.wrong[i].slug) throw new Error(`${s}(영어): wrong[${i}] slug가 한국어와 다름`);
    });
    // 메모가 있는 라이브러리 줄은 영어 메모도 있어야 하고, 없는 줄의 메모는 거부한다(오타 방지)
    const noted = librariesOf(s).filter((r) => r.note).map((r) => `${r.lib}:${r.name}`);
    const given = Object.keys(en.libraryNotes ?? {});
    for (const k of noted) if (!given.includes(k)) throw new Error(`${s}(영어): 라이브러리 메모 번역 없음 ${k}`);
    for (const k of given) if (!noted.includes(k)) throw new Error(`${s}(영어): 없는 라이브러리 메모 ${k}`);
    // 출처 제목: 한글이 든 제목은 영어 제목이 있어야 하고, 없는 url의 제목은 거부한다
    const titles = en.sourceTitles ?? {};
    for (const u of Object.keys(titles)) if (!ko.sources.some((x) => x.url === u)) throw new Error(`${s}(영어): 없는 출처 ${u}`);
    const sources = ko.sources.map((x) => {
      if (!/[가-힣]/.test(x.title)) return x;
      if (!titles[x.url]) throw new Error(`${s}(영어): 출처 제목 번역 없음 ${x.url}`);
      return { ...x, title: titles[x.url] };
    });

    return {
      ...ko,
      tagline: en.tagline,
      summary: en.summary,
      kinds: en.kinds,
      table: en.table,
      usage: en.usage,
      confusables: en.confusables,
      prompts: { ...ko.prompts, wrong: en.wrong },
      anatomy: en.anatomy,
      sources,
    };
  });
}

/** 영어판이 있는 항목(한국어 목록 순서). */
const merged = new Map(mergeEn(raw, terms).map((t) => [t.slug, t]));
export const termsEn: Term[] = terms.filter((t) => merged.has(t.slug)).map((t) => merged.get(t.slug)!);

export const getTermEn = (slug: string) => merged.get(slug);
export const hasEn = (slug: string) => merged.has(slug);

// 영어 라이브러리 메모: 항목 slug → { "<lib>:<name>": 메모 } (형식·짝은 mergeEn이 위에서 검사했다)
const notes = new Map(raw.map((x) => termEnSchema.parse(x)).map((e) => [e.slug, e.libraryNotes ?? {}]));
/** 영어 라이브러리 메모(없으면 undefined) */
export const libraryNoteEn = (slug: string, key: string) => notes.get(slug)?.[key];

/** 그 언어로 보이는 항목 전체(한국어는 442개 전부, 영어는 번역된 것만). */
export const termsFor = (locale: Locale) => (locale === "en" ? termsEn : terms);
export const termFor = (locale: Locale, slug: string) => (locale === "en" ? getTermEn(slug) : getTerm(slug));
