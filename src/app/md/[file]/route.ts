import { getTerm, termPath, terms } from "@/content";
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
    // 같은 내용의 HTML 상세가 정규 주소 — 검색 결과에 마크다운 사본이 따로 잡히지 않게(Google 중복 URL 문서의 HTTP 헤더 방식)
    headers: { "content-type": "text/markdown; charset=utf-8", link: `<${SITE_URL}${termPath(term)}>; rel="canonical"` },
  });
}
