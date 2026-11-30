import { useSearchParams } from 'react-router-dom'
import { posts } from '../lib/posts.js'
import PostCard from '../components/PostCard.jsx'

// 서버 없이 브라우저에서 제목·본문을 검색한다
export default function Search() {
  const [params, setParams] = useSearchParams()
  const q = params.get('q') || ''
  const keyword = q.trim().toLowerCase()
  const results = keyword
    ? posts.filter((p) => p.title.toLowerCase().includes(keyword) || p.body.toLowerCase().includes(keyword))
    : []

  return (
    <>
      <h1 className="page-title">검색</h1>
      <input
        className="search-input"
        autoFocus
        placeholder="예: JPA, React, RAG, 딕셔너리..."
        value={q}
        onChange={(e) => setParams(e.target.value ? { q: e.target.value } : {}, { replace: true })}
      />
      {keyword && <p className="page-sub">{results.length}개의 결과</p>}
      <div className="grid">
        {results.map((p) => (
          <PostCard key={p.slug} post={p} />
        ))}
      </div>
    </>
  )
}
