# react-ion 설계 문서

> Claude Code 전달용 설계 문서. 이 문서 하나로 이후 작업을 이어갈 수 있게 작성했다.
> - 코드 기준: `1457e74` (Copilot 스캐폴드). `npm ci` / `npm run build` / `npm run lint` 통과 확인.
> - 화면 기준: Claude 디자인 캔버스 "react-ion 디자인" (주기율표 메인, 원소 상세 · Sp Spring).

---

## 0. 한 줄 요약

React 인터랙션·애니메이션 실험을 원소처럼 하나씩 "발견"해 가는 주기율표 웹앱.
원소 하나 = **React 개념 하나 + 애니메이션 기법 하나**. GitHub Pages에 정적 배포한다.

---

## 1. 목표와 원칙

### 1.1 목표

- **React**: 상태를 어디에 둘지(URL, 컴포넌트, 전역 스토어, ref) 판단하는 감각, 커스텀 훅, 코드 스플리팅, 렌더링 최적화.
- **애니메이션**: CSS → `requestAnimationFrame` 직접 구현 → 라이브러리(Motion) 순서로, 원리부터 익힌다.

### 1.2 원칙

1. **원소는 독립 모듈.** 폴더 하나를 추가하면 원소 하나가 발견된다. 표·레이아웃 코드를 고치지 않고 늘어난다.
2. **직접 구현 → 라이브러리로 다시.** 같은 실험을 두 버전 이상으로 만들고 탭으로 비교한다.
3. **매 프레임 바뀌는 값은 state에 두지 않는다.** ref, motion value, CSS 변수로 갱신한다.
4. **모션은 끌 수 있어야 한다.** OS의 `prefers-reduced-motion`과 앱의 모션 설정을 둘 다 따른다.
5. **학습이 목적이다.** 실험 본문과 상태관리는 사람이 직접 쓰고, Claude Code는 인프라·리뷰·힌트를 맡는다 (15장).

---

## 2. 현재 상태와 조치 목록

| 항목 | 현재 (스캐폴드) | 조치 | 단계 |
|---|---|---|---|
| 패키지 매니저 | npm (`package-lock.json`, 워크플로 `npm ci`) | pnpm 전환 (14.1) | M0 |
| 린터 | `eslint`, `oxlint` 둘 다 설치, 스크립트는 eslint만 사용 | `oxlint` 제거 | M0 |
| 테스트 | 없음 | Vitest 추가, CI에 lint·test 단계 추가 (13장) | M0 |
| 스타일 | `index.css` 하나, Inter 폰트 | 토큰 분리, 디자인 폰트, CSS Modules (11장) | M0 |
| 타입 | `React.ComponentType` 전역 네임스페이스 참조 | `import type { ComponentType } from 'react'` | M0 |
| 원소 목록 | `registry.ts`에 하드코딩된 11개. 이름·개념이 기획과 다름 (Io=Interaction, Rf=Reflow, Ls=Local State, Fl=Flux, Pt=Patterns, Rx=Signature) | 6장 카탈로그 13개로 교체 | M1 |
| `status` | 수동 지정 | 원소 폴더 존재 여부로 자동 판정 (7장) | M1 |
| 상세 페이지 로딩 | `ElementPage`가 `symbol === 'Tr'`로 분기, `load` 미사용 | 레지스트리 기반 lazy 로딩 | M1 |
| 미발견 원소 | "Element not yet discovered." 한 줄 | 학습 계획(개념·체크리스트)을 보여주는 미발견 페이지 | M1 |
| 상태관리 | 없음 (TODO 주석) | 8장 | M2 |

---

## 3. 기술 스택

| 영역 | 선택 | 비고 |
|---|---|---|
| 빌드 | Vite 8 + TypeScript 6 | `base: '/react-ion/'`, `@` → `src` 별칭 |
| UI | React 19 (`StrictMode`) | |
| 라우팅 | React Router 7, `HashRouter` | GitHub Pages에서 새로고침 404 회피 |
| 전역 상태 | Zustand 5 + `persist` 미들웨어 | localStorage 키 접두사 `react-ion:` |
| 애니메이션 | CSS, Web Animations API, rAF, Motion (`motion/react`) | 원소별로 선택 |
| 물리 | Matter.js | Rx에서 추가 |
| 3D | `three` + `@react-three/fiber` | Th에서 추가 |
| 스타일 | CSS Modules + CSS 변수 토큰 | 원소끼리 클래스 충돌 방지 |
| 테스트 | Vitest + jsdom | |
| 패키지 | pnpm | |
| 배포 | GitHub Actions → GitHub Pages | |

