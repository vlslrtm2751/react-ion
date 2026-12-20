import type { ElementCategory, ElementSpec } from '@/types/element'

export const CATEGORY_LABEL: Record<ElementCategory, string> = {
  basics: '기초',
  physics: '물리',
  state: '상태',
  signature: '시그니처',
}

// 모든 원소가 공유하는 체크리스트. approach.library가 없으면 두 번째 항목을 뺀다.
// (DESIGN.md 6.1)
export const COMMON_CHECKLIST = {
  manual: '직접 구현',
  library: '라이브러리 버전',
  motionSettings: '모션 속도 설정 연동',
  reducedMotion: 'reduced-motion 대응',
} as const

/**
 * 한 원소의 전체 체크리스트 — 공통 항목 + 원소별 추가 항목 (DESIGN.md 6.1).
 * approach.library가 없으면 "라이브러리 버전" 항목을 뺀다.
 */
export const checklistFor = (spec: ElementSpec) => [
  COMMON_CHECKLIST.manual,
  ...(spec.approach.library ? [COMMON_CHECKLIST.library] : []),
  COMMON_CHECKLIST.motionSettings,
  COMMON_CHECKLIST.reducedMotion,
  ...(spec.checklist ?? []),
]

/**
 * 원소 메타데이터의 유일한 출처 (DESIGN.md 6장).
 *
 * symbol은 `src/elements/<symbol>/` 폴더 이름과 정확히 같아야 한다.
 * 폴더가 생기면 registry가 자동으로 발견 처리한다 — status를 손으로 적지 않는다.
 */
