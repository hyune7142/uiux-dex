import { categories } from "./categories";
import { categorySchema, termSchema, type Term } from "./schema";
import fadeUp from "./terms/fade-up";
import hero from "./terms/hero";
import modalVsBottomSheet from "./terms/modal-vs-bottom-sheet";
import toastVsSnackbar from "./terms/toast-vs-snackbar";
import toggleVsCheckbox from "./terms/toggle-vs-checkbox";

// 새 항목은 terms/에 파일을 만들고 여기에 한 줄 추가한다.
const raw: Term[] = [toggleVsCheckbox, toastVsSnackbar, modalVsBottomSheet, hero, fadeUp];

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
  for (const t of terms) {
    for (const c of t.confusions) {
      if (c.slug && !slugs.has(c.slug)) throw new Error(`${t.slug}: 연결한 항목 ${c.slug}이(가) 없음`);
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
