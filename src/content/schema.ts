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
    summary: text,
    usage: z.array(text).min(1),
    confusions: z
      .array(
        z.object({
          term: text,
          // 같은 사전 안의 항목이면 slug로 연결 (아직 없는 항목은 비워 둔다)
          slug: slug.optional(),
          diff: text,
        }),
      )
      .min(1),
    prompts: z.object({
      ko: text,
      en: text,
      wrong: z.array(z.object({ text, why: text })).min(1),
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

export const categorySchema = z.object({
  slug,
  nameKo: text,
  nameEn: text,
  subcategories: z.array(z.object({ slug, nameKo: text, nameEn: text })).min(1),
});

export type Category = z.infer<typeof categorySchema>;
