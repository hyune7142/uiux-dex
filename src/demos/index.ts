import type { ComponentType } from "react";
import BottomSheet from "./BottomSheet";
import Checkbox from "./Checkbox";
import FadeUp from "./FadeUp";
import Hero from "./Hero";
import Modal from "./Modal";
import Snackbar from "./Snackbar";
import Toast from "./Toast";
import Toggle from "./Toggle";

// 항목 slug → 조작 UI. 새 항목은 여기에 한 줄 추가한다.
export const demos: Record<string, ComponentType> = {
  toggle: Toggle,
  checkbox: Checkbox,
  toast: Toast,
  snackbar: Snackbar,
  modal: Modal,
  "bottom-sheet": BottomSheet,
  hero: Hero,
  "fade-up": FadeUp,
};
