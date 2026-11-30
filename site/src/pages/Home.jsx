import { Link } from 'react-router-dom'
import { posts } from '../lib/posts.js'
import PostCard from '../components/PostCard.jsx'
import Heatmap from '../components/Heatmap.jsx'
import { periods, formatPeriod } from '../data/periods.js'

export default function Home() {
  const now = new Date()
  const thisMonth = posts.filter(
    (p) => p.date.getFullYear() === now.getFullYear() && p.date.getMonth() === now.getMonth(),
  ).length
  const months = new Set(posts.map((p) => `${p.date.getFullYear()}-${p.date.getMonth()}`)).size

  return (
    <>
      <section className="hero">
        <h1>Today I Learned</h1>
        <p>매일 배운 내용을 기록합니다.</p>
      </section>

      <section className="section">
        <h2 className="section-title">학습 이력</h2>
        <div className="timeline">
          {[...periods].reverse().map((p) => {
            const now = new Date()
            const ongoing = !p.end || new Date(p.end) >= now
            return (
              <div key={p.start} className={`timeline-item ${ongoing ? 'ongoing' : ''}`}>
                <div className="timeline-date">{formatPeriod(p)}</div>
                <div className="timeline-body">
                  <span className="badge">{p.type}</span>
                  <strong>{p.place}</strong>
                  <span className="timeline-course">{p.course}</span>
                </div>
              </div>
            )
          })}
        </div>
      </section>

      <section className="stats">
        <div className="stat">
          <div className="stat-num">{posts.length}</div>
          <div className="stat-label">전체 기록</div>
        </div>
        <div className="stat">
          <div className="stat-num">{thisMonth}</div>
          <div className="stat-label">이번 달</div>
        </div>
        <div className="stat">
          <div className="stat-num">{months}</div>
          <div className="stat-label">기록한 달</div>
        </div>
      </section>

      <section className="section">
        <h2 className="section-title">학습 잔디</h2>
        <Heatmap posts={posts} />
      </section>

      <section className="section">
        <div className="section-head">
          <h2 className="section-title">최근 기록</h2>
          <Link to="/archive" className="more">전체 보기 →</Link>
        </div>
        <div className="grid">
          {posts.slice(0, 6).map((p) => (
            <PostCard key={p.slug} post={p} />
          ))}
        </div>
      </section>
    </>
  )
}
