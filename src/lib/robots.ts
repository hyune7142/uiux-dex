import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/site";

// 이 사전은 사람과 AI 모두에게 정확한 용어를 전하는 게 목적이라 모든 수집기를 허용한다.
// '*'만으로도 모두 허용이지만, AI 검색·답변용(OAI-SearchBot·ChatGPT-User·Claude-SearchBot·Claude-User·
// PerplexityBot·Perplexity-User)과 학습·그라운딩용(GPTBot·ClaudeBot·Google-Extended)도 막지 않는다는 뜻을
// 이름으로 밝혀 둔다. 각 이름은 회사 공식 문서 기준(docs/03-tech-spec.md "SEO·GEO").
const AI_BOTS = [
  "OAI-SearchBot",
  "ChatGPT-User",
  "GPTBot",
  "Claude-SearchBot",
  "Claude-User",
  "ClaudeBot",
  "PerplexityBot",
  "Perplexity-User",
  "Google-Extended",
];

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      { userAgent: "*", allow: "/" },
      { userAgent: AI_BOTS, allow: "/" },
    ],
    sitemap: `${SITE_URL}/sitemap.xml`,
  };
}

// sitemap과 같은 이유로 라우트 핸들러가 이 글을 내보낸다.
export function robotsTxt(): string {
  const r = robots();
  const blocks = [r.rules].flat().map((x) => [...[x.userAgent].flat().map((u) => `User-Agent: ${u}`), `Allow: ${x.allow}`].join("\n"));
  return `${blocks.join("\n\n")}\n\nSitemap: ${r.sitemap}\n`;
}
