import { useId } from 'react'
import type { GoalId } from '../data/assessments'

type SummaryItem = {
  id: GoalId
  label: string
  score: number
}

type SummaryInsightsProps = {
  items: SummaryItem[]
}

function RadarChart({ items }: { items: SummaryItem[] }) {
  const center = { x: 150, y: 105 }
  const radius = 65
  const angles = [-90, 30, 150].map((angle) => angle * Math.PI / 180)
  const point = (index: number, scale: number) => ({
    x: center.x + Math.cos(angles[index]) * radius * scale,
    y: center.y + Math.sin(angles[index]) * radius * scale,
  })
  const points = (scale: number) => angles.map((_, index) => {
    const { x, y } = point(index, scale)
    return `${x},${y}`
  }).join(' ')
  const valuePoints = items.map((item, index) => point(index, Math.max(item.score, 6) / 100))
  const labelPositions = [
    { x: 150, y: 22, anchor: 'middle' },
    { x: 246, y: 130, anchor: 'start' },
    { x: 54, y: 130, anchor: 'end' },
  ] as const

  return (
    <div className="radar-wrap">
      <svg className="summary-radar" viewBox="0 0 300 220" role="img" aria-label={items.map((item) => `${item.label} ${item.score} 分`).join('；')}>
        {[1, 0.66, 0.33].map((scale) => <circle key={scale} cx={center.x} cy={center.y} r={radius * scale} className="radar-grid" />)}
        {angles.map((_, index) => {
          const end = point(index, 1)
          return <line key={index} x1={center.x} y1={center.y} x2={end.x} y2={end.y} className="radar-axis" />
        })}
        <polygon points={points(0.8)} className="radar-target" />
        <polygon points={valuePoints.map(({ x, y }) => `${x},${y}`).join(' ')} className="radar-value" />
        {valuePoints.map(({ x, y }, index) => <circle key={items[index].id} cx={x} cy={y} r="4.5" className="radar-point" />)}
        {items.map((item, index) => {
          const position = labelPositions[index]
          return (
            <text key={item.id} x={position.x} y={position.y} textAnchor={position.anchor} className="radar-label">
              {item.label}<tspan className="radar-score"> {item.score}</tspan>
            </text>
          )
        })}
      </svg>
      <div className="radar-legend" aria-hidden="true"><span className="is-current">当前</span><span className="is-target">目标</span></div>
    </div>
  )
}

function CompactScores({ items }: { items: SummaryItem[] }) {
  const targetScore = 80
  return (
    <div className={`compact-scores compact-scores-${items.length}`} aria-label={`各项状态得分，目标值 ${targetScore} 分`}>
      {items.map((item) => (
        <div className="compact-score" key={item.id}>
          <div><span>{item.label}</span><strong>{item.score}<small> 分</small></strong></div>
          <span className="compact-score-track-wrap">
            <span className="compact-score-target-label" style={{ left: `${targetScore}%` }}>目标 {targetScore}</span>
            <span className="compact-score-track" aria-hidden="true">
              <i style={{ transform: `scaleX(${item.score / 100})` }} />
              <b className="compact-score-target" style={{ left: `${targetScore}%` }} />
            </span>
          </span>
        </div>
      ))}
    </div>
  )
}

export function SummaryInsights({ items }: SummaryInsightsProps) {
  const id = useId().replace(/:/g, '')
  return (
    <section className="assessment-summary" aria-labelledby="assessment-summary-heading">
      <span className="section-label">评测汇总</span>
      <h1 id="assessment-summary-heading">这是你的状态起点</h1>
      <p className="section-description">分数只描述现在。接下来的练习，会让变化有迹可循。</p>

      <div className="summary-overview">
        {items.length === 3 ? <RadarChart items={items} /> : <CompactScores items={items} />}
      </div>

      <div className="improvement-panel">
        <div className="improvement-copy">
          <strong>我们预计你将在 2 周至 8 周内感受到明显的效果。</strong>
        </div>
        <svg className="improvement-chart" viewBox="0 0 320 138" role="img" aria-label="改善节奏示意：现在开始，2 周至 8 周逐步感受变化">
          <defs>
            <linearGradient id={`hope-line-${id}`} x1="0" y1="0" x2="1" y2="0">
              <stop offset="0%" stopColor="#d7a269" />
              <stop offset="100%" stopColor="#567b62" />
            </linearGradient>
          </defs>
          <path d="M28 102C82 99 93 85 119 80S180 63 206 51 267 31 292 23" className="improvement-line" stroke={`url(#hope-line-${id})`} />
          {[{ x: 28, y: 102, label: '现在' }, { x: 119, y: 80, label: '2 周' }, { x: 206, y: 51, label: '4 周' }, { x: 292, y: 23, label: '8 周' }].map((point, index) => (
            <g key={point.label}>
              <circle cx={point.x} cy={point.y} r={index === 3 ? 6 : 4.5} className={index === 3 ? 'improvement-point is-last' : 'improvement-point'} />
              <text x={point.x} y="128" textAnchor="middle" className="improvement-label">{point.label}</text>
            </g>
          ))}
        </svg>
      </div>
    </section>
  )
}
