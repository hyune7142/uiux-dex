import { categories } from "./categories";
import { libraryRefs } from "./libraries";
import { categorySchema, libraryRefSchema, termSchema, type LibraryRef, type Term } from "./schema";
import accordion from "./terms/accordion";
import alert from "./terms/alert";
import anchoring from "./terms/anchoring";
import badge from "./terms/badge";
import banner from "./terms/banner";
import bentoGrid from "./terms/bento-grid";
import bottomSheet from "./terms/bottom-sheet";
import bottomTabBar from "./terms/bottom-tab-bar";
import breadcrumb from "./terms/breadcrumb";
import cardGrid from "./terms/card-grid";
import carousel from "./terms/carousel";
import checkbox from "./terms/checkbox";
import chip from "./terms/chip";
import coachmark from "./terms/coachmark";
import combobox from "./terms/combobox";
import confirm from "./terms/confirm";
import countUp from "./terms/count-up";
import dateInput from "./terms/date-input";
import dialog from "./terms/dialog";
import drawer from "./terms/drawer";
import dropdown from "./terms/dropdown";
import easeIn from "./terms/ease-in";
import easeOut from "./terms/ease-out";
import fadeIn from "./terms/fade-in";
import fadeUp from "./terms/fade-up";
import floatingActionButton from "./terms/floating-action-button";
import framingEffect from "./terms/framing-effect";
import hamburgerMenu from "./terms/hamburger-menu";
import header from "./terms/header";
import hero from "./terms/hero";
import infiniteScroll from "./terms/infinite-scroll";
import kebabMenu from "./terms/kebab-menu";
import label from "./terms/label";
import marquee from "./terms/marquee";
import meatballMenu from "./terms/meatball-menu";
import menuButton from "./terms/menu-button";
import modal from "./terms/modal";
import pagination from "./terms/pagination";
import picker from "./terms/picker";
import placeholder from "./terms/placeholder";
import popover from "./terms/popover";
import popup from "./terms/popup";
import progressBar from "./terms/progress-bar";
import radioButton from "./terms/radio-button";
import segmentedControl from "./terms/segmented-control";
import skeleton from "./terms/skeleton";
import slideUp from "./terms/slide-up";
import slider from "./terms/slider";
import snackbar from "./terms/snackbar";
import spinner from "./terms/spinner";
import splitScreen from "./terms/split-screen";
import stagger from "./terms/stagger";
import stepper from "./terms/stepper";
import stickyHeader from "./terms/sticky-header";
import tabs from "./terms/tabs";
import textField from "./terms/text-field";
import toast from "./terms/toast";
import toggle from "./terms/toggle";
import tooltip from "./terms/tooltip";
import typingEffect from "./terms/typing-effect";
import zPattern from "./terms/z-pattern";
import zigzagLayout from "./terms/zigzag-layout";
import aestheticUsabilityEffect from "./terms/aesthetic-usability-effect";
import choiceOverload from "./terms/choice-overload";
import defaultEffect from "./terms/default-effect";
import dohertyThreshold from "./terms/doherty-threshold";
import fittsLaw from "./terms/fitts-law";
import goalGradientEffect from "./terms/goal-gradient-effect";
import hicksLaw from "./terms/hicks-law";
import jakobsLaw from "./terms/jakobs-law";
import lossAversion from "./terms/loss-aversion";
import millersLaw from "./terms/millers-law";
import peakEndRule from "./terms/peak-end-rule";
import scarcityEffect from "./terms/scarcity-effect";
import socialProof from "./terms/social-proof";
import vonRestorffEffect from "./terms/von-restorff-effect";
import zeigarnikEffect from "./terms/zeigarnik-effect";
import masonryLayout from "./terms/masonry-layout";
import fPattern from "./terms/f-pattern";
import magazineLayout from "./terms/magazine-layout";
import sidebarLayout from "./terms/sidebar-layout";
import gridSystem from "./terms/grid-system";
import holyGrailLayout from "./terms/holy-grail-layout";
import listDetail from "./terms/list-detail";
import singleColumnForm from "./terms/single-column-form";
import footer from "./terms/footer";
import horizontalScroll from "./terms/horizontal-scroll";
import emptyState from "./terms/empty-state";
import onboarding from "./terms/onboarding";
import splashScreen from "./terms/splash-screen";
import dashboardLayout from "./terms/dashboard-layout";
import backToTop from "./terms/back-to-top";
import fadeOut from "./terms/fade-out";
import crossfade from "./terms/crossfade";
import spring from "./terms/spring";
import bounce from "./terms/bounce";
import scrambleText from "./terms/scramble-text";
import sharedElementTransition from "./terms/shared-element-transition";
import parallax from "./terms/parallax";
import scrollDrivenAnimation from "./terms/scroll-driven-animation";
import searchField from "./terms/search-field";
import fileUpload from "./terms/file-upload";
import avatar from "./terms/avatar";
import dataTable from "./terms/data-table";
import starRating from "./terms/star-rating";
import toggleButtonGroup from "./terms/toggle-button-group";
import button from "./terms/button";
import iconButton from "./terms/icon-button";
import splitButton from "./terms/split-button";
import link from "./terms/link";
import copyButton from "./terms/copy-button";
import speedDial from "./terms/speed-dial";
import swipeActions from "./terms/swipe-actions";
import toolbar from "./terms/toolbar";
import contextMenu from "./terms/context-menu";
import commandPalette from "./terms/command-palette";
import lightbox from "./terms/lightbox";
import sideSheet from "./terms/side-sheet";
import hoverCard from "./terms/hover-card";
import textarea from "./terms/textarea";
import passwordInput from "./terms/password-input";
import otpInput from "./terms/otp-input";
import tagInput from "./terms/tag-input";
import rangeSlider from "./terms/range-slider";
import colorPicker from "./terms/color-picker";
import timeInput from "./terms/time-input";
import dateRangePicker from "./terms/date-range-picker";
import multiSelect from "./terms/multi-select";
import listbox from "./terms/listbox";
import sortableList from "./terms/sortable-list";
import richTextEditor from "./terms/rich-text-editor";
import navigationBar from "./terms/navigation-bar";
import megaMenu from "./terms/mega-menu";
import sideNavigation from "./terms/side-navigation";
import stepIndicator from "./terms/step-indicator";
import pageIndicator from "./terms/page-indicator";
import tableOfContents from "./terms/table-of-contents";
import skipLink from "./terms/skip-link";
import menubar from "./terms/menubar";
import inlineError from "./terms/inline-error";
import circularProgress from "./terms/circular-progress";
import statusDot from "./terms/status-dot";
import callout from "./terms/callout";
import notificationCenter from "./terms/notification-center";
import card from "./terms/card";
import list from "./terms/list";
import treeView from "./terms/tree-view";
import timeline from "./terms/timeline";
import divider from "./terms/divider";
import tag from "./terms/tag";
import descriptionList from "./terms/description-list";
import statCard from "./terms/stat-card";
import imageGallery from "./terms/image-gallery";
import calendar from "./terms/calendar";
import codeBlock from "./terms/code-block";
import kanbanBoard from "./terms/kanban-board";
import datePicker from "./terms/date-picker";
import cascader from "./terms/cascader";
import transferList from "./terms/transfer-list";
import treeSelect from "./terms/tree-select";
import mentions from "./terms/mentions";
import characterCount from "./terms/character-count";
import inputGroup from "./terms/input-group";
import fieldset from "./terms/fieldset";
import inlineEdit from "./terms/inline-edit";
import buttonGroup from "./terms/button-group";
import backdrop from "./terms/backdrop";
import toggletip from "./terms/toggletip";
import meter from "./terms/meter";
import errorSummary from "./terms/error-summary";
import cookieBanner from "./terms/cookie-banner";
import backLink from "./terms/back-link";
import languageSwitcher from "./terms/language-switcher";
import disclosure from "./terms/disclosure";
import splitter from "./terms/splitter";
import treeGrid from "./terms/tree-grid";
import chart from "./terms/chart";
import kbd from "./terms/kbd";
import videoPlayer from "./terms/video-player";
import quote from "./terms/quote";
import attachment from "./terms/attachment";
import chatBubble from "./terms/chat-bubble";
import comment from "./terms/comment";
import qrCode from "./terms/qr-code";
import highlight from "./terms/highlight";