---

## 4. 디렉터리 구조 (목표)

```
src/
├─ main.tsx
├─ App.tsx                       # 라우트 정의, MotionConfig
├─ registry.ts                   # catalog + 원소 폴더 → ElementEntry[]
├─ types/
│  └─ element.ts
├─ elements/
│  ├─ catalog.ts                 # 13개 원소 메타데이터 (유일한 출처)
│  ├─ Tr/
│  │  ├─ index.tsx               # default export = 실험 본문
│  │  └─ Tr.module.css
│  └─ Sp/                        # 레퍼런스 구현 (10.3)
│     ├─ index.tsx               # 모드 탭으로 세 버전 전환
│     ├─ SpRef.tsx
│     ├─ SpState.tsx
│     ├─ SpMotion.tsx
│     ├─ spring.ts               # 순수 물리 함수 (테스트 대상)
│     ├─ spring.test.ts
│     └─ snippets.ts             # 코드 블록에 보여줄 문자열
├─ stores/
│  ├─ favorites.ts
│  ├─ motionSettings.ts
│  └─ progress.ts
├─ hooks/
│  ├─ useMotionSettings.ts
│  ├─ usePrefersReducedMotion.ts
│  └─ useTableQuery.ts           # URL 쿼리 ↔ 필터 상태
├─ lib/                          # 두 원소 이상이 쓰게 된 로직을 승격하는 곳
├─ components/
│  ├─ layout/AppHeader.tsx
│  ├─ table/                     # PeriodicTable, ElementCell, TableToolbar,
│  │                             # ElementPreview, ProgressMeter, Legend
│  └─ element/                   # ElementLayout, ElementTile, ModeTabs,
│                                # CodeBlock, ParamSlider, Checklist, ElementNav
├─ pages/
│  ├─ TablePage.tsx
│  ├─ ElementPage.tsx
│  └─ NotFoundPage.tsx
└─ styles/
   ├─ tokens.css
   └─ global.css
```

**규칙**: 원소 폴더는 다른 원소 폴더를 import하지 않는다. 두 원소 이상이 쓰게 되면 `hooks/` 또는 `lib/`로 옮긴다.

---

## 5. 타입 정의

```ts
// src/types/element.ts
import type { ComponentType, LazyExoticComponent } from 'react'

export type ElementCategory = 'basics' | 'physics' | 'state' | 'signature'

export interface ElementSpec {
  number: number // 원자번호 1~13, 표시 순서와 이전/다음 기준
  symbol: string // 'Sp'. 원소 폴더 이름과 정확히 같아야 한다
  name: string // 'Spring'
  nameKo: string // '스프링'
  summary: string // 상세 페이지 설명 한두 문장
  period: number // 행 1~4
  group: number // 열 1~4
  category: ElementCategory
  concepts: {
    react: string[]
    animation: string[]
  }
  approach: {
    manual: string // 직접 구현 방식
    library?: string // 라이브러리 버전 (없으면 직접 구현만)
  }
  keyPoint?: string // 상세 페이지 "핵심 포인트" 카드
  checklist?: string[] // 공통 항목 외 추가 체크리스트
}

export interface ExperimentModule {
  default: ComponentType
}

export interface ElementEntry extends ElementSpec {
  status: 'done' | 'planned'
  Experiment?: LazyExoticComponent<ComponentType>
}
```

카테고리 라벨은 `catalog.ts`에 둔다.

```ts
export const CATEGORY_LABEL: Record<ElementCategory, string> = {
  basics: '기초',
  physics: '물리',
  state: '상태',
  signature: '시그니처',
}
```

---

## 6. 원소 카탈로그

