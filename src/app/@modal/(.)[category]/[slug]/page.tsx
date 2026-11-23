import { notFound } from "next/navigation";
import { TermDetail } from "@/components/TermDetail";
import { TermModal } from "@/components/TermModal";
import { getTerm, terms } from "@/content";

export function generateStaticParams() {
  return terms.map((t) => ({ category: t.category, slug: t.slug }));
}

export default async function TermModalPage({ params }: PageProps<"/[category]/[slug]">) {
  const { category, slug } = await params;
  const term = getTerm(slug);
  if (!term || term.category !== category) notFound();
  return (
    <TermModal key={slug} slug={slug}>
      <TermDetail term={term} variant="modal" />
    </TermModal>
  );
}
