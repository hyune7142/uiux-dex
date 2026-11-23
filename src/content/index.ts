import { categories } from "./categories";
import { categorySchema, termSchema, type Term } from "./schema";
import accordion from "./terms/accordion";
import alert from "./terms/alert";
import banner from "./terms/banner";
import bottomSheet from "./terms/bottom-sheet";
import bottomTabBar from "./terms/bottom-tab-bar";
import carousel from "./terms/carousel";
import checkbox from "./terms/checkbox";
import combobox from "./terms/combobox";
import dialog from "./terms/dialog";
import drawer from "./terms/drawer";
import dropdown from "./terms/dropdown";
import fadeIn from "./terms/fade-in";
import fadeUp from "./terms/fade-up";
import hamburgerMenu from "./terms/hamburger-menu";
import header from "./terms/header";
import hero from "./terms/hero";
import kebabMenu from "./terms/kebab-menu";
import meatballMenu from "./terms/meatball-menu";
import menuButton from "./terms/menu-button";
import modal from "./terms/modal";
import popover from "./terms/popover";
import popup from "./terms/popup";
import radioButton from "./terms/radio-button";
import segmentedControl from "./terms/segmented-control";
import slideUp from "./terms/slide-up";
import snackbar from "./terms/snackbar";
import stagger from "./terms/stagger";
import stickyHeader from "./terms/sticky-header";
import tabs from "./terms/tabs";
import toast from "./terms/toast";
import toggle from "./terms/toggle";
import tooltip from "./terms/tooltip";

// 새 항목은 terms/에 파일을 만들고 여기에 한 줄 추가한다.
const raw: Term[] = [
  toggle,
  checkbox,
  radioButton,
  dropdown,
  combobox,
  segmentedControl,
  tabs,
  hamburgerMenu,
  bottomTabBar,
  drawer,
  toast,
  snackbar,
  banner,
  dialog,
  modal,
  alert,
  bottomSheet,
  popup,
  popover,
  tooltip,
  menuButton,
  kebabMenu,
  meatballMenu,
  carousel,
  accordion,
  header,
  stickyHeader,
  hero,
  fadeUp,
  fadeIn,
  slideUp,
  stagger,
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

export const getTerm = (slug: string) => terms.find((t) => t.slug === slug);

export const subcategoryOf = (t: Term) =>
  categories.find((c) => c.slug === t.category)!.subcategories.find((s) => s.slug === t.subcategory)!;

export const categoryOf = (t: Term) => categories.find((c) => c.slug === t.category)!;

export const termPath = (t: Pick<Term, "category" | "slug">) => `/${t.category}/${t.slug}`;
