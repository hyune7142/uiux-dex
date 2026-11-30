import { termPath } from "@/content";
import { getTermEn, termsEn } from "@/content/en";
import { localePath } from "@/lib/i18n";
import { termMarkdown } from "@/lib/markdown";
import { SITE_URL } from "@/lib/site";

export function generateStaticParams() {
  return termsEn.map((t) => ({ file: `${t.slug}.md` }));
}

export async function GET(_req: Request, { params }: RouteContext<"/en/md/[file]">) {
  const { file } = await params;
  const term = getTermEn(file.replace(/\.md$/, ""));
  if (!term) return new Response("Not Found", { status: 404 });
  return new Response(termMarkdown(term, SITE_URL, "en"), {
    // 영어 HTML 상세가 정규 주소 (한국어 /md와 같은 방식)
    headers: { "content-type": "text/markdown; charset=utf-8", link: `<${SITE_URL}${localePath("en", termPath(term))}>; rel="canonical"` },
  });
}
