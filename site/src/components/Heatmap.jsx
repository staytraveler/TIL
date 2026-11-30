import { useNavigate } from 'react-router-dom'

const DAY = 24 * 60 * 60 * 1000
const key = (d) => `${d.getFullYear()}-${d.getMonth() + 1}-${d.getDate()}`

// GitHub 잔디처럼 날짜별 기록 여부를 보여 준다. (기간 글은 기간 전체를 채운다)
export default function Heatmap({ posts }) {
  const navigate = useNavigate()
  if (posts.length === 0) return null

  const byDay = new Map()
  for (const p of posts) {
    const last = p.endDate || p.date
    for (let t = p.date.getTime(); t <= last.getTime(); t += DAY) {
      const k = key(new Date(t))
      if (!byDay.has(k)) byDay.set(k, [])
      byDay.get(k).push(p)
    }
  }

  const earliest = new Date(Math.min(...posts.map((p) => p.date)))
  const today = new Date()
  const start = new Date(earliest.getFullYear(), earliest.getMonth(), 1)
  start.setDate(start.getDate() - ((start.getDay() + 6) % 7)) // 월요일로 맞춤

  const weeks = []
  for (let d = new Date(start); d <= today; ) {
    const week = []
    for (let i = 0; i < 7; i++) {
      week.push(new Date(d))
      d = new Date(d.getTime() + DAY)
    }
    weeks.push(week)
  }

  return (
    <div className="heatmap-wrap">
      <div className="heatmap">
        {weeks.map((week, wi) => (
          <div className="heatmap-col" key={wi}>
            {week.map((d) => {
              const list = byDay.get(key(d)) || []
              const future = d > today
              const level = future ? 'future' : list.length ? 'on' : 'off'
              return (
                <button
                  key={key(d)}
                  className={`cell cell-${level}`}
                  title={`${d.getMonth() + 1}/${d.getDate()}${list.length ? ' · ' + list[0].title : ''}`}
                  onClick={() => list.length && navigate(`/post/${list[0].slug}`)}
                  disabled={!list.length}
                />
              )
            })}
          </div>
        ))}
      </div>
      <div className="heatmap-legend">
        <span className="cell cell-off" /> 기록 없음 <span className="cell cell-on" /> 기록 있음
      </div>
    </div>
  )
}
