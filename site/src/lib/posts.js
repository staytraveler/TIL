// 저장소 루트의 26xx 폴더 아래 모든 md 파일을 빌드 시점에 문자열로 불러온다.
// 새 TIL 파일을 추가하면 다시 빌드할 때 자동으로 목록에 포함된다.
const files = import.meta.glob('../../../2[0-9][0-9][0-9]/**/*.md', {
  query: '?raw',
  import: 'default',
  eager: true,
})

// 간단한 frontmatter 파서 (--- 로 감싼 key: value 형식)
function parseFrontmatter(raw) {
  const match = raw.match(/^---\r?\n([\s\S]*?)\r?\n---\r?\n?/)
  if (!match) return { data: {}, body: raw }
  const data = {}
  for (const line of match[1].split(/\r?\n/)) {
    const m = line.match(/^(\w+)\s*:\s*(.*)$/)
    if (!m) continue
    let value = m[2].trim()
    if (value.startsWith('[') && value.endsWith(']')) {
      value = value.slice(1, -1).split(',').map((v) => v.trim()).filter(Boolean)
    }
    data[m[1]] = value
  }
  return { data, body: raw.slice(match[0].length) }
}

// 경로에서 날짜를 추론한다.
// 지원 형식: 260914.md(YYMMDD), 260921-25.md(기간), 1102.md(MMDD + 폴더 연도),
//           26104444.261026-30.md, 그 외는 주차 폴더(26101111)의 연월 + 끝 두 자리 일
function parseDate(path) {
  const segments = path.split('/')
  const filename = segments.at(-1).replace(/\.md$/, '')
  const top = segments.find((s) => /^\d{4}$/.test(s)) // 2609
  const weekFolder = segments.find((s) => /^\d{8}$/.test(s)) // 26101111
  const ym = (weekFolder || top || '').slice(0, 4)

  const name = filename.includes('.') ? filename.split('.').at(-1) : filename
  const [start, end] = name.split('-')

  let yy, mm, dd
  if (/^\d{6}$/.test(start)) {
    ;[yy, mm, dd] = [start.slice(0, 2), start.slice(2, 4), start.slice(4, 6)]
  } else if (/^\d{4}$/.test(start) && ym) {
    ;[yy, mm, dd] = [ym.slice(0, 2), start.slice(0, 2), start.slice(2, 4)]
  } else if (/^\d+$/.test(start) && ym) {
    ;[yy, mm, dd] = [ym.slice(0, 2), ym.slice(2, 4), start.slice(-2)]
  } else {
    return null
  }
  const date = new Date(2000 + +yy, +mm - 1, +dd)
  const endDate = end && /^\d{2}$/.test(end) ? new Date(2000 + +yy, +mm - 1, +end) : null
  return { date, endDate }
}

function extractTitle(body, fallback) {
  const heading = body.match(/^#\s+(.+)$/m)
  if (heading) return heading[1].trim()
  const firstLine = body.split(/\r?\n/).find((l) => l.trim())
  return firstLine ? firstLine.trim().slice(0, 60) : fallback
}

function weekOfMonth(date) {
  const first = new Date(date.getFullYear(), date.getMonth(), 1)
  const offset = (first.getDay() + 6) % 7 // 월요일 시작
  return Math.ceil((date.getDate() + offset) / 7)
}

export const posts = Object.entries(files)
  .map(([path, raw]) => {
    const relPath = path.replace(/^(\.\.\/)+/, '')
    const { data, body } = parseFrontmatter(raw)
    // frontmatter date(YYYY-MM-DD)는 로컬 날짜로 해석한다 (UTC로 읽혀 하루 밀리는 것 방지)
    const fm = typeof data.date === 'string' && data.date.match(/^(\d{4})-(\d{2})-(\d{2})$/)
    const parsed = fm
      ? { date: new Date(+fm[1], +fm[2] - 1, +fm[3]), endDate: null }
      : parseDate(relPath)
    if (!parsed) return null
    const { date, endDate } = parsed
    const slug = relPath.replace(/\.md$/, '').replace(/[/.]/g, '-')
    return {
      slug,
      path: relPath,
      title: data.title || extractTitle(body, relPath),
      category: data.category || '',
      subject: data.subject || '',
      tags: Array.isArray(data.tags) ? data.tags : data.tags ? [data.tags] : [],
      date,
      endDate,
      week: weekOfMonth(date),
      body,
      excerpt: body
        .replace(/```[\s\S]*?```/g, '')
        .replace(/[#>*`|_\-]/g, '')
        .replace(/\s+/g, ' ')
        .trim()
        .slice(0, 120),
    }
  })
  .filter(Boolean)
  .sort((a, b) => b.date - a.date)

export const allTags = [...new Set(posts.flatMap((p) => p.tags))].sort()

// 대주제(category) → 소주제(subject) → 글 수
export const categoryTree = (() => {
  const tree = new Map()
  for (const p of posts) {
    if (!p.category) continue
    if (!tree.has(p.category)) tree.set(p.category, new Map())
    const subjects = tree.get(p.category)
    const s = p.subject || '기타'
    subjects.set(s, (subjects.get(s) || 0) + 1)
  }
  return [...tree.entries()].map(([category, subjects]) => ({
    category,
    count: [...subjects.values()].reduce((a, b) => a + b, 0),
    subjects: [...subjects.entries()].map(([name, count]) => ({ name, count })),
  }))
})()

export function formatDate(post) {
  const d = post.date
  if (isNaN(d)) return ''
  const base = `${d.getFullYear()}.${String(d.getMonth() + 1).padStart(2, '0')}.${String(d.getDate()).padStart(2, '0')}`
  return post.endDate ? `${base} ~ ${String(post.endDate.getDate()).padStart(2, '0')}` : base
}

// 연 → 월 → 주차 단위로 묶는다
export function groupByMonth(list) {
  const groups = new Map()
  for (const post of list) {
    const key = `${post.date.getFullYear()}-${post.date.getMonth() + 1}`
    if (!groups.has(key)) {
      groups.set(key, {
        year: post.date.getFullYear(),
        month: post.date.getMonth() + 1,
        weeks: new Map(),
      })
    }
    const g = groups.get(key)
    if (!g.weeks.has(post.week)) g.weeks.set(post.week, [])
    g.weeks.get(post.week).push(post)
  }
  return [...groups.values()]
}