| # | 기호 | 이름 | 주기·족 | React 개념 | 애니메이션 기법 | 직접 구현 → 라이브러리 |
|---|---|---|---|---|---|---|
| 1 | Tr | Transition · CSS 트랜지션 | 1·1 | useState, 조건부 className | CSS transition, timing function | CSS만 |
| 2 | Kf | Keyframes · 키프레임 | 1·2 | key로 리마운트, onAnimationEnd | @keyframes, fill-mode | CSS → Web Animations API (`el.animate`) |
| 3 | Io | Intersect · 스크롤 등장 | 1·3 | 커스텀 훅 useInView, ref 콜백, effect cleanup | IntersectionObserver, stagger | 직접 만든 훅 → Motion `whileInView` |
| 4 | Rf | Frame · 프레임 루프 | 2·1 | useRef, rAF 루프와 cleanup, 렌더 없는 갱신 | delta time, easing 함수 직접 작성 | rAF → Motion `animate()` |
| 5 | Sp | Spring · 스프링 | 2·2 | useRef vs useState vs motion value | 훅의 법칙, 감쇠, 질량 | rAF 적분 → `useSpring` |
| 6 | Mg | Magnetic · 마그네틱 버튼 | 2·3 | 포인터 이벤트, getBoundingClientRect | 거리 기반 보간 (lerp) | 직접 → `useMotionValue` + `useSpring` |
| 7 | Dr | Drag · 관성 드래그 | 2·4 | pointer capture, 제어 컴포넌트 | 관성 감속, 경계 제약, 러버밴드 | 직접 → Motion `drag` |
| 8 | Ls | List · 리스트 전환 | 3·1 | useReducer, key 전략, 불변 업데이트 | enter/exit 애니메이션 | 언마운트 지연 훅 → `AnimatePresence` |
| 9 | Fl | FLIP · 레이아웃 전환 | 3·2 | useLayoutEffect, 레이아웃 측정 | FLIP (First·Last·Invert·Play) | 직접 → `layout` prop |
| 10 | Pt | Particles · 파티클 | 3·3 | 상태 밖 데이터(ref 배열), useSyncExternalStore로 통계만 구독 | Canvas 2D, 객체 풀 | 직접만 |
| 11 | Rx | Reaction · 원소 반응 | 4·1 | Zustand 스토어 설계, 선택자 | 충돌 감지, 파티클 폭발 (Pt 로직을 `lib/`로 승격해 재사용) | Matter.js |
| 12 | Th | Three · 3D 원자 | 4·2 | react-three-fiber 선언형 3D, Suspense | useFrame, 궤도 운동 | `@react-three/fiber` |
| 13 | Au | Audio · 소리 반응 | 4·3 | 권한 흐름 상태 머신(useReducer), cleanup | AnalyserNode 주파수 시각화 | Web Audio 직접 |

카테고리 = 주기: 1주기 기초, 2주기 물리, 3주기 상태, 4주기 시그니처.

### 6.1 체크리스트

모든 원소는 공통 항목 + 원소별 추가 항목(`checklist`)을 가진다.

- 직접 구현
- 라이브러리 버전 (`approach.library`가 있을 때만)
- 모션 속도 설정 연동
- reduced-motion 대응

### 6.2 `catalog.ts` 예시 (Sp)

```ts
{
  number: 5,
  symbol: 'Sp',
  name: 'Spring',
  nameKo: '스프링',
  summary:
    '목표 지점으로 당겨지다가 감쇠로 멈추는 움직임. useRef 직접 구현, useState 버전, Motion useSpring을 나란히 비교한다.',
  period: 2,
  group: 2,
  category: 'physics',
  concepts: {
    react: ['useRef', 'Motion useSpring'],
    animation: ['훅의 법칙', '감쇠'],
  },
  approach: { manual: 'rAF 루프 + 반암시적 오일러 적분', library: 'Motion useSpring' },
  keyPoint: '매 프레임 바뀌는 값은 state가 아니라 ref나 motion value에 둔다.',
  checklist: ['리렌더 횟수 비교 (useRef vs useState)'],
}
```

---

## 7. 레지스트리

원소 폴더에 `index.tsx`가 생기면 자동으로 `done`이 된다. 수동으로 `status`를 고치지 않는다.

