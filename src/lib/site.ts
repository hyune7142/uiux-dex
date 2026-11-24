// 운영 주소는 배포 때 SITE_URL 환경 변수로 준다 (llms.txt·마크다운의 절대 주소에 쓰임).
// SITE_URL이 없으면 버셀이 배포 때 넣어 주는 운영 도메인(VERCEL_PROJECT_PRODUCTION_URL, https 빠진 값)을 쓴다.
const vercelProd = process.env.VERCEL_PROJECT_PRODUCTION_URL;
export const SITE_URL = (
  process.env.SITE_URL ?? (vercelProd ? `https://${vercelProd}` : "http://localhost:3780")
).replace(/\/$/, "");

// 만든 사람 (바닥글·llms.txt)
export const AUTHOR = {
  name: "Hyune91",
  github: "https://github.com/hyune7142",
};
