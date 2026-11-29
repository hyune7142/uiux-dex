import { describe, expect, it } from "vitest";
import { SITE_URL } from "@/lib/site";
import { GET } from "./route";

const get = (file: string) => GET(new Request(`${SITE_URL}/md/${file}`), { params: Promise.resolve({ file }) });

describe("/md/<항목>.md", () => {
  it("HTML 상세를 정규 주소로 알리는 Link 헤더", async () => {
    const res = await get("toggle.md");
    expect(res.status).toBe(200);
    expect(res.headers.get("content-type")).toBe("text/markdown; charset=utf-8");
    expect(res.headers.get("link")).toBe(`<${SITE_URL}/components/toggle>; rel="canonical"`);
  });

  it("없는 항목은 404, 헤더 없음", async () => {
    const res = await get("nope.md");
    expect(res.status).toBe(404);
    expect(res.headers.get("link")).toBeNull();
  });
});
