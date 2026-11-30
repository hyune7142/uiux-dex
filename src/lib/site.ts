// 운영 주소는 배포 때 SITE_URL 환경 변수로 준다 (llms.txt·마크다운의 절대 주소에 쓰임).
// SITE_URL이 없으면: 운영 배포는 연결한 도메인(uiuxdex.com, 2026-11-25), 미리보기 배포는 버셀이 넣어 주는
// 운영 도메인(VERCEL_PROJECT_PRODUCTION_URL, https 빠진 값), 로컬은 3780.
const PRODUCTION_DOMAIN = "https://uiuxdex.com";
const vercelProd = process.env.VERCEL_PROJECT_PRODUCTION_URL;
export const SITE_URL = (
  process.env.SITE_URL ??
  (process.env.VERCEL_ENV === "production"
    ? PRODUCTION_DOMAIN
    : vercelProd
      ? `https://${vercelProd}`
      : "http://localhost:3780")
).replace(/\/$/, "");

// 만든 사람 (바닥글·llms.txt)
export const AUTHOR = {
  name: "Hyune91",
  github: "https://github.com/hyune7142/uiux-dex",
};
