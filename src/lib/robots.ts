import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/site";

// 이 사전은 사람과 AI 모두에게 정확한 용어를 전하는 게 목적이라 검색·답변용 수집기는 모두 허용한다.
// '*'만으로도 모두 허용이지만, AI 검색·답변용(OAI-SearchBot·ChatGPT-User·Claude-SearchBot·Claude-User·
// PerplexityBot·Perplexity-User)도 막지 않는다는 뜻을 이름으로 밝혀 둔다.
// 학습용 수집기는 막는다(2026-12-11 대장님 결정): 버셀 무료 한도(미리 만든 페이지 읽기 1M/30일)가 96%까지 찼고,
// 사람 방문보다 수집기 요청이 훨씬 많았다. 각 이름은 회사 공식 문서 기준(docs/03-tech-spec.md "SEO·GEO").
const AI_SEARCH_BOTS = [
  "OAI-SearchBot",
  "ChatGPT-User",
  "Claude-SearchBot",
  "Claude-User",
  "PerplexityBot",
  "Perplexity-User",
];
const AI_TRAINING_BOTS = [
  "GPTBot",
  "ClaudeBot",
  "Google-Extended",
  "Applebot-Extended",
  "CCBot",
  "Bytespider",
  "meta-externalagent",
];

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      { userAgent: "*", allow: "/" },
      { userAgent: AI_SEARCH_BOTS, allow: "/" },
      { userAgent: AI_TRAINING_BOTS, disallow: "/" },
    ],
    sitemap: `${SITE_URL}/sitemap.xml`,
  };
}

// sitemap과 같은 이유로 라우트 핸들러가 이 글을 내보낸다.
export function robotsTxt(): string {
  const r = robots();
  const blocks = [r.rules].flat().map((x) => [...[x.userAgent].flat().map((u) => `User-Agent: ${u}`), (x.disallow ? `Disallow: ${x.disallow}` : `Allow: ${x.allow}`)].join("\n"));
  return `${blocks.join("\n\n")}\n\nSitemap: ${r.sitemap}\n`;
}
