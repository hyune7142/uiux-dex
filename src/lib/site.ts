// 운영 주소는 배포 때 SITE_URL 환경 변수로 준다 (llms.txt·마크다운의 절대 주소에 쓰임).
export const SITE_URL = (process.env.SITE_URL ?? "http://localhost:3780").replace(/\/$/, "");

// 만든 사람 (바닥글·llms.txt)
export const AUTHOR = {
  name: "이정현 (JeongHyeon)",
  portfolio: "https://jeonghyeonportfolio.vercel.app",
  github: "https://github.com/hyune7142",
};
