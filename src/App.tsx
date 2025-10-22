import { useEffect } from 'react'
import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom'
import { Box } from '@mui/material'
import Header from './components/Header'
import Landing from './pages/Landing'
import Diagnosis from './pages/Diagnosis'
import MBTIRanking from './pages/MBTIRanking'
import LoveTypeRanking from './pages/LoveTypeRanking'
import CombinationRanking from './pages/CombinationRanking'
import { pageview } from './utils/analytics'
import './App.scss'

function RouteChangeTracker() {
  const location = useLocation()

  useEffect(() => {
    // ページ遷移時にGoogle Analyticsにページビューを送信
    pageview(location.pathname + location.search)
  }, [location])

  return null
}

function App() {
  return (
    <Router>
      <RouteChangeTracker />
      <Box sx={{ minHeight: '100vh', bgcolor: '#f5f5f5' }}>
        <Header />
        <Routes>
          <Route path="/" element={<Landing />} />
          <Route path="/diagnosis" element={<Diagnosis />} />
          <Route path="/mbti-ranking" element={<MBTIRanking />} />
          <Route path="/lovetype-ranking" element={<LoveTypeRanking />} />
          <Route path="/combination-ranking" element={<CombinationRanking />} />
        </Routes>
      </Box>
    </Router>
  )
}

export default App
