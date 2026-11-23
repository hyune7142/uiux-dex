import type { ComponentType } from "react";
import Accordion from "./Accordion";
import { KebabMenu, MeatballMenu, MenuButton } from "./ActionMenu";
import Alert from "./Alert";
import Banner from "./Banner";
import BottomSheet from "./BottomSheet";
import BottomTabBar from "./BottomTabBar";
import Carousel from "./Carousel";
import Checkbox from "./Checkbox";
import Combobox from "./Combobox";
import Dialog from "./Dialog";
import Drawer from "./Drawer";
import Dropdown from "./Dropdown";
import { FadeIn, FadeUp, SlideUp, Stagger } from "./Enter";
import HamburgerMenu from "./HamburgerMenu";
import Header from "./Header";
import Hero from "./Hero";
import Modal from "./Modal";
import Popover from "./Popover";
import Popup from "./Popup";
import RadioButton from "./RadioButton";
import SegmentedControl from "./SegmentedControl";
import Snackbar from "./Snackbar";
import StickyHeader from "./StickyHeader";
import Tabs from "./Tabs";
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
};
