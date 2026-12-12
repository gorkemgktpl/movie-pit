import { Routes, Route } from 'react-router-dom'
import Layout from './components/Layout.jsx'
import Home from './pages/Home.jsx'
import ReviewDetail from './pages/ReviewDetail.jsx'
import Explore from './pages/Explore.jsx'
import Watchlist from './pages/Watchlist.jsx'
import About from './pages/About.jsx'
import NotFound from './pages/NotFound.jsx'

export default function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route index element={<Home />} />
        <Route path="inceleme/:id" element={<ReviewDetail />} />
        <Route path="kesfet" element={<Explore />} />
        <Route path="izleme-listesi" element={<Watchlist />} />
        <Route path="hakkimda" element={<About />} />
        <Route path="*" element={<NotFound />} />
      </Route>
    </Routes>
  )
}
