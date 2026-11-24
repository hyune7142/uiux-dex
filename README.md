# UI · UX Glossary (UI · UX 용어 사전)

프론트엔드 개발자와 디자이너가 같은 말로 이야기하도록, 웹 UI 요소의 이름·뜻·쓰임을 실제로 만져 보는 예제와 함께 모은 UI 백과사전.

설계: `docs/03-tech-spec.md` · 화면 규칙: `DESIGN.md` · 결정 기록: `docs/adr/`

## 시작하기

Node 22 이상.

```sh
npm install
npm run dev                          # 개발 서버 http://localhost:3000
npm run build && npx next start -p 3780   # 운영 모드로 확인
```

환경 변수: `SITE_URL` — llms.txt·마크다운에 들어갈 사이트 주소 (기본 `http://localhost:3780`).

## 시험

```sh
npm test                 # 단위 시험 (Vitest: 데이터 검증·검색·마크다운)
npm run build && npm run test:e2e   # 화면 시험 (Playwright, 운영 빌드를 3790에 띄워 시험)
npm run lint             # 코드 규칙 검사
npm run typecheck        # 타입 검사
```

처음 한 번 `npx playwright install chromium`이 필요하다.

## 항목 추가

1. `src/content/terms/<slug>.ts` (형식은 `src/content/schema.ts`, 항목 하나 = 용어 하나) → `src/content/index.ts`에 한 줄
   헷갈리는 항목을 slug로 연결하면 상대 항목에도 되돌아가는 연결을 넣어야 빌드가 통과한다
2. 조작 UI `src/demos/<Name>.tsx` → `src/demos/index.ts`에 한 줄
3. 미리보기 장면 `previews/scenes/<slug>.html` → `npm run previews -- <slug>`

## 미리보기 영상 만들기

```sh
npm run previews              # 전체 (라이트·다크)
npm run previews -- hero      # 일부
```

HyperFrames를 설치하지 않고 고정 버전(`npx hyperframes@0.9.72`)을 사용 기록 없이 로컬에서만 실행한다.
ffmpeg와 cwebp가 필요하다(`brew install ffmpeg webp`). 결과는 `public/previews/`.

## 글꼴·출처

- Pretendard (SIL OFL 1.1)
- 항목 설명의 근거는 각 상세 화면 "출처"에 있다 (WAI-ARIA APG, Material Design, MDN, WCAG 등).