```ts
// src/registry.ts
import { lazy } from 'react'
import { catalog } from '@/elements/catalog'
import type { ElementEntry, ExperimentModule } from '@/types/element'

const modules = import.meta.glob<ExperimentModule>('./elements/*/index.tsx')

// './elements/Sp/index.tsx' → 'Sp'
const loaders = new Map(
  Object.entries(modules).map(([path, load]) => [path.split('/')[2], load]),
)

export const elements: ElementEntry[] = catalog.map((spec) => {
  const load = loaders.get(spec.symbol)
  return {
    ...spec,
    status: load ? 'done' : 'planned',
    Experiment: load ? lazy(load) : undefined,
  }
})

export const getElement = (symbol: string) =>
  elements.find((e) => e.symbol.toLowerCase() === symbol.toLowerCase())

export const getNeighbors = (number: number) => ({
  prev: elements.find((e) => e.number === number - 1),
  next: elements.find((e) => e.number === number + 1),
})

export const discoveredCount = elements.filter((e) => e.status === 'done').length
```

- `lazy()`는 **모듈 수준에서 한 번만** 만든다. 렌더 안에서 호출하면 렌더마다 새 컴포넌트 타입이 되어 실험이 리마운트된다.
- `lazy()`는 렌더될 때까지 import하지 않으므로 13개를 미리 만들어도 번들은 원소별로 분리된다.
- `ElementPage`는 `const { Experiment } = entry`로 꺼내 `<Suspense>` 안에서 렌더한다.

---

## 8. 상태 설계

### 8.1 상태를 어디에 둘지

| 상태 | 위치 | 이유 |
|---|---|---|
| 카테고리 필터, 검색어, 즐겨찾기만 보기 | URL 쿼리 `#/?cat=physics&q=spring&fav=1` | 링크 공유, 뒤로가기, 새로고침 유지 |
| 표에서 선택한 원소 (미리보기 패널) | `TablePage`의 `useState` | 일시적인 UI 상태. 자식에게 props로 내려준다 |
| 즐겨찾기 목록 | Zustand + persist | 여러 화면에서 읽고, 새로고침 후에도 유지 |
| 모션 속도, 모션 줄이기 | Zustand + persist | 앱 전체가 구독 |
| 원소별 체크리스트 진행 | Zustand + persist | 표의 진행도와 상세 페이지가 공유 |
| 실험 파라미터 (강성, 감쇠 등) | 원소 컴포넌트의 `useState` | 그 실험 안에서만 의미 있음 |
| 매 프레임 값 (위치, 속도) | `useRef`, motion value, CSS 변수 | 리렌더를 일으키지 않아야 함 |

### 8.2 URL 쿼리: `useTableQuery`

```ts
export type CategoryFilter = 'all' | ElementCategory

export function useTableQuery() {
  const [params, setParams] = useSearchParams()

  const category = parseCategory(params.get('cat')) // 모르는 값이면 'all'
  const query = params.get('q') ?? ''
  const favoritesOnly = params.get('fav') === '1'

  // 반환: { category, query, favoritesOnly, setCategory, setQuery, toggleFavoritesOnly }
}
```

- 검색어 변경은 `{ replace: true }`로 히스토리를 쌓지 않는다. 카테고리·즐겨찾기 토글은 push해서 뒤로가기로 되돌릴 수 있게 한다.
- 필터에 안 맞는 셀은 숨기지 않고 흐리게(opacity 0.22) 둔다. 자리가 유지되는 게 주기율표의 핵심이다.

### 8.3 스토어

```ts
// src/stores/favorites.ts
interface FavoritesState {
  symbols: string[]
  toggle: (symbol: string) => void
}

export const useFavorites = create<FavoritesState>()(
  persist(
    (set) => ({
      symbols: [],
      toggle: (symbol) =>
        set((state) => ({
          symbols: state.symbols.includes(symbol)
            ? state.symbols.filter((s) => s !== symbol)
            : [...state.symbols, symbol],
        })),
    }),
    { name: 'react-ion:favorites' },
  ),
)

// 셀에서는 boolean 선택자로 구독 → 그 셀의 값이 바뀔 때만 리렌더
const isFavorite = useFavorites((s) => s.symbols.includes(symbol))
```

```ts
// src/stores/motionSettings.ts
export type ReduceMotion = 'system' | 'on' | 'off'

interface MotionSettingsState {
  speed: number // 0.25 ~ 2, 0.25 단위, 기본 1
  reduceMotion: ReduceMotion // 기본 'system'
  setSpeed: (speed: number) => void
  setReduceMotion: (mode: ReduceMotion) => void
}
// persist 키: 'react-ion:motion'
```

