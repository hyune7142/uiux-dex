import type { ComponentType } from "react";
import Accordion from "./Accordion";
import Badge from "./Badge";
import Breadcrumb from "./Breadcrumb";
import Chip from "./Chip";
import Coachmark from "./Coachmark";
import Confirm from "./Confirm";
import DateInput from "./DateInput";
import { SplitScreen, ZigzagLayout, ZPattern } from "./Layouts";
import Picker from "./Picker";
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
import { CountUp, EaseIn, EaseOut, FadeIn, FadeUp, Marquee, SlideUp, Stagger, TypingEffect } from "./Enter";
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
};
