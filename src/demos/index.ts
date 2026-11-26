import type { ComponentType } from "react";
import Accordion from "./Accordion";
import Badge from "./Badge";
import Breadcrumb from "./Breadcrumb";
import Chip from "./Chip";
import { Calendar, Card, CodeBlock, DescriptionList, Divider, ImageGallery, KanbanBoard, List, StatCard, Tag, Timeline, TreeView } from "./Content";
import Coachmark from "./Coachmark";
import Confirm from "./Confirm";
import DateInput from "./DateInput";
import { SplitScreen, ZigzagLayout, ZPattern } from "./Layouts";
import Picker from "./Picker";
import { ComparisonTable, FaqSection, FullBleed, Landmarks, MediaObject, PageHeader, PricingTable, ResponsiveLayout, StickyFooter, Testimonials } from "./SectionPatterns";
import { KebabMenu, MeatballMenu, MenuButton } from "./ActionMenu";
import Alert from "./Alert";
import Banner from "./Banner";
import { Anchoring, FramingEffect } from "./Bias";
import BottomSheet from "./BottomSheet";
import BottomTabBar from "./BottomTabBar";
import Carousel from "./Carousel";
import Checkbox from "./Checkbox";
import Combobox from "./Combobox";
import Dialog from "./Dialog";
import Drawer from "./Drawer";
import Dropdown from "./Dropdown";
import {
  AsymmetricTiming,
  Bounce,
  Choreography,
  CountUp,
  CubicBezier,
  Duration,
  EaseInOut,
  Interpolation,
  Keyframes,
  Linear,
  ProductiveExpressiveMotion,
  StandardEasing,
  StepEasing,
  Crossfade,
  EaseIn,
  EaseOut,
  FadeIn,
  FadeOut,
  FadeUp,
  Marquee,
  Parallax,
  ScrambleText,
  ScrollDrivenAnimation,
  SharedElementTransition,
  SlideUp,
  Spring,
  Stagger,
  TypingEffect,
  FadeThrough,
  ScaleIn,
  SlideIn,
} from "./Enter";
import { Microinteraction, Morph, MotionPath, Pulse, ReducedMotion, Spin, ViewTransition } from "./MotionMore";
import Avatar from "./Avatar";
import DataTable from "./DataTable";
import FileUpload from "./FileUpload";
import SearchField from "./SearchField";
import StarRating from "./StarRating";
import ToggleButtonGroup from "./ToggleButtonGroup";
import { Button, ContextMenu, CopyButton, IconButton, LinkDemo, SpeedDial, SplitButton, SwipeActions, Toolbar } from "./Actions";
import { CommandPalette, HoverCard, Lightbox, SideSheet } from "./Overlays";
import { ColorPicker, DateRangePicker, Listbox, MultiSelect, OtpInput, PasswordInput, RangeSlider, RichTextEditor, SortableList, TagInput, Textarea, TimeInput } from "./Inputs";
import { Menubar, MegaMenu, NavigationBar, PageIndicator, SideNavigation, SkipLink, StepIndicator, TableOfContents } from "./Navigation";
import { Callout, CircularProgress, InlineError, NotificationCenter, StatusDot } from "./Feedback";
import FloatingActionButton from "./FloatingActionButton";
import { InfiniteScroll, Pagination } from "./Flow";
import { BentoGrid, CardGrid } from "./Grids";
import HamburgerMenu from "./HamburgerMenu";
import Header from "./Header";
import Hero from "./Hero";
import Label from "./Label";
import { ProgressBar, Skeleton, Spinner } from "./Loading";
import Modal from "./Modal";
import Placeholder from "./Placeholder";
import Popover from "./Popover";
import Popup from "./Popup";
import RadioButton from "./RadioButton";
import SegmentedControl from "./SegmentedControl";
import Slider from "./Slider";
import Snackbar from "./Snackbar";
import Stepper from "./Stepper";
import StickyHeader from "./StickyHeader";
import Tabs from "./Tabs";
import TextField from "./TextField";
import Toast from "./Toast";
import Toggle from "./Toggle";
import Tooltip from "./Tooltip";
import { ChoiceOverload, DefaultEffect, GoalGradientEffect, LossAversion, ScarcityEffect, SocialProof } from "./Choices";
import { DohertyThreshold, FittsLaw, HicksLaw, JakobsLaw, MillersLaw } from "./Laws";
import { FPattern, Footer, GridSystem, HolyGrailLayout, HorizontalScroll, ListDetail, MagazineLayout, MasonryLayout, SidebarLayout, SingleColumnForm } from "./PageLayouts";
import { ButtonGroup, Cascader, CharacterCount, DatePicker, Fieldset, InlineEdit, InputGroup, Mentions, TransferList, TreeSelect } from "./Forms";
import { Attachment, Chart, ChatBubble, Comment, Highlight, KeyboardKey, QrCode, Quote, TreeGrid, VideoPlayer } from "./ContentMore";
import { BackLink, Backdrop, CookieBanner, Disclosure, ErrorSummary, LanguageSwitcher, Meter, Splitter, Toggletip } from "./OverlayNav";
import { BackToTop, DashboardLayout, EmptyState, Onboarding, SplashScreen } from "./Screens";
import { CategoryPage, ConfirmationScreen, DetailScreen, ErrorPage, LandingPage, ListScreen, LoginScreen, ReviewScreen, SearchResults, SettingsScreen, ShoppingCart } from "./ScreenTypes";
import { AddedToCart, CheckoutFlow, FilterPanel, GuestCheckout, LoadMore, PermissionPriming, ProgressiveDisclosure, PullToRefresh, TaskListScreen, Undo, Wizard } from "./FlowPatterns";
import { AestheticUsabilityEffect, PeakEndRule, VonRestorffEffect, ZeigarnikEffect } from "./Memory";
import { AuthorityPrinciple, AvailabilityHeuristic, CommitmentConsistency, EndowmentEffect, HaloEffect, IkeaEffect, NegativityBias, OccamsRazor, ParetoPrinciple, ReciprocityPrinciple, Satisficing, TeslersLaw } from "./LawsBiases";
import { BannerBlindness, ChangeBlindness, CognitiveLoad, InattentionalBlindness, MentalModel, PreattentiveAttributes, Priming, RecognitionOverRecall, SelectiveAttention, SerialPositionEffect, VisualHierarchy, WorkingMemory } from "./Attention";
import { Affordance, ColorContrast, Discoverability, FocusVisible, Pour, Signifier, SlipsAndMistakes, TargetSize, UsabilityHeuristics, UseOfColor } from "./Interaction";
import { Confirmshaming, DarkPattern, HardToCancel, HiddenCosts, HiddenSubscription, Nagging, Preselection, SneakIntoBasket, VisualInterference } from "./Deceptive";
import { Closure, CommonFate, CommonRegion, Continuity, FigureGround, GestaltPrinciples, Pragnanz, Proximity, Similarity, Symmetry, UniformConnectedness } from "./Gestalt";

