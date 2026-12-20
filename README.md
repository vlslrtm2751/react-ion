# react-ion

React 인터랙션과 애니메이션 실험을 주기율표 형태로 모으는 학습 프로젝트입니다.
각 원소는 하나의 독립적인 실험 페이지이며, 처음에는 Tr 원소만 구현되어 있습니다.

## 실행 방법

패키지 매니저는 pnpm입니다 (`package.json`의 `packageManager` 참고).

```bash
pnpm install
pnpm dev
```

프로덕션 빌드와 미리보기는 다음 명령을 사용합니다.

```bash
pnpm build
pnpm preview
```

커밋 전에는 아래 세 가지가 통과하는지 확인합니다. CI도 같은 순서로 돌립니다.

```bash
pnpm lint
pnpm test --run
pnpm build
```

GitHub Pages 배포 주소는 `/react-ion/`을 기준으로 설정되어 있습니다.

## 새 원소 추가하기

1. `src/elements/` 아래에 원소 기호와 같은 폴더를 만듭니다. 예: `src/elements/Sx/`
2. 해당 폴더에 실험 컴포넌트를 `index.tsx`로 추가합니다.
3. 같은 폴더에 `meta.ts`를 만들고 기호, 이름, 번호, period/group, 카테고리, concepts와 `done` 상태를 정의합니다.
4. `meta.ts`의 `load` 함수에서 `() => import('./index')`를 사용해 컴포넌트를 동적으로 로드합니다.
5. `src/registry.ts`의 원소 배열에 새 메타데이터를 추가합니다.
6. 개발 서버에서 테이블과 `/e/<symbol>` 해시 라우트를 확인한 뒤 빌드합니다.

계획된 원소는 구현 전까지 주기율표에서 희미하게 표시되며 클릭할 수 없습니다.
