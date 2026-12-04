import { BrowserRouter, Route, Routes, useLocation } from 'react-router-dom'
import { useEffect } from 'react'
import { useLenis } from './hooks/useLenis'
import { Cursor } from './components/Cursor'
import { Nav } from './components/Nav'
import { Home } from './pages/Home'
import { Blog } from './pages/Blog'

function ScrollToTop() {
  const { pathname } = useLocation()
  useEffect(() => {
    window.scrollTo(0, 0)
  }, [pathname])
  return null
}

export default function App() {
  useLenis()
  return (
    <BrowserRouter>
      <div className="noise">
        <Cursor />
        <Nav />
        <ScrollToTop />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/blog" element={<Blog />} />
        </Routes>
      </div>
    </BrowserRouter>
  )
}
