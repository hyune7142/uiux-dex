import { llmsTxt } from "@/lib/markdown";
import { SITE_URL } from "@/lib/site";

export function GET() {
  return new Response(llmsTxt(SITE_URL, "en"), { headers: { "content-type": "text/plain; charset=utf-8" } });
}
