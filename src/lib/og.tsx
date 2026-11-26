import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";
import { SITE_NAME } from "./seo";

export const ogSize = { width: 1200, height: 630 };

// 저장소에 설치된 Pretendard(otf)를 직접 읽는다 — 외부 글꼴 요청 없음.
// 모듈을 읽을 때 한 번만 읽는다: 그리는 도중 파일을 읽으면 cacheComponents가 그 이미지를 빌드 때 만들지 않고 요청 때로 미룬다.
const dir = join(process.cwd(), "node_modules/pretendard/dist/public/static");
const [bold, medium] = await Promise.all([
  readFile(join(dir, "Pretendard-Bold.otf")),
  readFile(join(dir, "Pretendard-Medium.otf")),
]);

/** 공유 카드(라이트, DESIGN.md 색): 위 작은 글(분류), 큰 제목, 영문/설명, 아래 사이트 이름. */
export function ogCard({ eyebrow, title, subtitle }: { eyebrow: string; title: string; subtitle: string }) {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          padding: 48,
          background: "#f5f5f7",
          fontFamily: "Pretendard",
        }}
      >
        <div
          style={{
            flex: 1,
            display: "flex",
            flexDirection: "column",
            justifyContent: "space-between",
            padding: "56px 64px",
            background: "#ffffff",
            border: "2px solid #e2e2e7",
            borderRadius: 40,
          }}
        >
          <div style={{ display: "flex", flexDirection: "column" }}>
            <div style={{ fontSize: 30, fontWeight: 500, color: "#5f5f66" }}>{eyebrow}</div>
            <div
              style={{
                marginTop: 20,
                fontSize: 84,
                lineHeight: 1.15,
                fontWeight: 700,
                letterSpacing: "-0.02em",
                color: "#1d1d1f",
                wordBreak: "keep-all",
              }}
            >
              {title}
            </div>
            <div style={{ marginTop: 16, fontSize: 38, fontWeight: 500, color: "#5f5f66" }}>{subtitle}</div>
          </div>
          <div style={{ display: "flex", alignItems: "center", fontSize: 32, fontWeight: 700, color: "#1d1d1f" }}>
            <div style={{ width: 16, height: 16, borderRadius: 8, background: "#0066cc", marginRight: 16 }} />
            {SITE_NAME}
          </div>
        </div>
      </div>
    ),
    {
      ...ogSize,
      fonts: [
        { name: "Pretendard", data: bold, weight: 700, style: "normal" },
        { name: "Pretendard", data: medium, weight: 500, style: "normal" },
      ],
    },
  );
}