```ts
// src/stores/progress.ts
interface ProgressState {
  checked: Record<string, number[]> // symbol → 체크한 항목 인덱스
  toggle: (symbol: string, index: number) => void
}
// persist 키: 'react-ion:progress'
```

### 8.4 `useMotionSettings`

```ts
// src/hooks/usePrefersReducedMotion.ts
const QUERY = '(prefers-reduced-motion: reduce)'

const subscribe = (onChange: () => void) => {
  const mql = window.matchMedia(QUERY)
  mql.addEventListener('change', onChange)
  return () => mql.removeEventListener('change', onChange)
}

export const usePrefersReducedMotion = () =>
  useSyncExternalStore(subscribe, () => window.matchMedia(QUERY).matches, () => false)
```

```ts
// src/hooks/useMotionSettings.ts
export function useMotionSettings() {
  const speed = useMotionSettingsStore((s) => s.speed)
  const mode = useMotionSettingsStore((s) => s.reduceMotion)
  const system = usePrefersReducedMotion()
  const reduced = mode === 'on' || (mode === 'system' && system)

  return {
    speed,
    reduced,
    scale: reduced ? 0 : 1 / speed, // CSS용 배율
    duration: (ms: number) => (reduced ? 0 : ms / speed),
  }
}
```

- `App`에서 `scale`을 `document.documentElement`의 `--motion-scale`로 반영한다. CSS는 `transition-duration: calc(250ms * var(--motion-scale, 1))`처럼 쓴다.
- Motion은 `App`을 `<MotionConfig reducedMotion={reduced ? 'always' : 'never'}>`로 감싼다.
- 헤더 토글은 현재 실제 상태(`reduced`)를 ON/OFF로 보여주고, 누르면 `'on'`/`'off'`를 명시적으로 저장한다. 초기값은 `'system'`.

### 8.5 선택 과제 (M2)

모션 설정을 Context로 한 번, Zustand 선택자로 한 번 구현하고 React DevTools Profiler로 셀 리렌더 횟수를 비교한다. 결과는 PR 설명에 남긴다.

---

## 9. 라우팅

| 경로 | 화면 | 비고 |
|---|---|---|
| `#/` | `TablePage` | 쿼리 `cat`, `q`, `fav` |
| `#/e/:symbol` (done) | `ElementPage` | 대소문자 무시 |
| `#/e/:symbol` (planned) | `ElementPage` 미발견 모드 | 타일, 개념, 체크리스트를 보여주는 학습 계획 페이지 |
| `*` | `NotFoundPage` | 표로 돌아가기 |

- 상세에서 표로 돌아올 때 필터가 유지되도록 "주기율표" 링크는 앱 안에서 들어온 경우(`location.key !== 'default'`) `navigate(-1)`, 상세 주소로 바로 들어온 경우 `/`로 이동한다.
- 표 → 상세 공유 레이아웃 전환(`layoutId={`tile-${symbol}`}`)과 라우트 전환은 M5에서 한다.

---

## 10. 화면 구성

### 10.1 `TablePage` (캔버스 "주기율표 메인")

- **AppHeader**: 로고(Ri 타일 + react-ion), 모션 속도 슬라이더(0.25~2), 모션 줄이기 토글(ON/OFF 뱃지), GitHub 링크.
- **Hero**: eyebrow `PERIODIC TABLE OF REACT INTERACTIONS`, h1 "원소를 하나씩 발견하며 React 인터랙션을 익혀요", 설명 한 줄, `ProgressMeter`(발견한 원소 n / 13, 막대).
- **TableToolbar**: 검색 입력(기호·이름·개념 검색), 카테고리 칩(전체·기초·물리·상태·시그니처, `aria-pressed`), 즐겨찾기만 칩.
- **PeriodicTable**: 76px 주기 라벨 열 + 4열 그리드. 셀은 정사각형, 내용은 번호(좌상), 즐겨찾기 별(우상), 기호(40px mono, 카테고리 색), 영문 이름, 한글 이름. 미발견 셀은 점선 테두리 + 흐린 기호 + "미발견".
- **Legend**: 카테고리 색 4개 + 미발견.
- **ElementPreview** (오른쪽, 좁은 화면에서는 표 아래): 선택 원소 타일, "2주기 · 물리", 이름, React 개념 칩, 애니메이션 기법 칩, 상태 문구, "실험 열기"(done일 때), 즐겨찾기 버튼.
- **상호작용**: 셀 클릭 = 미리보기 선택. 이미 선택된 셀을 다시 누르거나 "실험 열기"를 누르면 상세로 이동.