import loginScreen from "./terms/login-screen";
import landingPage from "./terms/landing-page";
import errorPage from "./terms/error-page";
import settingsScreen from "./terms/settings-screen";
import listScreen from "./terms/list-screen";
import detailScreen from "./terms/detail-screen";
import searchResults from "./terms/search-results";
import categoryPage from "./terms/category-page";
import shoppingCart from "./terms/shopping-cart";
import reviewScreen from "./terms/review-screen";
import confirmationScreen from "./terms/confirmation-screen";
import wizard from "./terms/wizard";
import checkoutFlow from "./terms/checkout-flow";
import guestCheckout from "./terms/guest-checkout";
import filterPanel from "./terms/filter-panel";
import loadMore from "./terms/load-more";
import progressiveDisclosure from "./terms/progressive-disclosure";
import undo from "./terms/undo";
import addedToCart from "./terms/added-to-cart";
import taskListScreen from "./terms/task-list-screen";
import pullToRefresh from "./terms/pull-to-refresh";
import permissionPriming from "./terms/permission-priming";
import stickyFooter from "./terms/sticky-footer";
import pricingTable from "./terms/pricing-table";
import comparisonTable from "./terms/comparison-table";
import landmarks from "./terms/landmarks";
import responsiveLayout from "./terms/responsive-layout";
import faqSection from "./terms/faq-section";
import testimonials from "./terms/testimonials";
import pageHeader from "./terms/page-header";
import mediaObject from "./terms/media-object";
import fullBleed from "./terms/full-bleed";
import easeInOut from "./terms/ease-in-out";
import linear from "./terms/linear";
import cubicBezier from "./terms/cubic-bezier";
import stepEasing from "./terms/step-easing";
import standardEasing from "./terms/standard-easing";
import duration from "./terms/duration";
import keyframes from "./terms/keyframes";
import interpolation from "./terms/interpolation";
import asymmetricTiming from "./terms/asymmetric-timing";
import choreography from "./terms/choreography";
import productiveExpressiveMotion from "./terms/productive-expressive-motion";
import fadeThrough from "./terms/fade-through";
import viewTransition from "./terms/view-transition";
import morph from "./terms/morph";
import motionPath from "./terms/motion-path";
import scaleIn from "./terms/scale-in";
import slideIn from "./terms/slide-in";
import pulse from "./terms/pulse";
import spin from "./terms/spin";
import microinteraction from "./terms/microinteraction";
import reducedMotion from "./terms/reduced-motion";
import gestaltPrinciples from "./terms/gestalt-principles";
import proximity from "./terms/proximity";
import similarity from "./terms/similarity";
import commonRegion from "./terms/common-region";
import uniformConnectedness from "./terms/uniform-connectedness";
import pragnanz from "./terms/pragnanz";
import closure from "./terms/closure";
import figureGround from "./terms/figure-ground";
import continuity from "./terms/continuity";
import commonFate from "./terms/common-fate";
import symmetry from "./terms/symmetry";
import cognitiveLoad from "./terms/cognitive-load";
import workingMemory from "./terms/working-memory";
import selectiveAttention from "./terms/selective-attention";
import bannerBlindness from "./terms/banner-blindness";
import changeBlindness from "./terms/change-blindness";
import inattentionalBlindness from "./terms/inattentional-blindness";
import preattentiveAttributes from "./terms/preattentive-attributes";
import visualHierarchy from "./terms/visual-hierarchy";
import recognitionOverRecall from "./terms/recognition-over-recall";
import serialPositionEffect from "./terms/serial-position-effect";
import priming from "./terms/priming";
import mentalModel from "./terms/mental-model";
import teslersLaw from "./terms/teslers-law";
import occamsRazor from "./terms/occams-razor";
import paretoPrinciple from "./terms/pareto-principle";
import haloEffect from "./terms/halo-effect";
import endowmentEffect from "./terms/endowment-effect";
import ikeaEffect from "./terms/ikea-effect";
import negativityBias from "./terms/negativity-bias";
import availabilityHeuristic from "./terms/availability-heuristic";
import satisficing from "./terms/satisficing";
import reciprocityPrinciple from "./terms/reciprocity-principle";
import authorityPrinciple from "./terms/authority-principle";
import commitmentConsistency from "./terms/commitment-consistency";
import usabilityHeuristics from "./terms/usability-heuristics";
import affordance from "./terms/affordance";
import signifier from "./terms/signifier";
import discoverability from "./terms/discoverability";
import slipsAndMistakes from "./terms/slips-and-mistakes";
import pour from "./terms/pour";
import targetSize from "./terms/target-size";
import colorContrast from "./terms/color-contrast";
import useOfColor from "./terms/use-of-color";
import focusVisible from "./terms/focus-visible";
import darkPattern from "./terms/dark-pattern";
import hardToCancel from "./terms/hard-to-cancel";
import visualInterference from "./terms/visual-interference";
import nagging from "./terms/nagging";
import preselection from "./terms/preselection";
import hiddenCosts from "./terms/hidden-costs";
import hiddenSubscription from "./terms/hidden-subscription";
import sneakIntoBasket from "./terms/sneak-into-basket";
import confirmshaming from "./terms/confirmshaming";
import trickWording from "./terms/trick-wording";
import forcedAction from "./terms/forced-action";
import fakeUrgency from "./terms/fake-urgency";
import fakeScarcity from "./terms/fake-scarcity";
import fakeSocialProof from "./terms/fake-social-proof";
import disguisedAds from "./terms/disguised-ads";
import comparisonPrevention from "./terms/comparison-prevention";
import sludge from "./terms/sludge";
import glassmorphism from "./terms/glassmorphism";
import neumorphism from "./terms/neumorphism";
import flatDesign from "./terms/flat-design";
import skeuomorphism from "./terms/skeuomorphism";
import minimalism from "./terms/minimalism";
import brutalism from "./terms/brutalism";
import elevation from "./terms/elevation";
import shadow from "./terms/shadow";
import cornerRadius from "./terms/corner-radius";
import pillShape from "./terms/pill-shape";
import border from "./terms/border";
import material from "./terms/material";
import blendMode from "./terms/blend-mode";
import cssFilter from "./terms/css-filter";
import colorRole from "./terms/color-role";
import semanticColor from "./terms/semantic-color";
import brandColor from "./terms/brand-color";
import primaryColor from "./terms/primary-color";
import neutralColor from "./terms/neutral-color";
import colorPalette from "./terms/color-palette";
import surfaceColor from "./terms/surface-color";
import inverseColor from "./terms/inverse-color";
import interactionStateColor from "./terms/interaction-state-color";
import opacity from "./terms/opacity";
import colorHarmony from "./terms/color-harmony";
import rule603010 from "./terms/60-30-10-rule";
import hsl from "./terms/hsl";
import gradient from "./terms/gradient";
import accentColor from "./terms/accent-color";
import highContrastMode from "./terms/high-contrast-mode";
import typeScale from "./terms/type-scale";
import textStyle from "./terms/text-style";
import lineHeight from "./terms/line-height";
import letterSpacing from "./terms/letter-spacing";
import kerning from "./terms/kerning";
import fontWeight from "./terms/font-weight";
import lineLength from "./terms/line-length";
import variableFont from "./terms/variable-font";
import opticalSize from "./terms/optical-size";
import tabularNumbers from "./terms/tabular-numbers";
import systemFont from "./terms/system-font";
import baselineGrid from "./terms/baseline-grid";
import remFontSize from "./terms/rem-font-size";
import fluidTypography from "./terms/fluid-typography";
import serifSansSerif from "./terms/serif-sans-serif";
import monospacedFont from "./terms/monospaced-font";
import textWrapBalance from "./terms/text-wrap-balance";
import dropCap from "./terms/drop-cap";
import legibility from "./terms/legibility";
import fontStack from "./terms/font-stack";
import fontPairing from "./terms/font-pairing";
import allCaps from "./terms/all-caps";
import spacingScale from "./terms/spacing-scale";
import baseUnit from "./terms/base-unit";
import whitespace from "./terms/whitespace";
import density from "./terms/density";
import balance from "./terms/balance";
import responsiveSpacing from "./terms/responsive-spacing";
import visualContrast from "./terms/visual-contrast";
import goldenRatio from "./terms/golden-ratio";
import outlinedFilledIcons from "./terms/outlined-filled-icons";
import iconStrokeWeight from "./terms/icon-stroke-weight";
import illustration from "./terms/illustration";
import opticalAlignment from "./terms/optical-alignment";
import designTokens from "./terms/design-tokens";
import tokenTiers from "./terms/token-tiers";
import theme from "./terms/theme";
import darkMode from "./terms/dark-mode";
import interactionStates from "./terms/interaction-states";
import hoverState from "./terms/hover-state";
import pressedState from "./terms/pressed-state";
import disabledState from "./terms/disabled-state";
import readOnlyState from "./terms/read-only-state";
import selectedState from "./terms/selected-state";
import loadingState from "./terms/loading-state";
import visitedLink from "./terms/visited-link";
import scrollTriggeredAnimation from "./terms/scroll-triggered-animation";
import scrollSnap from "./terms/scroll-snap";
import smoothScrolling from "./terms/smooth-scrolling";
import overscrollBounce from "./terms/overscroll-bounce";
import expandCollapseAnimation from "./terms/expand-collapse-animation";
import layoutAnimation from "./terms/layout-animation";
import lottie from "./terms/lottie";
import inertia from "./terms/inertia";
import shake from "./terms/shake";
import cardFlip from "./terms/card-flip";
import safeArea from "./terms/safe-area";
import aboveTheFold from "./terms/above-the-fold";
import rtlLayout from "./terms/rtl-layout";
import aspectRatio from "./terms/aspect-ratio";
import container from "./terms/container";
import stack from "./terms/stack";
import virtualList from "./terms/virtual-list";
import feed from "./terms/feed";
import stickySectionHeader from "./terms/sticky-section-header";
import scrollbar from "./terms/scrollbar";
import chatScreen from "./terms/chat-screen";
import twoFactorAuth from "./terms/two-factor-auth";
import passwordReset from "./terms/password-reset";
import contactSection from "./terms/contact-section";
import ctaSection from "./terms/cta-section";
import logoWall from "./terms/logo-wall";
import prose from "./terms/prose";
import form from "./terms/form";
import icon from "./terms/icon";
import barChart from "./terms/bar-chart";
import lineChart from "./terms/line-chart";
import areaChart from "./terms/area-chart";
import pieChart from "./terms/pie-chart";
import scatterPlot from "./terms/scatter-plot";
import comboChart from "./terms/combo-chart";
import heatmap from "./terms/heatmap";
import histogram from "./terms/histogram";
import boxPlot from "./terms/box-plot";
import treemap from "./terms/treemap";
import radarChart from "./terms/radar-chart";
import bulletChart from "./terms/bullet-chart";
import ganttChart from "./terms/gantt-chart";
import chartAxis from "./terms/chart-axis";
import gridlines from "./terms/gridlines";
import chartLegend from "./terms/chart-legend";
import dataLabel from "./terms/data-label";
import chartTooltip from "./terms/chart-tooltip";
import chartAnnotation from "./terms/chart-annotation";
import referenceLine from "./terms/reference-line";
import chartColorPalette from "./terms/chart-color-palette";
import chartTextAlternative from "./terms/chart-text-alternative";
import chartZoom from "./terms/chart-zoom";
import errorBars from "./terms/error-bars";
import sparkline from "./terms/sparkline";
import smallMultiples from "./terms/small-multiples";
import waterfallChart from "./terms/waterfall-chart";
import sankeyDiagram from "./terms/sankey-diagram";
import drillDown from "./terms/drill-down";
import animationPrinciples from "./terms/animation-principles";
import squashAndStretch from "./terms/squash-and-stretch";
import anticipation from "./terms/anticipation";
import staging from "./terms/staging";
import followThrough from "./terms/follow-through";
import secondaryAction from "./terms/secondary-action";
import exaggeration from "./terms/exaggeration";
import postelsLaw from "./terms/postels-law";

