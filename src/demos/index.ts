import type { ComponentType } from "react";
import Alert from "./Alert";
import Banner from "./Banner";
import BottomSheet from "./BottomSheet";
import Carousel from "./Carousel";
import Checkbox from "./Checkbox";
import Dialog from "./Dialog";
import Drawer from "./Drawer";
import { FadeIn, FadeUp, SlideUp, Stagger } from "./Enter";
import Header from "./Header";
import Hero from "./Hero";
import Modal from "./Modal";
import Popover from "./Popover";
import Popup from "./Popup";
import RadioButton from "./RadioButton";
import SegmentedControl from "./SegmentedControl";
import Snackbar from "./Snackbar";
import Toast from "./Toast";
import Toggle from "./Toggle";

// 항목 slug → 조작 UI. 새 항목은 여기에 한 줄 추가한다.
export const demos: Record<string, ComponentType> = {
  toggle: Toggle,
  checkbox: Checkbox,
  "radio-button": RadioButton,
  "segmented-control": SegmentedControl,
  drawer: Drawer,
  toast: Toast,
  snackbar: Snackbar,
  banner: Banner,
  dialog: Dialog,
  modal: Modal,
  alert: Alert,
  "bottom-sheet": BottomSheet,
  popup: Popup,
  popover: Popover,
  carousel: Carousel,
  header: Header,
  hero: Hero,
  "fade-up": FadeUp,
  "fade-in": FadeIn,
  "slide-up": SlideUp,
  stagger: Stagger,
};
