// 학습 이력: 기간별로 어디서(어떻게) 공부했는지 기록한다.
// 새 기간이 생기면 이 배열에 추가하면 홈 화면과 글 상세에 자동 반영된다.
//   start / end : YYYY-MM-DD (진행 중이면 end를 비워 둔다)
//   type        : '교육과정' | '독학' | '프로젝트' 등 자유롭게
//   place       : 장소·기관
//   course      : 과정명 / 내용
export const periods = [
  {
    start: '2026-09-01',
    end: '2027-01-15',
    type: '교육과정',
    place: '청년취업사관학교 동대문캠퍼스',
    course: '4기 AI Agent 풀스택 과정 (운영사: 솔트룩스)',
  },
]

function toDate(s) {
  if (!s) return null
  const [y, m, d] = s.split('-').map(Number)
  return new Date(y, m - 1, d)
}

// 특정 날짜가 속한 학습 기간을 찾는다
export function findPeriod(date) {
  return periods.find((p) => {
    const start = toDate(p.start)
    const end = toDate(p.end)
    return date >= start && (!end || date <= end)
  })
}

export function formatPeriod(p) {
  const f = (s) => s.slice(2).replaceAll('-', '.')
  return `${f(p.start)} ~ ${p.end ? f(p.end) : '진행 중'}`
}