### 10.2 `ElementPage` (캔버스 "원소 상세 · Sp")

`ElementLayout`이 화면 틀을 맡고, 원소의 default export는 실험 카드 내용만 렌더한다.

- **상단 바**: 주기율표로 돌아가기, 경로 `react-ion / 2주기 · 물리 / 05`, 소스 보기(`.../tree/main/src/elements/Sp`).
- **타이틀**: 128px 타일, eyebrow(주기·카테고리), h1 "Spring · 스프링", `summary`.
- **본문 2열**:
  - 왼쪽: 실험 카드(원소 컴포넌트) + 코드 카드(`CodeBlock`).
  - 오른쪽: "이 원소에서 배우는 것"(catalog `concepts`), 핵심 포인트(`keyPoint`, 카테고리 색 카드), 진행 체크리스트(`progress` 스토어).
- **하단**: 이전/다음 원소 카드(번호 순, 미발견 포함).
- **공용 부품** (`components/element`): `ModeTabs`, `CodeBlock`, `ParamSlider`, `Stage`(클릭 가능한 실험 영역, 키보드 대안 포함).

### 10.3 Sp 레퍼런스 사양

캔버스의 Sp 화면이 첫 번째 "완성된 원소"의 기준이다.

- **모드 탭 3개**: `useRef 직접 구현` / `useState로 해보기` / `Motion useSpring`. 탭을 바꾸면 리렌더 카운터를 0으로 리셋하고 공을 반대편에서 다시 출발시킨다.
- **스테이지**: 클릭한 x 위치가 목표(6%~94%로 제한). 키보드 Enter/Space는 목표를 좌우로 토글.
- **파라미터**: stiffness 20~400(기본 170), damping 1~40(기본 12), mass 0.5~5(기본 1).
- **지표**: 위치, 속도, 컴포넌트 리렌더 횟수.
  - 리렌더 횟수는 의존성 없는 `useEffect`에서 ref를 증가시킨다.
  - useRef 모드에서는 위치·속도·리렌더 표시를 ref로 잡은 DOM 노드의 `textContent`로 직접 갱신한다. 렌더 중에 `ref.current`를 읽거나 쓰면 eslint-plugin-react-hooks 7 규칙에 걸린다.
- **버튼**: 튕기기(속도에 충격 추가), 다시 재생.
- **설명 문구**: 모드별로 "값이 ref에만 있어서 리렌더가 없다 / 프레임마다 setState로 초당 약 60번 리렌더 / motion value가 DOM을 직접 갱신" 중 하나.
- **모션 설정**: `dt`에 `speed`를 곱한다. `reduced`면 애니메이션 없이 목표로 바로 이동한다.

```ts
// src/elements/Sp/spring.ts
export interface SpringParams {
  stiffness: number
  damping: number
  mass: number
}
export interface SpringState {
  x: number
  v: number
}

// 반암시적(semi-implicit) 오일러: 속도를 먼저 갱신하고 그 속도로 위치를 갱신
export function stepSpring(s: SpringState, target: number, p: SpringParams, dt: number): SpringState {
  const force = -p.stiffness * (s.x - target) - p.damping * s.v
  const v = s.v + (force / p.mass) * dt
  return { x: s.x + v * dt, v }
}

export const isSettled = (s: SpringState, target: number, eps = 0.01) =>
  Math.abs(s.v) < eps && Math.abs(s.x - target) < eps
```

- `dt`는 `Math.min(1 / 30, 경과시간)`으로 제한한다. 탭이 백그라운드에서 돌아왔을 때 큰 `dt`로 폭주하는 것을 막는다.

---

## 11. 디자인 토큰

