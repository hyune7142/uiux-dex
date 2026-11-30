import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { CategoryView, categoryMetadata } from "@/components/CategoryView";
import { NavShell } from "@/components/NavShell";
import { TermDetail } from "@/components/TermDetail";
import { termPath } from "@/content";
import { categoryPagesEn, getCategoryPage } from "@/content/category-pages";
import { getTermEn, termsEn } from "@/content/en";
import { dict } from "@/lib/dict";
import { localePath } from "@/lib/i18n";
import { alternatesFor, baseOpenGraphEn, jsonLdString, shortDescription, termJsonLd } from "@/lib/seo";
import { SITE_URL } from "@/lib/site";

// 영어 항목 상세(/en/<c>/<slug>)와 영어 작은 분류 페이지(/en/<c>/<s>). 영어판이 있는 항목만 만들고, 나머지는 404(ADR 0003).
export function generateStaticParams() {
  return [
    ...termsEn.map((t) => ({ category: t.category, slug: t.slug })),
    ...categoryPagesEn.filter((p) => p.sub).map((p) => ({ category: p.cat.slug, slug: p.sub!.slug })),
  ];
}

const subPage = async (params: PageProps<"/en/[category]/[slug]">["params"]) => {
  const { category, slug } = await params;
  return getCategoryPage(category, slug, "en");
};

async function load(params: PageProps<"/en/[category]/[slug]">["params"]) {
  const { category, slug } = await params;
  const term = getTermEn(slug);
  if (!term || term.category !== category) notFound();
  return term;
}

export async function generateMetadata({ params }: PageProps<"/en/[category]/[slug]">): Promise<Metadata> {
  const sub = await subPage(params);
  if (sub) return categoryMetadata(sub, "en");
  const t = await load(params);
  const path = localePath("en", termPath(t));
  return {
    title: `${t.nameEn}: Meaning and Examples`,
    description: shortDescription(t.summary),
    alternates: { ...alternatesFor(termPath(t), "en", true), types: { "text/markdown": `/en/md/${t.slug}.md` } },
    openGraph: { ...baseOpenGraphEn, type: "article", url: path },
  };
}

export default async function EnTermPage({ params }: PageProps<"/en/[category]/[slug]">) {
  const sub = await subPage(params);
  if (sub) return <CategoryView page={sub} siblings={categoryPagesEn.filter((x) => x.sub && x.cat.slug === sub.cat.slug)} locale="en" />;
  const term = await load(params);
  return (
    <main>
      <NavShell open={term.category} locale="en">
        <div className="mx-auto max-w-3xl pt-4 lg:mx-0">
          <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLdString(termJsonLd(term, SITE_URL, "en")) }} />
          <Link href="/en?c=all" className="text-sm font-semibold text-accent underline-offset-4 hover:underline">
            {dict("en").term.backToAll}
          </Link>
          <div className="mt-4 rounded-[20px] bg-surface px-5 pt-6 pb-10 sm:px-10 sm:pt-10">
            <TermDetail term={term} variant="page" locale="en" />
          </div>
        </div>
      </NavShell>
    </main>
  );
}
