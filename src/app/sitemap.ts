import type { MetadataRoute } from "next";
import { termPath, terms } from "@/content";
import { categoryPages } from "@/content/category-pages";
import { comparePairs, comparePath } from "@/content/compare";
import { SITE_URL } from "@/lib/site";

// 정규 주소만 넣는다: 첫 화면 + 분류 페이지 + 바이브 코딩 안내 + 항목 상세 + 나란히 비교(목록·쌍). 거르기 주소(?c=)는 첫 화면과 같은 페이지라 빼고,
// /md·/llms.txt는 같은 내용의 AI용 사본이라 뺀다.
// lastModified는 항목별 실제 수정 시각을 모르므로 넣지 않는다(Google은 정확할 때만 쓰고, 빌드 시각은 정확하지 않다).
export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: `${SITE_URL}/` },
    ...categoryPages.map((p) => ({ url: `${SITE_URL}${p.path}` })),
    { url: `${SITE_URL}/vibe-coding` },
    ...terms.map((t) => ({ url: `${SITE_URL}${termPath(t)}` })),
    { url: `${SITE_URL}/compare` },
    ...comparePairs.map((p) => ({ url: `${SITE_URL}${comparePath(p)}` })),
  ];
}
