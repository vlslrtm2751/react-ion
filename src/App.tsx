import { Route, Routes } from 'react-router-dom'
import { ElementPage } from '@/pages/ElementPage'
import { NotFoundPage } from '@/pages/NotFoundPage'
import { TablePage } from '@/pages/TablePage'

function App() {
  // TODO(M2): MotionConfig(reducedMotion)과 --motion-scale 반영은 모션 설정
  // 스토어가 생긴 뒤에 (8.4).
  // TODO(M5): 표 -> 상세 공유 레이아웃 전환과 라우트 전환.
  return (
    <Routes>
      <Route path="/" element={<TablePage />} />
      <Route path="/e/:symbol" element={<ElementPage />} />
      <Route path="*" element={<NotFoundPage />} />
    </Routes>
  )
}

export default App
