# react-ion

React 인터랙션·애니메이션을 원소처럼 하나씩 발견해 가는 주기율표 웹앱. 학습용 프로젝트.
설계 문서: `docs/DESIGN.md` — 작업 전에 먼저 읽는다.

## 명령어

- `pnpm dev` / `pnpm build` / `pnpm preview`
- `pnpm lint` / `pnpm test --run` / `pnpm format`

## 구조 요약

- `src/elements/catalog.ts`: 원소 메타데이터의 유일한 출처 (번호, 위치, 개념, 체크리스트)
- `src/elements/<Symbol>/index.tsx`: 실험 본문. 폴더가 생기면 자동으로 "발견" 처리된다
- `src/registry.ts`: catalog + `import.meta.glob`으로 `ElementEntry[]` 생성
- `src/stores/`: Zustand 스토어. persist 키는 `react-ion:` 접두사
- `src/styles/tokens.css`: 색·폰트·반경·모션 변수

## 규칙

- 학습 프로젝트다. 사용자가 직접 요청하지 않으면 원소 실험 본문과 스토어 로직을 대신 작성하지 않는다. 그 대신 힌트, 리뷰, 인프라 작업을 한다 (DESIGN.md 15장).
- 원소 폴더끼리 import하지 않는다. 공유가 필요하면 `src/hooks` 또는 `src/lib`로 옮긴다.
- 매 프레임 바뀌는 값은 state가 아니라 ref, motion value, CSS 변수에 둔다.
- 렌더 중에 `ref.current`를 읽거나 쓰지 않는다 (eslint-plugin-react-hooks 7).
- 모든 애니메이션 시간은 `useMotionSettings()` 또는 `--motion-scale`을 거친다. reduced-motion을 항상 처리한다.
- 스타일은 CSS Modules + 토큰 변수. 색을 하드코딩하지 않는다.
- Prettier 설정을 따른다: 세미콜론 없음, 작은따옴표.
- 원소 1개 = 브랜치 1개 = PR 1개. 제목은 Conventional Commits (`feat(Sp): ...`, `chore: ...`).
- 작업을 마치기 전에 `pnpm lint && pnpm test --run && pnpm build` 통과를 확인한다.