// 새 항목은 terms/에 파일을 만들고 여기에 한 줄 추가한다.
const raw: Term[] = [
  toggle,
  checkbox,
  radioButton,
  dropdown,
  combobox,
  segmentedControl,
  slider,
  stepper,
  textField,
  label,
  placeholder,
  picker,
  dateInput,
  chip,
  tabs,
  hamburgerMenu,
  bottomTabBar,
  drawer,
  breadcrumb,
  toast,
  snackbar,
  banner,
  spinner,
  skeleton,
  progressBar,
  badge,
  dialog,
  modal,
  alert,
  confirm,
  bottomSheet,
  popup,
  popover,
  tooltip,
  coachmark,
  menuButton,
  kebabMenu,
  meatballMenu,
  floatingActionButton,
  carousel,
  accordion,
  header,
  stickyHeader,
  hero,
  cardGrid,
  bentoGrid,
  zPattern,
  zigzagLayout,
  splitScreen,
  pagination,
  infiniteScroll,
  fadeUp,
  fadeIn,
  slideUp,
  stagger,
  easeIn,
  easeOut,
  marquee,
  countUp,
  typingEffect,
  anchoring,
  framingEffect,
  lossAversion,
  defaultEffect,
  scarcityEffect,
  socialProof,
  choiceOverload,
  goalGradientEffect,
  hicksLaw,
  fittsLaw,
  jakobsLaw,
  millersLaw,
  dohertyThreshold,
  peakEndRule,
  vonRestorffEffect,
  zeigarnikEffect,
  aestheticUsabilityEffect,
  masonryLayout,
  fPattern,
  magazineLayout,
  sidebarLayout,
  gridSystem,
  holyGrailLayout,
  listDetail,
  singleColumnForm,
  footer,
  horizontalScroll,
  emptyState,
  onboarding,
  splashScreen,
  dashboardLayout,
  backToTop,
  fadeOut,
  crossfade,
  spring,
  bounce,
  scrambleText,
  sharedElementTransition,
  parallax,
  scrollDrivenAnimation,
  searchField,
  fileUpload,
  avatar,
  dataTable,
  starRating,
  toggleButtonGroup,
  button,
  iconButton,
  splitButton,
  link,
  copyButton,
  speedDial,
  swipeActions,
  toolbar,
  contextMenu,
  commandPalette,
  lightbox,
  sideSheet,
  hoverCard,
  textarea,
  passwordInput,
  otpInput,
  tagInput,
  rangeSlider,
  colorPicker,
  timeInput,
  dateRangePicker,
  multiSelect,
  listbox,
  sortableList,
  richTextEditor,
  navigationBar,
  megaMenu,
  sideNavigation,
  stepIndicator,
  pageIndicator,
  tableOfContents,
  skipLink,
  menubar,
  inlineError,
  circularProgress,
  statusDot,
  callout,
  notificationCenter,
  card,
  list,
  treeView,
  timeline,
  divider,
  tag,
  descriptionList,
  statCard,
  imageGallery,
  calendar,
  codeBlock,
  kanbanBoard,
  datePicker,
  cascader,
  transferList,
  treeSelect,
  mentions,
  characterCount,
  inputGroup,
  fieldset,
  inlineEdit,
  buttonGroup,
  backdrop,
  toggletip,
  meter,
  errorSummary,
  cookieBanner,
  backLink,
  languageSwitcher,
  disclosure,
  splitter,
  treeGrid,
  chart,
  kbd,
  videoPlayer,
  quote,
  attachment,
  chatBubble,
  comment,
  qrCode,
  highlight,
  loginScreen,
  landingPage,
  errorPage,
  settingsScreen,
  listScreen,
  detailScreen,
  searchResults,
  categoryPage,
  shoppingCart,
  reviewScreen,
  confirmationScreen,
  wizard,
  checkoutFlow,
  guestCheckout,
  filterPanel,
  loadMore,
  progressiveDisclosure,
  undo,
  addedToCart,
  taskListScreen,
  pullToRefresh,
  permissionPriming,
  stickyFooter,
  pricingTable,
  comparisonTable,
  landmarks,
  responsiveLayout,
  faqSection,
  testimonials,
  pageHeader,
  mediaObject,
  fullBleed,
  easeInOut,
  linear,
  cubicBezier,
  stepEasing,
  standardEasing,
  duration,
  keyframes,
  interpolation,
  asymmetricTiming,
  choreography,
  productiveExpressiveMotion,
  fadeThrough,
  viewTransition,
  morph,
  motionPath,
  scaleIn,
  slideIn,
  pulse,
  spin,
  microinteraction,
  reducedMotion,
  gestaltPrinciples,
  proximity,
  similarity,
  commonRegion,
  uniformConnectedness,
  pragnanz,
  closure,
  figureGround,
  continuity,
  commonFate,
  symmetry,
  cognitiveLoad,
  workingMemory,
  selectiveAttention,
  bannerBlindness,
  changeBlindness,
  inattentionalBlindness,
  preattentiveAttributes,
  visualHierarchy,
  recognitionOverRecall,
  serialPositionEffect,
  priming,
  mentalModel,
  teslersLaw,
  occamsRazor,
  paretoPrinciple,
  haloEffect,
  endowmentEffect,
  ikeaEffect,
  negativityBias,
  availabilityHeuristic,
  satisficing,
  reciprocityPrinciple,
  authorityPrinciple,
  commitmentConsistency,
  usabilityHeuristics,
  affordance,
  signifier,
  discoverability,
  slipsAndMistakes,
  pour,
  targetSize,
  colorContrast,
  useOfColor,
  focusVisible,
  darkPattern,
  hardToCancel,
  visualInterference,
  nagging,
  preselection,
  hiddenCosts,
  hiddenSubscription,
  sneakIntoBasket,
  confirmshaming,
  trickWording,
  forcedAction,
  fakeUrgency,
  fakeScarcity,
  fakeSocialProof,
  disguisedAds,
  comparisonPrevention,
  sludge,
  glassmorphism,
  neumorphism,
  flatDesign,
  skeuomorphism,
  minimalism,
  brutalism,
  elevation,
  shadow,
  cornerRadius,
  pillShape,
  border,
  material,
  blendMode,
  cssFilter,
  colorRole,
  primaryColor,
  semanticColor,
  brandColor,
  accentColor,
  neutralColor,
  colorPalette,
  surfaceColor,
  inverseColor,
  interactionStateColor,
  opacity,
  colorHarmony,
  rule603010,
  hsl,
  gradient,
  highContrastMode,
  typeScale,
  textStyle,
  lineHeight,
  letterSpacing,
  kerning,
  fontWeight,
  lineLength,
  variableFont,
  opticalSize,
  tabularNumbers,
  systemFont,
  baselineGrid,
  remFontSize,
  fluidTypography,
  serifSansSerif,
  monospacedFont,
  textWrapBalance,
  dropCap,
  legibility,
  fontStack,
  fontPairing,
  allCaps,
  spacingScale,
  baseUnit,
  whitespace,
  density,
  balance,
  responsiveSpacing,
  visualContrast,
  goldenRatio,
  outlinedFilledIcons,
  iconStrokeWeight,
  illustration,
  opticalAlignment,
  designTokens,
  tokenTiers,
  theme,
  darkMode,
  interactionStates,
  hoverState,
  pressedState,
  disabledState,
  readOnlyState,
  selectedState,
  loadingState,
  visitedLink,
  scrollTriggeredAnimation,
  scrollSnap,
  smoothScrolling,
  overscrollBounce,
  expandCollapseAnimation,
  layoutAnimation,
  lottie,
  inertia,
  shake,
  cardFlip,
  safeArea,
  aboveTheFold,
  rtlLayout,
  aspectRatio,
  container,
  stack,
  virtualList,
  feed,
  stickySectionHeader,
  scrollbar,
  chatScreen,
  twoFactorAuth,
  passwordReset,
  contactSection,
  ctaSection,
  logoWall,
  prose,
  form,
  icon,
  barChart,
  lineChart,
  areaChart,
  pieChart,
  scatterPlot,
  comboChart,
  heatmap,
  histogram,
  boxPlot,
  treemap,
  radarChart,
  bulletChart,
  ganttChart,
  chartAxis,
  gridlines,
  chartLegend,
  dataLabel,
  chartTooltip,
  chartAnnotation,
  referenceLine,
  chartColorPalette,
  chartTextAlternative,
  chartZoom,
  errorBars,
  sparkline,
  smallMultiples,
  waterfallChart,
  sankeyDiagram,
  drillDown,
  animationPrinciples,
  squashAndStretch,
  anticipation,
  staging,
  followThrough,
  secondaryAction,
  exaggeration,
  postelsLaw,
];

