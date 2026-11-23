import type { ComponentType } from "react";
import FadeUp from "./FadeUp";
import Hero from "./Hero";
import ModalVsBottomSheet from "./ModalVsBottomSheet";
import ToastVsSnackbar from "./ToastVsSnackbar";
import ToggleVsCheckbox from "./ToggleVsCheckbox";

// 항목 slug → 조작 UI. 새 항목은 여기에 한 줄 추가한다.
export const demos: Record<string, ComponentType> = {
  "toggle-vs-checkbox": ToggleVsCheckbox,
  "toast-vs-snackbar": ToastVsSnackbar,
  "modal-vs-bottom-sheet": ModalVsBottomSheet,
  hero: Hero,
  "fade-up": FadeUp,
};
