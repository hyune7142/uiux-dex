#!/usr/bin/env node
// 미리보기 영상 일괄 생성: previews/scenes/<slug>.html × 라이트·다크 → public/previews/<slug>-<모드>.mp4 + 정지 그림 .webp
// 사용: npm run previews              (바뀐 장면만 — 장면·틀·색 토큰의 해시가 previews/rendered.json과 다르거나 결과 파일이 없는 것)
//       npm run previews -- hero      (지정한 장면은 무조건)
//       npm run previews -- --force   (전체)
//       npm run previews -- --mark    (렌더 없이 지금 결과를 최신으로 표시 — 스크립트만 바꿨을 때)
// HyperFrames는 설치하지 않고 고정 버전을 사용 기록 없이 로컬에서만 실행한다(작업 공간 보안 검토 조건).
// 필요: ffmpeg, cwebp (brew install ffmpeg webp)
import { execFileSync } from "node:child_process";
import { createHash } from "node:crypto";
import { copyFileSync, existsSync, mkdirSync, readdirSync, readFileSync, rmSync, statSync, writeFileSync } from "node:fs";

const HF = ["--yes", "hyperframes@0.9.72"];
const env = { ...process.env, HYPERFRAMES_NO_TELEMETRY: "1", DO_NOT_TRACK: "1" };
const FONT = "node_modules/pretendard/dist/web/variable/woff2/PretendardVariable.woff2";
const BUDGET = 200 * 1024;

// 색은 사이트와 같은 원본(globals.css)에서 읽는다
const css = readFileSync("src/app/globals.css", "utf8");
const block = (selector) => {
  const body = css.slice(css.indexOf(selector)).match(/\{([^}]*)\}/)[1];
  return [...body.matchAll(/(--[\w-]+):\s*([^;]+);/g)].map(([, k, v]) => `${k}: ${v};`).join(" ");
};
const themes = { light: block(":root {"), dark: block(':root[data-theme="dark"] {') };

const shell = readFileSync("previews/shell.html", "utf8");
const all = readdirSync("previews/scenes").map((f) => f.replace(/\.html$/, ""));
const args = process.argv.slice(2);
const force = args.includes("--force");
const named = args.filter((a) => !a.startsWith("--"));
for (const s of named) if (!all.includes(s)) throw new Error(`장면 없음: previews/scenes/${s}.html`);

// 증분: 결과에 영향을 주는 입력(틀·색 토큰·장면·이 스크립트)의 해시가 같고 결과 파일이 있으면 건너뛴다
const MANIFEST = "previews/rendered.json";
const manifest = existsSync(MANIFEST) ? JSON.parse(readFileSync(MANIFEST, "utf8")) : {};
const self = readFileSync(new URL(import.meta.url), "utf8");
const hashOf = (slug) =>
  createHash("sha256").update(shell).update(JSON.stringify(themes)).update(self).update(readFileSync(`previews/scenes/${slug}.html`)).digest("hex").slice(0, 16);
const outputsExist = (slug) => ["light", "dark"].every((t) => ["mp4", "webp"].every((x) => existsSync(`public/previews/${slug}-${t}.${x}`)));
if (args.includes("--mark")) {
  writeFileSync(MANIFEST, JSON.stringify(Object.fromEntries(all.filter(outputsExist).sort().map((s) => [s, hashOf(s)])), null, 2) + "\n");
  console.log("지금 결과를 최신으로 표시했습니다");
  process.exit(0);
}
const slugs = force ? all : named.length ? named : all.filter((s) => manifest[s] !== hashOf(s) || !outputsExist(s));
if (!slugs.length) {
  console.log("바뀐 장면 없음 — 렌더할 것이 없습니다 (전체는 --force)");
  process.exit(0);
}
console.log(`렌더할 장면 ${slugs.length}개: ${slugs.join(", ")}`);

mkdirSync("public/previews", { recursive: true });
const report = [];
for (const slug of slugs) {
  const scene = readFileSync(`previews/scenes/${slug}.html`, "utf8");
  // 장면의 <script>는 틀의 타임라인 스크립트 안으로 옮긴다 (HyperFrames 규칙: 만든 곳에서 등록)
  const script = scene.match(/<script>([\s\S]*?)<\/script>/)?.[1] ?? "";
  const markup = scene.replace(/<script>[\s\S]*?<\/script>/, "");
  const poster = markup.match(/data-poster="([\d.]+)"/)?.[1] ?? "2";
  for (const [theme, tokens] of Object.entries(themes)) {
    const started = Date.now();
    const dir = `.previews-build/${slug}-${theme}`;
    rmSync(dir, { recursive: true, force: true });
    mkdirSync(`${dir}/assets/fonts`, { recursive: true });
    copyFileSync(FONT, `${dir}/assets/fonts/pretendard.woff2`);
    // html[data-theme]로 장면이 다크 전용 값(어두운 배경 그림 등)을 고를 수 있다
    writeFileSync(`${dir}/index.html`, shell.replace("<html lang=\"ko\">", `<html lang="ko" data-theme="${theme}">`).replace("/* TOKENS */", tokens).replace("<!-- SCENE -->", markup).replace("/* SCENE_SCRIPT */", script));

    execFileSync("npx", [...HF, "render", dir, "-o", `${dir}/raw.mp4`, "--quiet", "--strict"], { env, stdio: "inherit" });

    const out = `public/previews/${slug}-${theme}`;
    const ff = (...args) => execFileSync("ffmpeg", ["-y", "-loglevel", "error", ...args]);
    ff("-i", `${dir}/raw.mp4`, "-an", "-c:v", "libx264", "-preset", "slow", "-crf", "30", "-pix_fmt", "yuv420p", "-movflags", "+faststart", `${out}.mp4`);
    ff("-ss", poster, "-i", `${dir}/raw.mp4`, "-frames:v", "1", `${dir}/poster.png`);
    execFileSync("cwebp", ["-quiet", "-q", "80", `${dir}/poster.png`, "-o", `${out}.webp`]);

    const kb = (f) => Math.round(statSync(f).size / 1024);
    const size = statSync(`${out}.mp4`).size;
    report.push({ file: `${slug}-${theme}`, mp4KB: kb(`${out}.mp4`), webpKB: kb(`${out}.webp`), sec: Math.round((Date.now() - started) / 1000), ok: size <= BUDGET ? "예" : "초과" });
  }
}
for (const slug of slugs) manifest[slug] = hashOf(slug);
writeFileSync(MANIFEST, JSON.stringify(Object.fromEntries(Object.entries(manifest).sort()), null, 2) + "\n");
console.table(report);
const total = report.reduce((n, r) => n + r.sec, 0);
console.log(`총 ${report.length}편, ${total}초 (편당 평균 ${Math.round(total / report.length)}초)`);
if (report.some((r) => r.ok !== "예")) process.exitCode = 1;
