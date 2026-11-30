import { useEffect } from 'react'
import { Routes, Route, useLocation } from 'react-router-dom'
import Header from './components/Header.jsx'
import Home from './pages/Home.jsx'
import Archive from './pages/Archive.jsx'
import Post from './pages/Post.jsx'
import Search from './pages/Search.jsx'
import Tags from './pages/Tags.jsx'

function ScrollToTop() {
  const { pathname } = useLocation()
  useEffect(() => {
    window.scrollTo(0, 0)
  }, [pathname])
  return null
}

export default function App() {
  return (
    <>
      <ScrollToTop />
      <Header />
      <main className="container">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/archive" element={<Archive />} />
          <Route path="/post/:slug" element={<Post />} />
          <Route path="/search" element={<Search />} />
          <Route path="/tags" element={<Tags />} />
          <Route path="/tags/:tag" element={<Tags />} />
          <Route path="*" element={<p className="empty">페이지를 찾을 수 없습니다.</p>} />
        </Routes>
      </main>
      <footer className="footer container">
        <span>© staytraveler · TIL</span>
        <a href="https://github.com/staytraveler/learning-log" target="_blank" rel="noreferrer">
          과제/실습 결과물 → learning-log
        </a>
      </footer>
    </>
  )
}
