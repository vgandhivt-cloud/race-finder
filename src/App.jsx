import { BrowserRouter, Routes, Route } from 'react-router-dom'
import Header from './components/Header'
import HomePage from './pages/HomePage'
import MyStatsPage from './pages/MyStatsPage'
import RaceMapPage from './pages/RaceMapPage'
import TimelinePage from './pages/TimelinePage'

export default function App() {
  return (
    <BrowserRouter>
      <div className="min-h-screen bg-slate-50">
        <Header />
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/map" element={<RaceMapPage />} />
          <Route path="/timeline" element={<TimelinePage />} />
          <Route path="/stats" element={<MyStatsPage />} />
        </Routes>
      </div>
    </BrowserRouter>
  )
}