```css
/* src/styles/tokens.css */
:root {
  --bg: #0b0e14;
  --surface: #121722;
  --surface-2: #1a2030;
  --stage: #0e121a;
  --line: #1e2533;
  --line-strong: #262e40;

  --text: #e8ecf4;
  --text-2: #c9d0dc;
  --muted: #9aa4b8;
  --faint: #8590a6; /* 작은 글씨 최소값. 이보다 어두우면 대비 4.5:1 미달 */
  --planned-symbol: #5d6780;

  --basics: #5ec8f2;
  --basics-bg: #10202a;
  --basics-line: #24506a;
  --physics: #f5a524;
  --physics-bg: #231b0e;
  --physics-line: #5a4214;
  --state: #b49cff;
  --state-bg: #1b1830;
  --state-line: #3f3670;
  --signature: #ff6fa8;
  --signature-bg: #2a1422;
  --signature-line: #5e2645;
  --favorite: #ffd27a;

  --font-sans: 'Space Grotesk', system-ui, sans-serif;
  --font-mono: 'JetBrains Mono', ui-monospace, monospace;

  --radius-sm: 8px;
  --radius: 12px;
  --radius-lg: 16px;

  --ease-out: cubic-bezier(0.2, 0.8, 0.2, 1);
  --motion-scale: 1;
}
```

- 폰트: `index.html`에 Google Fonts `Space Grotesk`(400·500·600·700), `JetBrains Mono`(400·600·700).
- 기호·숫자·코드는 mono, 나머지는 sans.
- 색을 컴포넌트에 하드코딩하지 않는다. 카테고리 색은 `data-category` 속성 + 변수로 고른다.

---

## 12. 모션·접근성 규칙

- 모든 transition/animation 시간은 `--motion-scale` 또는 `useMotionSettings().duration()`을 거친다.
- reduced 상태에서는 이동·확대 애니메이션을 없애고, 필요하면 불투명도 변화만 남긴다.
- rAF 루프와 이벤트 리스너는 반드시 cleanup한다 (StrictMode에서 effect가 두 번 실행되는 것으로 확인 가능).
- 포인터 전용 인터랙션(Mg, Dr)은 키보드 대안(화살표 키)을 둔다.
- 계속 도는 애니메이션(Pt, Th, Au)은 정지 버튼을 둔다.
- 터치 영역 44px 이상, `:focus-visible` 외곽선, 아이콘만 있는 버튼은 `aria-label`.
- 토글 버튼은 `aria-pressed`, 필터 칩 묶음은 `role="group"` + `aria-label`.

---

## 13. 테스트

- **도구**: Vitest + jsdom. 스크립트 `"test": "vitest"`.
- **대상**
  1. **레지스트리 정합성**: 번호 1~13이 빠짐없이 한 번씩, `(period, group)` 중복 없음, 원소 폴더 이름이 모두 catalog에 있음(`import.meta.glob` 키로 확인).
  2. **순수 함수**: `stepSpring`(감쇠가 있으면 정착, 감쇠 0이면 에너지 유지), 이후 원소의 lerp, FLIP 계산 등.
  3. **스토어**: 즐겨찾기 토글, 진행도 토글. 테스트마다 `useFavorites.setState(초기값)`으로 리셋.
  4. **`useTableQuery`**: `MemoryRouter`로 쿼리 파싱과 잘못된 값 처리.
- **CI**: 배포 워크플로의 build job에서 lint → test → build 순서로 실행. 실패하면 배포하지 않는다.

---

## 14. 배포와 작업 규칙

### 14.1 pnpm 전환 (M0)

```bash
pnpm import          # package-lock.json 버전을 pnpm-lock.yaml로 옮김
rm package-lock.json
pnpm install
```

- `package.json`에 `"packageManager": "pnpm@<설치한 버전>"`을 추가한다 (`pnpm -v`로 확인). `pnpm/action-setup`이 이 값을 읽는다.
- pnpm 10 이상에서 `Ignored build scripts` 경고가 나오면 `pnpm approve-builds`로 허용한다.

```yaml
# .github/workflows/deploy.yml build job
steps:
  - uses: actions/checkout@v4
  - uses: pnpm/action-setup@v4
  - uses: actions/setup-node@v4
    with:
      node-version: 22
      cache: pnpm
  - run: pnpm install --frozen-lockfile
  - run: pnpm lint
  - run: pnpm test --run
  - run: pnpm build
  - uses: actions/upload-pages-artifact@v3
    with:
      path: ./dist
```

