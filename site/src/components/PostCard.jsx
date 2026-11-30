import { Link } from 'react-router-dom'
import { formatDate } from '../lib/posts.js'

export default function PostCard({ post, compact = false }) {
  return (
    <Link to={`/post/${post.slug}`} className={`card ${compact ? 'card-compact' : ''}`}>
      <div className="card-top">
        <span className="card-date">{formatDate(post)}</span>
        {post.category && (
          <span className="badge">
            {post.category}
            {post.subject && ` · ${post.subject}`}
          </span>
        )}
      </div>
      <div className="card-title">{post.title}</div>
      {!compact && post.excerpt && <div className="card-excerpt">{post.excerpt}</div>}
      {post.tags.length > 0 && (
        <div className="tags">
          {post.tags.map((t) => (
            <span key={t} className="tag">#{t}</span>
          ))}
        </div>
      )}
    </Link>
  )
}
