import { sitemapXml } from "@/lib/sitemap";

export function GET() {
  return new Response(sitemapXml(), { headers: { "content-type": "application/xml" } });
}
