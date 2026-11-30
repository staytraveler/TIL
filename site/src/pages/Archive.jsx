import { posts, groupByMonth } from '../lib/posts.js'
import PostCard from '../components/PostCard.jsx'

const WEEK_NAMES = ['', '첫째', '둘째', '셋째', '넷째', '다섯째', '여섯째']

export default function Archive() {
  const groups = groupByMonth(posts)

  return (
    <>
      <h1 className="page-title">전체 목록</h1>
      <p className="page-sub">총 {posts.length}개의 기록</p>
      {groups.map((g, gi) => (
        <section key={`${g.year}-${g.month}`} className="month">
          <h2 className="month-title">
            {g.year}년 {g.month}월
          </h2>
          {[...g.weeks.entries()].map(([week, list]) => (
            <details key={week} className="week" open={gi === 0}>
              <summary>
                {WEEK_NAMES[week]} 주 <span className="count">{list.length}</span>
              </summary>
              <div className="week-list">
                {list.map((p) => (
                  <PostCard key={p.slug} post={p} compact />
                ))}
              </div>
            </details>
          ))}
        </section>
      ))}
    </>
  )
}
