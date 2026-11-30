import { useMemo } from 'react'
import { Link, useParams } from 'react-router-dom'
import ReactMarkdown from 'react-markdown'
import remarkGfm from 'remark-gfm'
import rehypeHighlight from 'rehype-highlight'
import rehypeSlug from 'rehype-slug'
import GithubSlugger from 'github-slugger'
import { posts, formatDate } from '../lib/posts.js'
import { findPeriod } from '../data/periods.js'
import 'highlight.js/styles/github-dark.css'

// 코드블록 밖의 ##, ### 제목으로 목차를 만든다 (id는 rehype-slug와 같은 규칙)
function buildToc(body) {
  const slugger = new GithubSlugger()
  const toc = []
  let inCode = false
  for (const line of body.split(/\r?\n/)) {
    if (line.trim().startsWith('```')) inCode = !inCode
    if (inCode) continue
    const m = line.match(/^(#{1,3})\s+(.+)$/)
    if (!m) continue
    const text = m[2].replace(/[*`]/g, '').trim()
    const id = slugger.slug(text)
    if (m[1].length > 1) toc.push({ level: m[1].length, text, id })
  }
  return toc
}

export default function Post() {
  const { slug } = useParams()
  const index = posts.findIndex((p) => p.slug === slug)
  const post = posts[index]
  const toc = useMemo(() => (post ? buildToc(post.body) : []), [post])

  if (!post) return <p className="empty">글을 찾을 수 없습니다.</p>

  const period = findPeriod(post.date)
  const newer = posts[index - 1]
  const older = posts[index + 1]

  return (
    <div className="post-layout">
      <article className="post">
        <div className="post-meta">
          <span>{formatDate(post)}</span>
          {post.category && (
            <Link to={`/tags?c=${encodeURIComponent(post.category)}`} className="badge">
              {post.category}
              {post.subject && ` · ${post.subject}`}
            </Link>
          )}
          {period && (
            <span className="post-period">
              📍 {period.type} · {period.place}
            </span>
          )}
          <span className="post-path">{post.path}</span>
        </div>
        {post.tags.length > 0 && (
          <div className="tags">
            {post.tags.map((t) => (
              <Link key={t} to={`/tags/${encodeURIComponent(t)}`} className="tag">#{t}</Link>
            ))}
          </div>
        )}
        <div className="markdown">
          <ReactMarkdown remarkPlugins={[remarkGfm]} rehypePlugins={[rehypeSlug, rehypeHighlight]}>
            {post.body}
          </ReactMarkdown>
        </div>
        <nav className="post-nav">
          {older ? (
            <Link to={`/post/${older.slug}`} className="post-nav-item">
              <span>← 이전 글</span>
              <strong>{older.title}</strong>
            </Link>
          ) : <span />}
          {newer ? (
            <Link to={`/post/${newer.slug}`} className="post-nav-item right">
              <span>다음 글 →</span>
              <strong>{newer.title}</strong>
            </Link>
          ) : <span />}
        </nav>
      </article>
      {toc.length > 0 && (
        <aside className="toc">
          <div className="toc-title">목차</div>
          {toc.map((h, i) => (
            <a
              key={i}
              className={`toc-item level-${h.level}`}
              onClick={(e) => {
                e.preventDefault()
                document.getElementById(h.id)?.scrollIntoView({ behavior: 'smooth' })
              }}
              href={`#${h.id}`}
            >
              {h.text}
            </a>
          ))}
        </aside>
      )}
    </div>
  )
}
