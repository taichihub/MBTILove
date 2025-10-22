import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import { Box } from '@mui/material'
import Header from './components/Header'
import Landing from './pages/Landing'
import Diagnosis from './pages/Diagnosis'
import MBTIRanking from './pages/MBTIRanking'
import LoveTypeRanking from './pages/LoveTypeRanking'
import CombinationRanking from './pages/CombinationRanking'
import './App.scss'

function App() {
  return (
    <Router>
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