/** 형식·분류·서로 연결을 검사한다. 하나라도 틀리면 빌드가 멈춘다. */
export function validate(items: unknown[]): Term[] {
  categories.forEach((c) => categorySchema.parse(c));
  const terms = items.map((t) => termSchema.parse(t));
  const slugs = new Set<string>();
  for (const t of terms) {
    if (slugs.has(t.slug)) throw new Error(`slug 중복: ${t.slug}`);
    slugs.add(t.slug);
    const cat = categories.find((c) => c.slug === t.category);
    if (!cat?.subcategories.some((s) => s.slug === t.subcategory)) {
      throw new Error(`${t.slug}: 없는 분류 ${t.category}/${t.subcategory}`);
    }
  }
  const bySlug = new Map(terms.map((t) => [t.slug, t]));
  for (const t of terms) {
    for (const c of t.confusables) {
      if (!c.slug) continue;
      const other = bySlug.get(c.slug);
      if (!other) throw new Error(`${t.slug}: 연결한 항목 ${c.slug}이(가) 없음`);
      if (c.slug === t.slug) throw new Error(`${t.slug}: 자기 자신과 연결`);
      // 토글→체크박스면 체크박스→토글도 있어야 한다
      if (!other.confusables.some((o) => o.slug === t.slug)) throw new Error(`${c.slug}: ${t.slug}로 되돌아가는 연결이 없음`);
    }
    for (const w of t.prompts.wrong) {
      if (w.slug && !slugs.has(w.slug)) throw new Error(`${t.slug}: 잘못 말한 예의 항목 ${w.slug}이(가) 없음`);
    }
  }
  return terms;
}

