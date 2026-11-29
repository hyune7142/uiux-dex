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
