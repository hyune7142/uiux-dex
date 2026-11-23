import { Explorer } from "@/components/Explorer";
import { categories, terms } from "@/content";

export default function Home() {
  // 카드에 필요한 필드만 브라우저로 보낸다
  const cards = terms.map(({ slug, category, subcategory, nameKo, nameEn, aliases, summary }) => ({
    slug, category, subcategory, nameKo, nameEn, aliases, summary,
  }));
  return (
    <main>
      <div className="mx-auto max-w-[1200px] px-4 pt-6 pb-2 sm:px-6 sm:pt-10">
        <h1 className="text-[30px] leading-9 font-bold tracking-tight">UI 용어 사전</h1>
        <p className="mt-2 max-w-2xl text-ink-muted">
          헷갈리는 UI 이름을 직접 만져 보며 확인하고, AI에게 정확하게 말하는 문장까지 가져가세요.
        </p>
      </div>
      <Explorer terms={cards} categories={categories} />
    </main>
  );
}