export const terms = validate(raw);
export { categories };

/** 라이브러리 대조의 형식과 slug 연결을 검사한다 (T-14). 항목에 없는 slug면 빌드가 멈춘다. */
export function validateLibraries(refs: unknown[], items: Pick<Term, "slug">[]): LibraryRef[] {
  const slugs = new Set(items.map((t) => t.slug));
  const out = refs.map((r) => libraryRefSchema.parse(r));
  for (const r of out) {
    if (!slugs.has(r.slug)) throw new Error(`라이브러리 대조: 없는 항목 ${r.slug} (${r.lib} ${r.name})`);
    if (r.see && !slugs.has(r.see)) throw new Error(`라이브러리 대조: ${r.slug}의 see ${r.see}이(가) 없음`);
    if (r.see === r.slug) throw new Error(`라이브러리 대조: ${r.slug} 자기 자신을 see로`);
  }
  return out;
}

const libs = validateLibraries(libraryRefs, terms);

/** 이 항목에 붙은 라이브러리 대응(조사 표 순서). */
export const librariesOf = (slug: string) => libs.filter((r) => r.slug === slug);

/**
 * 검색에 쓰는 라이브러리 이름. 같음·부분은 그 항목에, '이름 같고 뜻 다름'은 정답처럼 보이지 않게 그 항목이 아니라
 * 실제 뜻의 항목(see)에 붙인다(see가 없으면 넣지 않음). 변형은 다른 컴포넌트의 이름이라 넣지 않는다(그 컴포넌트 항목에서 찾힌다).
 */
export const librarySearchNames = (slug: string) => [
  ...new Set(
    libs
      .filter((r) => (r.verdict === "homonym" ? r.see === slug : r.slug === slug && r.verdict !== "variant"))
      .map((r) => r.name),
  ),
];

export const getTerm = (slug: string) => terms.find((t) => t.slug === slug);

export const subcategoryOf = (t: Term) =>
  categories.find((c) => c.slug === t.category)!.subcategories.find((s) => s.slug === t.subcategory)!;

export const categoryOf = (t: Term) => categories.find((c) => c.slug === t.category)!;

export const termPath = (t: Pick<Term, "category" | "slug">) => `/${t.category}/${t.slug}`;

/** 분류 페이지 주소: 큰 분류 /<c>, 작은 분류 /<c>/<s> (항목 상세 /<c>/<slug>와 모양이 같아 slug가 겹치면 안 된다) */
export const categoryPath = (c: string, s?: string | null) => (s ? `/${c}/${s}` : `/${c}`);
