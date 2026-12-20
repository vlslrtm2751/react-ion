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

원소의 `status`는 손으로 적지 않습니다. `src/elements/<기호>/index.tsx`가
존재하면 `src/registry.ts`가 `import.meta.glob`으로 찾아 자동으로 "발견"
처리합니다. `registry.ts`는 고치지 않습니다.

1. `src/elements/catalog.ts`에 그 원소가 있는지 확인합니다. 없으면 번호,
   위치(period/group), 개념, 체크리스트를 추가합니다. 원소 메타데이터는 이
   파일 하나가 유일한 출처입니다.
2. `src/elements/<기호>/index.tsx`를 만들고 실험 컴포넌트를 default로
   내보냅니다. 이 순간 주기율표에 불이 들어옵니다.
3. 직접 구현 버전을 먼저 만듭니다.
4. 라이브러리 버전을 만들고 모드 탭으로 비교합니다
   (`catalog.ts`의 `approach.library`가 있는 원소만).
5. 순수 로직은 별도 파일로 빼고 테스트를 붙입니다.
6. 모션 속도 설정·reduced-motion·키보드 대안을 연결합니다.
7. `pnpm lint && pnpm test --run && pnpm build`를 확인하고 PR을 엽니다.

스타일은 CSS Modules와 `src/styles/tokens.css`의 변수만 씁니다. 색을
하드코딩하지 않고, 애니메이션 시간은 `--motion-scale`을 거칩니다.

미발견 원소도 클릭할 수 있습니다. `#/e/<기호>`로 들어가면 그 원소에서 무엇을
배우는지와 체크리스트를 담은 학습 계획 페이지가 나옵니다.

설계 문서는 `docs/DESIGN.md`입니다.
