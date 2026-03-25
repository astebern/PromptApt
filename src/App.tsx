import { Routes, Route } from 'react-router-dom'
import Layout from './components/Layout'
import HomePage from './pages/HomePage'
import LayananPage from './pages/LayananPage'
import KontakPage from './pages/KontakPage'

function App() {
  return (
    <Routes>
      <Route path="/" element={<Layout />}>
        <Route index element={<HomePage />} />
        <Route path="layanan" element={<LayananPage />} />
        <Route path="kontak" element={<KontakPage />} />
      </Route>
    </Routes>
  )
}

export default App