export const catalog: ElementSpec[] = [
  {
    number: 1,
    symbol: 'Tr',
    name: 'Transition',
    nameKo: 'CSS 트랜지션',
    summary:
      '상태가 바뀔 때 className을 갈아끼우면 브라우저가 나머지를 보간해 준다. 애니메이션의 가장 싼 출발점이자, timing function이 무엇을 바꾸는지 눈으로 익히는 자리.',
    period: 1,
    group: 1,
    category: 'basics',
    concepts: {
      react: ['useState', '조건부 className'],
      animation: ['CSS transition', 'timing function'],
    },
    approach: { manual: '조건부 className + CSS transition' },
    keyPoint:
      '브라우저가 보간할 수 있는 속성(transform, opacity)만 쓰면 합성 스레드에서 돈다.',
  },
  {
    number: 2,
    symbol: 'Kf',
    name: 'Keyframes',
    nameKo: '키프레임',
    summary:
      '시작과 끝만 있는 transition과 달리 중간 지점을 직접 찍는다. 같은 애니메이션을 다시 재생하려면 key로 리마운트해야 하는 이유를 여기서 만난다.',
    period: 1,
    group: 2,
    category: 'basics',
    concepts: {
      react: ['key로 리마운트', 'onAnimationEnd'],
      animation: ['@keyframes', 'fill-mode'],
    },
    approach: {
      manual: '@keyframes + animation 속성',
      library: 'Web Animations API (el.animate)',
    },
    keyPoint:
      'key를 바꾸면 React가 같은 자리에 새 인스턴스를 만든다. 애니메이션 재생도 리마운트로 다시 시작된다.',
    checklist: ['같은 애니메이션 두 번 연속 재생'],
  },
  {
    number: 3,
    symbol: 'Io',
    name: 'Intersect',
    nameKo: '스크롤 등장',
    summary:
      '스크롤 이벤트 대신 IntersectionObserver로 화면 진입을 감지한다. 관찰자 등록과 해제를 커스텀 훅 하나로 감싸면서 effect cleanup을 몸에 익힌다.',
    period: 1,
    group: 3,
    category: 'basics',
    concepts: {
      react: ['커스텀 훅 useInView', 'ref 콜백', 'effect cleanup'],
      animation: ['IntersectionObserver', 'stagger'],
    },
    approach: {
      manual: '직접 만든 useInView 훅',
      library: 'Motion whileInView',
    },
    keyPoint:
      '스크롤 이벤트는 매 프레임 콜백을 부르지만 IntersectionObserver는 교차할 때만 부른다.',
    checklist: ['StrictMode에서 observer가 두 번 등록되지 않는지'],
  },
  {
    number: 4,
    symbol: 'Rf',
    name: 'Frame',
    nameKo: '프레임 루프',
    summary:
      'requestAnimationFrame으로 직접 프레임을 돌린다. delta time을 쓰지 않으면 왜 기기마다 속도가 달라지는지, easing 함수가 실은 어떤 수식인지 확인한다.',
    period: 2,
    group: 1,
    category: 'physics',
    concepts: {
      react: ['useRef', 'rAF 루프와 cleanup', '렌더 없는 갱신'],
      animation: ['delta time', 'easing 함수 직접 작성'],
    },
    approach: {
      manual: 'rAF 루프 + 직접 작성한 easing 함수',
      library: 'Motion animate()',
    },
    keyPoint:
      '프레임 수가 아니라 경과 시간으로 진행도를 계산해야 60Hz와 120Hz에서 같은 속도가 된다.',
    checklist: ['언마운트 시 cancelAnimationFrame 확인'],
  },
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
    approach: {
      manual: 'rAF 루프 + 반암시적 오일러 적분',
      library: 'Motion useSpring',
    },
    keyPoint: '매 프레임 바뀌는 값은 state가 아니라 ref나 motion value에 둔다.',
    checklist: ['리렌더 횟수 비교 (useRef vs useState)'],
  },
  {
    number: 6,
    symbol: 'Mg',
    name: 'Magnetic',
    nameKo: '마그네틱 버튼',
    summary:
      '포인터가 다가오면 버튼이 끌려온다. 커서와의 거리를 보간해 변위를 만들고, 포인터가 없는 사용자를 위한 대안을 같이 설계한다.',
    period: 2,
    group: 3,
    category: 'physics',
    concepts: {
      react: ['포인터 이벤트', 'getBoundingClientRect'],
      animation: ['거리 기반 보간 (lerp)'],
    },
    approach: {
      manual: '거리 기반 lerp',
      library: 'Motion useMotionValue + useSpring',
    },
    keyPoint:
      'getBoundingClientRect는 레이아웃을 강제한다. 포인터 이동마다 부르지 말고 캐시한다.',
    checklist: ['키보드 대안 (화살표 키)'],
  },
  {
    number: 7,
    symbol: 'Dr',
    name: 'Drag',
    nameKo: '관성 드래그',
    summary:
      '손을 떼도 계속 미끄러지는 드래그. pointer capture로 포인터를 붙잡고, 경계에 닿았을 때 러버밴드로 저항을 준다.',
    period: 2,
    group: 4,
    category: 'physics',
    concepts: {
      react: ['pointer capture', '제어 컴포넌트'],
      animation: ['관성 감속', '경계 제약', '러버밴드'],
    },
    approach: {
      manual: 'pointer capture + 관성 감속 직접 구현',
      library: 'Motion drag',
    },
    keyPoint:
      'setPointerCapture를 쓰면 포인터가 요소 밖으로 나가도 이벤트를 계속 받는다.',
    checklist: ['키보드 대안 (화살표 키)', '경계 밖 러버밴드 복귀'],
  },
  {
    number: 8,
    symbol: 'Ls',
    name: 'List',
    nameKo: '리스트 전환',
    summary:
      '항목을 추가·삭제·정렬할 때 자연스럽게 움직이게 한다. 사라지는 항목을 애니메이션이 끝날 때까지 어떻게 붙잡아 둘지가 핵심이다.',
    period: 3,
    group: 1,
    category: 'state',
    concepts: {
      react: ['useReducer', 'key 전략', '불변 업데이트'],
      animation: ['enter/exit 애니메이션'],
    },
    approach: {
      manual: '언마운트 지연 훅',
      library: 'Motion AnimatePresence',
    },
    keyPoint:
      'key를 인덱스로 주면 항목이 아니라 자리가 유지된다. 정렬·삭제 애니메이션이 깨지는 가장 흔한 원인.',
    checklist: ['항목 삭제 중 연속 삭제'],
  },
  {
    number: 9,
    symbol: 'Fl',
    name: 'FLIP',
    nameKo: '레이아웃 전환',
    summary:
      '레이아웃이 바뀐 결과를 먼저 만든 뒤, 원래 자리로 되돌려 놓고 애니메이션으로 풀어 준다. 비싼 속성을 transform 하나로 바꿔 치는 기법.',
    period: 3,
    group: 2,
    category: 'state',
    concepts: {
      react: ['useLayoutEffect', '레이아웃 측정'],
      animation: ['FLIP (First·Last·Invert·Play)'],
    },
    approach: {
      manual: 'useLayoutEffect로 FLIP 직접 계산',
      library: 'Motion layout prop',
    },
    keyPoint:
      'useLayoutEffect는 브라우저가 그리기 전에 동기로 돈다. Invert를 여기서 해야 깜빡임이 없다.',
  },
  {
    number: 10,
    symbol: 'Pt',
    name: 'Particles',
    nameKo: '파티클',
    summary:
      '수백 개의 입자를 Canvas에 직접 그린다. 입자 배열은 state가 아니라 ref에 두고, 화면에 보여 줄 통계만 React로 끌어올린다.',
    period: 3,
    group: 3,
    category: 'state',
    concepts: {
      react: ['상태 밖 데이터(ref 배열)', 'useSyncExternalStore로 통계만 구독'],
      animation: ['Canvas 2D', '객체 풀'],
    },
    approach: { manual: 'Canvas 2D + 객체 풀' },
    keyPoint:
      '입자마다 객체를 새로 만들면 GC가 프레임을 끊는다. 죽은 입자를 재사용하는 풀을 쓴다.',
    checklist: ['정지 버튼', '입자 수를 늘렸을 때 프레임 유지'],
  },
  {
    number: 11,
    symbol: 'Rx',
    name: 'Reaction',
    nameKo: '원소 반응',
    summary:
      '원소들이 충돌하면 반응한다. Pt에서 만든 파티클 로직을 lib/로 승격해 재사용하고, 전역 상태는 Zustand 선택자로 필요한 만큼만 구독한다.',
    period: 4,
    group: 1,
    category: 'signature',
    concepts: {
      react: ['Zustand 스토어 설계', '선택자'],
      animation: ['충돌 감지', '파티클 폭발'],
    },
    approach: {
      manual: 'Matter.js 물리 + Pt의 파티클 로직을 lib/로 승격해 재사용',
    },
    keyPoint:
      '선택자로 필요한 값만 구독하면 스토어가 바뀌어도 관계없는 컴포넌트는 리렌더하지 않는다.',
    checklist: ['정지 버튼', 'Pt 로직을 lib/로 옮기고 Pt도 그걸 쓰게 하기'],
  },
  {
    number: 12,
    symbol: 'Th',
    name: 'Three',
    nameKo: '3D 원자',
    summary:
      '전자가 핵 주위를 도는 원자를 3D로 띄운다. 명령형 three.js를 선언형 컴포넌트로 감싸면 무엇이 쉬워지고 무엇이 어려워지는지 본다.',
    period: 4,
    group: 2,
    category: 'signature',
    concepts: {
      react: ['react-three-fiber 선언형 3D', 'Suspense'],
      animation: ['useFrame', '궤도 운동'],
    },
    approach: { manual: '@react-three/fiber의 useFrame으로 궤도 운동' },
    keyPoint:
      'useFrame 안에서는 setState를 부르지 않는다. 매 프레임 리렌더가 되어 3D가 멈춘다.',
    checklist: ['정지 버튼', '탭을 떠났을 때 루프 정지'],
  },
  {
    number: 13,
    symbol: 'Au',
    name: 'Audio',
    nameKo: '소리 반응',
    summary:
      '마이크 입력의 주파수를 읽어 화면을 움직인다. 권한 요청은 실패할 수 있는 비동기 흐름이라, 상태 머신으로 다루는 연습이 된다.',
    period: 4,
    group: 3,
    category: 'signature',
    concepts: {
      react: ['권한 흐름 상태 머신(useReducer)', 'cleanup'],
      animation: ['AnalyserNode 주파수 시각화'],
    },
    approach: { manual: 'Web Audio AnalyserNode 직접 사용' },
    keyPoint:
      'AudioContext는 사용자 제스처 뒤에만 시작할 수 있다. 거부·해제 경로까지 상태로 그린다.',
    checklist: ['정지 버튼', '권한 거부 시 안내', '스트림 트랙 해제'],
  },
]
