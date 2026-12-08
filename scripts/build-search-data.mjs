#!/usr/bin/env node
// 검색 데이터 생성: 별칭·요약·라이브러리 이름을 public/search/<언어>.json 로 뽑는다(깃에는 올리지 않음, 배포용 묶음을 만들 때마다 새로 생성).
// 첫 화면·나란히 비교 목록은 이 파일을 검색할 때 브라우저가 한 번 받아 쓴다. public 정적 파일이라 페이지 캐시 읽기에 잡히지 않는다.
// 형식: { [slug]: [별칭[], 요약, 라이브러리 이름[]] } — src/lib/useSearchData.ts의 SearchData
import { mkdirSync, writeFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { createJiti } from "jiti";

const root = new URL("../", import.meta.url);
const jiti = createJiti(import.meta.url, { alias: { "@": fileURLToPath(new URL("src", root)) } });
const { librarySearchNames, terms } = await jiti.import("../src/content/index.ts");
const { termsEn } = await jiti.import("../src/content/en.ts");

const out = new URL("public/search/", root);
mkdirSync(out, { recursive: true });
for (const [locale, list] of [["ko", terms], ["en", termsEn]]) {
  const data = Object.fromEntries(list.map((t) => [t.slug, [t.aliases, t.summary, librarySearchNames(t.slug)]]));
  writeFileSync(new URL(`${locale}.json`, out), JSON.stringify(data));
  console.log(`search/${locale}.json: ${list.length}개`);
}
