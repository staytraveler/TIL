import { useState } from 'react'
import { NavLink, Link } from 'react-router-dom'

function getInitialTheme() {
  try {
    const saved = localStorage.getItem('theme')
    if (saved) return saved
  } catch (e) {}
  return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light'
}

export default function Header() {
  const [theme, setTheme] = useState(getInitialTheme)

  const toggle = () => {
    const next = theme === 'dark' ? 'light' : 'dark'
    setTheme(next)
    document.documentElement.dataset.theme = next
    try {
      localStorage.setItem('theme', next)
    } catch (e) {}
  }

  return (
    <header className="header">
      <div className="container header-inner">
        <Link to="/" className="logo">
          📒 TIL
        </Link>
        <nav className="nav">
          <NavLink to="/" end>홈</NavLink>
          <NavLink to="/archive">목록</NavLink>
          <NavLink to="/tags">주제</NavLink>
          <NavLink to="/search">검색</NavLink>
          <button className="theme-btn" onClick={toggle} aria-label="테마 전환">
            {theme === 'dark' ? '☀️' : '🌙'}
          </button>
        </nav>
      </div>
    </header>
  )
}
