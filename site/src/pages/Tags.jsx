import { Link, useParams, useSearchParams } from 'react-router-dom'
import { posts, allTags, categoryTree } from '../lib/posts.js'
import PostCard from '../components/PostCard.jsx'

// 대주제 → 소주제 → 태그 순으로 글을 모아 본다
// /tags?c=Frontend, /tags?c=Frontend&s=React, /tags/React
export default function Tags() {
  const { tag } = useParams()
  const [params] = useSearchParams()
  const c = params.get('c')
  const s = params.get('s')

  let filtered = []
  let heading = ''
  if (tag) {
    filtered = posts.filter((p) => p.tags.includes(tag))
    heading = `#${tag}`
  } else if (c) {
    filtered = posts.filter((p) => p.category === c && (!s || p.subject === s))
    heading = s ? `${c} · ${s}` : c
  }

  return (
    <>
      <h1 className="page-title">주제별 보기</h1>

      <section className="section">
        <h2 className="section-title">대주제 · 소주제</h2>
        {categoryTree.length === 0 ? (
          <p className="page-sub">아직 category가 지정된 글이 없습니다.</p>
        ) : (
          <div className="category-grid">
            {categoryTree.map((cat) => (
              <div key={cat.category} className={`category-box ${c === cat.category ? 'active' : ''}`}>
                <Link to={`/tags?c=${encodeURIComponent(cat.category)}`} className="category-name">
                  {cat.category} <span className="count">{cat.count}</span>
                </Link>
                <div className="subject-list">
                  {cat.subjects.map((sub) => (
                    <Link
                      key={sub.name}
                      to={`/tags?c=${encodeURIComponent(cat.category)}&s=${encodeURIComponent(sub.name)}`}
                      className={`subject ${c === cat.category && s === sub.name ? 'active' : ''}`}
                    >
                      {sub.name} <span className="count">{sub.count}</span>
                    </Link>
                  ))}
                </div>
              </div>
            ))}
          </div>
        )}
      </section>

      <section className="section">
        <h2 className="section-title">태그</h2>
        <div className="tag-cloud">
          {allTags.map((t) => (
            <Link key={t} to={`/tags/${encodeURIComponent(t)}`} className={`tag tag-lg ${t === tag ? 'active' : ''}`}>
              #{t} <span className="count">{posts.filter((p) => p.tags.includes(t)).length}</span>
            </Link>
          ))}
        </div>
      </section>

      {heading && (
        <section className="section">
          <h2 className="section-title">
            {heading} <span className="count">{filtered.length}개</span>
          </h2>
          <div className="grid">
            {filtered.map((p) => (
              <PostCard key={p.slug} post={p} />
            ))}
          </div>
        </section>
      )}
    </>
  )
}
