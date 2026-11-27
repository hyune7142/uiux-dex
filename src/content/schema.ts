import { z } from "zod";

// 항목 하나(= 파일 하나)의 형식. 기여자가 잘못 쓰면 빌드와 단위 시험에서 바로 멈춘다.
const text = z.string().trim().min(1);
const slug = z.string().regex(/^[a-z0-9]+(-[a-z0-9]+)*$/, "slug는 소문자·숫자·하이픈만");

export const termSchema = z
  .object({
    slug,
    nameKo: text,
    nameEn: text,
    category: slug,
    subcategory: slug,
    aliases: z.array(text).min(1),
    // 나란히 비교할 때 쓰는 핵심 한마디
    tagline: z.string().trim().min(1).max(40),
    summary: text,
    // 선택: 상위-하위 관계 도식 (예: 다이얼로그 ⊃ 모달 / 모달리스)
    kinds: z
      .object({ parent: text, children: z.array(z.object({ name: text, note: text }).strict()).min(2) })
      .strict()
      .optional(),
    // 선택: 한눈에 비교하는 표 (첫 칸은 구분 이름)
    table: z
      .object({ head: z.array(text).min(2), rows: z.array(z.array(text)).min(1) })
      .strict()
      .refine((t) => t.rows.every((r) => r.length === t.head.length), "표의 칸 수가 머리줄과 다름")
      .optional(),
    usage: z.array(text).min(1),
    // 헷갈릴 수 있는 UI: 사전에 있는 항목은 slug로 연결(양방향 필수), 아직 없는 항목만 term(이름)으로 적는다
    confusables: z
      .array(
        z
          .object({ slug: slug.optional(), term: text.optional(), diff: text })
          .strict()
          .refine((c) => !!c.slug !== !!c.term, "slug와 term 중 하나만"),
      )
      .min(1),
    prompts: z.object({
      ko: text,
      en: text,
      // slug: 이렇게 말하면 대신 나오는 항목
      wrong: z.array(z.object({ text, why: text, slug: slug.optional() }).strict()).min(1),
    }),
    anatomy: z.object({
      markup: z.array(text).min(1),
      aria: z.array(text).min(1),
      keyboard: z.array(text).min(1),
    }),
    sources: z.array(z.object({ title: text, url: z.url({ protocol: /^https$/ }) })).min(1),
  })
  .strict();

export type Term = z.infer<typeof termSchema>;

// 라이브러리 이름 대조 한 줄 (T-14, 데이터는 libraries.ts). 이름은 코드 표기 그대로.
export const libraryRefSchema = z
  .object({
    slug,
    lib: z.enum(["shadcn", "radix", "mui", "antd", "swiftui", "compose"]),
    name: text,
    url: z.url({ protocol: /^https$/ }),
    // same 같음 · variant 다른 컴포넌트의 속성·조합으로 · partial 일부 기능만 · homonym 이름 같고 뜻 다름
    verdict: z.enum(["same", "variant", "partial", "homonym"]),
    note: text.optional(),
    see: slug.optional(),
  })
  .strict()
  .refine((r) => r.verdict !== "homonym" || !!r.note, "'이름 같고 뜻 다름'은 차이(note)가 필요")
  .refine((r) => !r.see || r.verdict === "homonym", "see는 '이름 같고 뜻 다름'에만");

export type LibraryRef = z.infer<typeof libraryRefSchema>;

export const categorySchema = z.object({
  slug,
  nameKo: text,
  nameEn: text,
  subcategories: z.array(z.object({ slug, nameKo: text, nameEn: text })).min(1),
});

export type Category = z.infer<typeof categorySchema>;
