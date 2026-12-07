import { Route, Routes } from 'react-router-dom'
import { ElementPage } from '@/pages/ElementPage'
import { TablePage } from '@/pages/TablePage'

function App() {
  // TODO: Add page transitions when route experiments need them.
  return (
    <Routes>
      <Route path="/" element={<TablePage />} />
      <Route path="/e/:symbol" element={<ElementPage />} />
    </Routes>
  )
}

export default App
