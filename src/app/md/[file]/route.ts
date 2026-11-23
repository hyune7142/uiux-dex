import { getTerm, terms } from "@/content";
import { termMarkdown } from "@/lib/markdown";
import { SITE_URL } from "@/lib/site";

export function generateStaticParams() {
  return terms.map((t) => ({ file: `${t.slug}.md` }));
}

export async function GET(_req: Request, { params }: RouteContext<"/md/[file]">) {
  const { file } = await params;
  const term = getTerm(file.replace(/\.md$/, ""));
  if (!term) return new Response("Not Found", { status: 404 });
  return new Response(termMarkdown(term, SITE_URL), {
    headers: { "content-type": "text/markdown; charset=utf-8" },
  });
}