// 항목 slug → 조작 UI. 새 항목은 여기에 한 줄 추가한다.
export const demos: Record<string, ComponentType> = {
  toggle: Toggle,
  checkbox: Checkbox,
  "radio-button": RadioButton,
  "segmented-control": SegmentedControl,
  tabs: Tabs,
  "hamburger-menu": HamburgerMenu,
  drawer: Drawer,
  dropdown: Dropdown,
  combobox: Combobox,
  "bottom-tab-bar": BottomTabBar,
  "menu-button": MenuButton,
  "kebab-menu": KebabMenu,
  "meatball-menu": MeatballMenu,
  toast: Toast,
  snackbar: Snackbar,
  banner: Banner,
  dialog: Dialog,
  modal: Modal,
  alert: Alert,
  "bottom-sheet": BottomSheet,
  popup: Popup,
  popover: Popover,
  tooltip: Tooltip,
  carousel: Carousel,
  accordion: Accordion,
  header: Header,
  "sticky-header": StickyHeader,
  hero: Hero,
  "fade-up": FadeUp,
  "fade-in": FadeIn,
  "slide-up": SlideUp,
  stagger: Stagger,
  slider: Slider,
  stepper: Stepper,
  "text-field": TextField,
  label: Label,
  placeholder: Placeholder,
  "floating-action-button": FloatingActionButton,
  spinner: Spinner,
  skeleton: Skeleton,
  "progress-bar": ProgressBar,
  "card-grid": CardGrid,
  "bento-grid": BentoGrid,
  pagination: Pagination,
  "infinite-scroll": InfiniteScroll,
  anchoring: Anchoring,
  "framing-effect": FramingEffect,
  picker: Picker,
  "date-input": DateInput,
  chip: Chip,
  breadcrumb: Breadcrumb,
  badge: Badge,
  confirm: Confirm,
  coachmark: Coachmark,
  "z-pattern": ZPattern,
  "zigzag-layout": ZigzagLayout,
  "split-screen": SplitScreen,
  "ease-in": EaseIn,
  "ease-out": EaseOut,
  marquee: Marquee,
  "count-up": CountUp,
  "typing-effect": TypingEffect,
  "loss-aversion": LossAversion,
  "default-effect": DefaultEffect,
  "scarcity-effect": ScarcityEffect,
  "social-proof": SocialProof,
  "choice-overload": ChoiceOverload,
  "goal-gradient-effect": GoalGradientEffect,
  "hicks-law": HicksLaw,
  "fitts-law": FittsLaw,
  "jakobs-law": JakobsLaw,
  "millers-law": MillersLaw,
  "doherty-threshold": DohertyThreshold,
  "peak-end-rule": PeakEndRule,
  "von-restorff-effect": VonRestorffEffect,
  "zeigarnik-effect": ZeigarnikEffect,
  "aesthetic-usability-effect": AestheticUsabilityEffect,
  "magazine-layout": MagazineLayout,
  "masonry-layout": MasonryLayout,
  "f-pattern": FPattern,
  "sidebar-layout": SidebarLayout,
  "grid-system": GridSystem,
  "holy-grail-layout": HolyGrailLayout,
  "list-detail": ListDetail,
  "single-column-form": SingleColumnForm,
  footer: Footer,
  "horizontal-scroll": HorizontalScroll,
  "empty-state": EmptyState,
  onboarding: Onboarding,
  "splash-screen": SplashScreen,
  "dashboard-layout": DashboardLayout,
  "back-to-top": BackToTop,
  "fade-out": FadeOut,
  crossfade: Crossfade,
  spring: Spring,
  bounce: Bounce,
  "scramble-text": ScrambleText,
  "shared-element-transition": SharedElementTransition,
  parallax: Parallax,
  "scroll-driven-animation": ScrollDrivenAnimation,
  "search-field": SearchField,
  "file-upload": FileUpload,
  avatar: Avatar,
  "data-table": DataTable,
  "star-rating": StarRating,
  "toggle-button-group": ToggleButtonGroup,
  button: Button,
  "icon-button": IconButton,
  "split-button": SplitButton,
  link: LinkDemo,
  "copy-button": CopyButton,
  "speed-dial": SpeedDial,
  "swipe-actions": SwipeActions,
  toolbar: Toolbar,
  "context-menu": ContextMenu,
  "command-palette": CommandPalette,
  lightbox: Lightbox,
  "side-sheet": SideSheet,
  "hover-card": HoverCard,
  textarea: Textarea,
  "password-input": PasswordInput,
  "otp-input": OtpInput,
  "tag-input": TagInput,
  "range-slider": RangeSlider,
  "color-picker": ColorPicker,
  "time-input": TimeInput,
  "date-range-picker": DateRangePicker,
  "multi-select": MultiSelect,
  listbox: Listbox,
  "sortable-list": SortableList,
  "rich-text-editor": RichTextEditor,
  "navigation-bar": NavigationBar,
  "mega-menu": MegaMenu,
  "side-navigation": SideNavigation,
  "step-indicator": StepIndicator,
  "page-indicator": PageIndicator,
  "table-of-contents": TableOfContents,
  "skip-link": SkipLink,
  menubar: Menubar,
  "inline-error": InlineError,
  "circular-progress": CircularProgress,
  "status-dot": StatusDot,
  callout: Callout,
  "notification-center": NotificationCenter,
  card: Card,
  list: List,
  "tree-view": TreeView,
  timeline: Timeline,
  divider: Divider,
  tag: Tag,
  "description-list": DescriptionList,
  "stat-card": StatCard,
  "image-gallery": ImageGallery,
  calendar: Calendar,
  "code-block": CodeBlock,
  "kanban-board": KanbanBoard,
  "date-picker": DatePicker,
  cascader: Cascader,
  "transfer-list": TransferList,
  "tree-select": TreeSelect,
  mentions: Mentions,
  "character-count": CharacterCount,
  "input-group": InputGroup,
  fieldset: Fieldset,
  "inline-edit": InlineEdit,
  "button-group": ButtonGroup,
  backdrop: Backdrop,
  toggletip: Toggletip,
  meter: Meter,
  "error-summary": ErrorSummary,
  "cookie-banner": CookieBanner,
  "back-link": BackLink,
  "language-switcher": LanguageSwitcher,
  disclosure: Disclosure,
  splitter: Splitter,
  "tree-grid": TreeGrid,
  chart: Chart,
  kbd: KeyboardKey,
  "video-player": VideoPlayer,
  quote: Quote,
  attachment: Attachment,
  "chat-bubble": ChatBubble,
  comment: Comment,
  "qr-code": QrCode,
  highlight: Highlight,
  "login-screen": LoginScreen,
  "landing-page": LandingPage,
  "error-page": ErrorPage,
  "settings-screen": SettingsScreen,
  "list-screen": ListScreen,
  "detail-screen": DetailScreen,
  "search-results": SearchResults,
  "category-page": CategoryPage,
  "shopping-cart": ShoppingCart,
  "review-screen": ReviewScreen,
  "confirmation-screen": ConfirmationScreen,
  wizard: Wizard,
  "checkout-flow": CheckoutFlow,
  "guest-checkout": GuestCheckout,
  "filter-panel": FilterPanel,
  "load-more": LoadMore,
  "progressive-disclosure": ProgressiveDisclosure,
  undo: Undo,
  "added-to-cart": AddedToCart,
  "task-list-screen": TaskListScreen,
  "pull-to-refresh": PullToRefresh,
  "permission-priming": PermissionPriming,
  "sticky-footer": StickyFooter,
  "pricing-table": PricingTable,
  "comparison-table": ComparisonTable,
  landmarks: Landmarks,
  "responsive-layout": ResponsiveLayout,
  "faq-section": FaqSection,
  testimonials: Testimonials,
  "page-header": PageHeader,
  "media-object": MediaObject,
  "full-bleed": FullBleed,
  "ease-in-out": EaseInOut,
  linear: Linear,
  "cubic-bezier": CubicBezier,
  "step-easing": StepEasing,
  "standard-easing": StandardEasing,
  duration: Duration,
  keyframes: Keyframes,
  interpolation: Interpolation,
  "asymmetric-timing": AsymmetricTiming,
  choreography: Choreography,
  "productive-expressive-motion": ProductiveExpressiveMotion,
  "fade-through": FadeThrough,
  "view-transition": ViewTransition,
  morph: Morph,
  "motion-path": MotionPath,
  "scale-in": ScaleIn,
  "slide-in": SlideIn,
  pulse: Pulse,
  spin: Spin,
  microinteraction: Microinteraction,
  "reduced-motion": ReducedMotion,
  "gestalt-principles": GestaltPrinciples,
  proximity: Proximity,
  similarity: Similarity,
  "common-region": CommonRegion,
  "uniform-connectedness": UniformConnectedness,
  pragnanz: Pragnanz,
  closure: Closure,
  "figure-ground": FigureGround,
  continuity: Continuity,
  "common-fate": CommonFate,
  symmetry: Symmetry,
  "cognitive-load": CognitiveLoad,
  "working-memory": WorkingMemory,
  "selective-attention": SelectiveAttention,
  "banner-blindness": BannerBlindness,
  "change-blindness": ChangeBlindness,
  "inattentional-blindness": InattentionalBlindness,
  "preattentive-attributes": PreattentiveAttributes,
  "visual-hierarchy": VisualHierarchy,
  "recognition-over-recall": RecognitionOverRecall,
  "serial-position-effect": SerialPositionEffect,
  priming: Priming,
  "mental-model": MentalModel,
  "teslers-law": TeslersLaw,
  "occams-razor": OccamsRazor,
  "pareto-principle": ParetoPrinciple,
  "halo-effect": HaloEffect,
  "endowment-effect": EndowmentEffect,
  "ikea-effect": IkeaEffect,
  "negativity-bias": NegativityBias,
  "availability-heuristic": AvailabilityHeuristic,
  satisficing: Satisficing,
  "reciprocity-principle": ReciprocityPrinciple,
  "authority-principle": AuthorityPrinciple,
  "commitment-consistency": CommitmentConsistency,
  "usability-heuristics": UsabilityHeuristics,
  affordance: Affordance,
  signifier: Signifier,
  discoverability: Discoverability,
  "slips-and-mistakes": SlipsAndMistakes,
  pour: Pour,
  "target-size": TargetSize,
  "color-contrast": ColorContrast,
  "use-of-color": UseOfColor,
  "focus-visible": FocusVisible,
  "dark-pattern": DarkPattern,
  "hard-to-cancel": HardToCancel,
  "visual-interference": VisualInterference,
  nagging: Nagging,
  preselection: Preselection,
  "hidden-costs": HiddenCosts,
  "hidden-subscription": HiddenSubscription,
  "sneak-into-basket": SneakIntoBasket,
  confirmshaming: Confirmshaming,
};