### 14.2 브랜치와 PR

- 원소 1개 = 브랜치 1개(`element/sp`) = PR 1개. Squash merge.
- 제목은 Conventional Commits: `feat(Sp): 스프링 실험 추가`, `chore: pnpm 전환`, `refactor(registry): catalog 기반으로 변경`.
- PR 설명에 체크리스트 진행 상황과 배운 점 한두 줄.

### 14.3 원소 추가 절차

1. `catalog.ts`에 원소가 있는지 확인한다. 없으면 위치·개념·체크리스트를 추가한다.
2. `src/elements/<Symbol>/index.tsx`를 만든다. 이 순간 표에 불이 들어온다.
3. 직접 구현 버전을 만든다.
4. 라이브러리 버전을 만들고 `ModeTabs`로 비교한다.
5. 순수 로직은 별도 파일로 빼고 테스트한다.
6. 모션 설정·reduced-motion·키보드 대안을 연결한다.
7. 체크리스트를 채우고 PR을 연다.

---

## 15. Claude Code와 역할 나누기

| Claude Code가 맡는 것 | 직접 하는 것 |
|---|---|
| 빌드·CI·배포, 레지스트리, 공용 레이아웃·부품, 테스트 셋업, 코드 리뷰 | 8장 상태관리(M2), 원소 실험 본문(직접 구현·라이브러리 버전) |

- 원소 작업 때는 정답 코드 대신 **단계별 힌트와 리뷰**를 요청한다. 예: "Sp의 useRef 버전을 만들고 있어. 코드는 쓰지 말고 다음에 고민할 것 세 가지만 알려줘."
- 막혔을 때만 해당 부분의 코드를 요청하고, 받은 코드는 PR 설명에 출처를 남긴다.

---

## 16. 마일스톤

| 단계 | 내용 | 담당 | 완료 기준 |
|---|---|---|---|
| M0 | pnpm 전환, oxlint 제거, Vitest, CI에 lint·test, 토큰·폰트·CSS Modules, 타입 수정 | Claude Code | CI 통과, Pages 배포 확인 |
| M1 | catalog 13개, glob 레지스트리, ElementPage lazy 로딩, 미발견 페이지, NotFound, ElementLayout·공용 부품 골격, 이전/다음 | Claude Code | Tr만 done, 12개 미발견 표시, 정합성 테스트 통과 |
| M2 | URL 필터·검색, 즐겨찾기·모션 설정·진행도 스토어, 미리보기 패널, 헤더 설정 연동 | 직접 (리뷰: Claude Code) | 새로고침 후 즐겨찾기·설정 유지, 필터 URL을 열면 그대로 복원 |
| M3 | 1주기: Kf, Io (Tr를 새 레이아웃에 맞게 정리) | 직접 | 3 / 13 |
| M4 | 2주기: Rf, Sp, Mg, Dr | 직접 | Sp가 10.3 사양 충족, 7 / 13 |
| M5 | 3주기: Ls, Fl, Pt + 표→상세 공유 레이아웃 전환, 라우트 전환 | 직접 | 10 / 13 |
| M6 | 4주기: Rx, Th, Au | 직접 | 13 / 13 |

---

## 17. Claude Code 첫 프롬프트

```
docs/DESIGN.md를 읽고 M0과 M1을 진행해줘.

- 2장 조치 목록 중 M0, M1 항목만 처리한다.
- M0과 M1은 각각 별도 브랜치와 PR로 나눈다. PR 설명에 16장 완료 기준을 체크리스트로 넣는다.
- 6장 카탈로그 13개를 src/elements/catalog.ts로 옮기고, 7장 방식으로 registry.ts를 바꾼다.
- Tr의 실험 코드는 그대로 두고, 새 구조에서 동작하게만 연결한다.
- 8장 스토어, M2 화면, 다른 원소의 실험 본문은 만들지 않는다. 들어갈 자리에 TODO 주석만 남긴다.
- 끝나면 pnpm lint, pnpm test --run, pnpm build가 통과하는지 확인한다.
```
