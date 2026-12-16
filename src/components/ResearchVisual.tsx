import { useId } from 'react'
import type { GoalId } from '../data/assessments'

type BarStudy = {
  title: string
  note: string
  firstLabel: string
  firstValue: number
  secondLabel: string
  secondValue: number
}

const barStudies: Partial<Record<GoalId, BarStudy>> = {
  body: { title: '症状严重度下降', note: '降幅越大越好', firstLabel: '正念训练', firstValue: 26.4, secondLabel: '支持小组', secondValue: 6.2 },
  pain: { title: '疼痛困扰达到临床意义改善', note: '比例越高越好', firstLabel: '正念减压', firstValue: 43.6, secondLabel: '常规照护', secondValue: 26.6 },
}

function LineChart({ goal, id }: { goal: 'sleep' | 'focus'; id: string }) {
  const isSleep = goal === 'sleep'
  const title = isSleep ? '失眠时长减少' : '阅读成绩提升幅度'
  const unit = isSleep ? '分钟' : '个百分点'
  const value = isSleep ? '44' : '+16'
  const duration = isSleep ? '8 周' : '2 周'
  const startY = 178
  const endY = 70

  return (
    <svg className="evidence-chart" viewBox="0 0 320 250">
      <defs>
        <linearGradient id={`evidence-line-${id}`} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#d7a269" />
          <stop offset="100%" stopColor="#567b62" />
        </linearGradient>
        <linearGradient id={`evidence-area-${id}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#8fa98c" stopOpacity=".28" />
          <stop offset="100%" stopColor="#8fa98c" stopOpacity=".02" />
        </linearGradient>
      </defs>
      <text x="18" y="28" className="evidence-title">{title}</text>
      <line x1="45" y1="70" x2="285" y2="70" className="evidence-grid" />
      <line x1="45" y1="178" x2="285" y2="178" className="evidence-grid" />
      <line x1="45" y1="202" x2="285" y2="202" className="evidence-axis" />
      <path d="M64 178L260 70L260 178Z" fill={`url(#evidence-area-${id})`} />
      <path pathLength="1" d={`M64 ${startY}L260 ${endY}`} className="evidence-line" stroke={`url(#evidence-line-${id})`} />
      <circle cx="64" cy={startY} r="6" className="evidence-point evidence-point-start" />
      <circle cx="260" cy={endY} r="7" className="evidence-point" />
      <text x="64" y={startY - 16} textAnchor="middle" className="evidence-value-small">0 {unit}</text>
      <text x="260" y={endY - 18} textAnchor="middle" className="evidence-value">{value} {unit}</text>
      <text x="64" y="232" textAnchor="middle" className="evidence-label">基线</text>
      <text x="260" y="232" textAnchor="middle" className="evidence-label">{duration}</text>
    </svg>
  )
}

function ComparisonChart({ study }: { study: BarStudy }) {
  const bars = [
    { x: 78, label: study.firstLabel, value: study.firstValue, className: 'is-primary' },
    { x: 194, label: study.secondLabel, value: study.secondValue, className: 'is-secondary' },
  ]
  return (
    <svg className="evidence-chart" viewBox="0 0 320 250">
      <text x="18" y="28" className="evidence-title">{study.title}</text>
      {[65, 125, 185].map((y, index) => <line key={y} x1="45" y1={y} x2="290" y2={y} className={index === 2 ? 'evidence-axis' : 'evidence-grid'} />)}
      <text x="36" y="68" textAnchor="end" className="evidence-tick">100%</text>
      <text x="36" y="128" textAnchor="end" className="evidence-tick">50%</text>
      <text x="36" y="188" textAnchor="end" className="evidence-tick">0</text>
      {bars.map((bar) => {
        const height = bar.value * 1.2
        const y = 185 - height
        return (
          <g key={bar.label} className={`evidence-bar ${bar.className}`}>
            <rect x={bar.x} y={y} width="54" height={height} rx="12" />
            <text x={bar.x + 27} y={y - 12} textAnchor="middle" className="evidence-value">{bar.value}%</text>
            <text x={bar.x + 27} y="222" textAnchor="middle" className="evidence-label">{bar.label}</text>
          </g>
        )
      })}
    </svg>
  )
}

export function ResearchVisual({ goal }: { goal: GoalId }) {
  const id = useId().replace(/:/g, '')
  const barStudy = barStudies[goal]
  if (barStudy) return <div className={`research-visual research-visual-${goal}`} aria-hidden="true"><ComparisonChart study={barStudy} /></div>
  if (goal === 'sleep' || goal === 'focus') {
    return <div className={`research-visual research-visual-${goal}`} aria-hidden="true"><LineChart goal={goal} id={id} /></div>
  }

  if (goal === 'stress') {
    return (
      <div className="research-visual research-visual-stress" aria-hidden="true">
        <svg className="evidence-chart" viewBox="0 0 320 220">
          <text x="160" y="30" textAnchor="middle" className="evidence-title">8 周正念课程后</text>
          <text x="160" y="78" textAnchor="middle" className="evidence-stress-label">每 100 人中，出现心理困扰的人数</text>
          <text x="78" y="145" textAnchor="middle" className="evidence-stress-number is-before">57</text>
          <path d="M126 125h66m-10-10 10 10-10 10" className="anxiety-release-arrow" />
          <text x="244" y="145" textAnchor="middle" className="evidence-stress-number is-after">37</text>
          <text x="78" y="178" textAnchor="middle" className="evidence-label">常规支持</text>
          <text x="244" y="178" textAnchor="middle" className="evidence-label">正念课程</text>
        </svg>
      </div>
    )
  }

  if (goal === 'emo') {
    return (
      <div className="research-visual research-visual-emo" aria-hidden="true">
        <svg className="evidence-chart" viewBox="0 0 320 220">
          <text x="18" y="28" className="evidence-title">抑郁复发相对风险</text>
          <text x="302" y="28" textAnchor="end" className="evidence-note">对照组 = 100</text>
          <text x="18" y="82" className="evidence-label">对照组</text>
          <rect x="110" y="62" width="158" height="25" rx="12.5" className="emo-risk-bar is-control" />
          <text x="302" y="82" textAnchor="end" className="emo-risk-value">100</text>
          <text x="18" y="132" className="evidence-label">正念认知疗法</text>
          <rect x="110" y="112" width="109" height="25" rx="12.5" className="emo-risk-bar is-mindful" />
          <text x="302" y="132" textAnchor="end" className="emo-risk-value is-mindful">69</text>
          <rect x="94" y="168" width="132" height="35" rx="17.5" className="emo-risk-tag" />
          <path d="M116 176v14m-5-5 5 5 5-5" className="confidence-bubble-mark is-after" />
          <text x="169" y="193" textAnchor="middle" className="emo-risk-tag-copy">降低 31%</text>
        </svg>
      </div>
    )
  }

  if (goal === 'anxiety') {
    return (
      <div className="research-visual research-visual-anxiety" aria-hidden="true">
        <svg className="evidence-chart evidence-simple-result" viewBox="0 0 320 220">
          <text x="160" y="28" textAnchor="middle" className="evidence-title">8 周正念减压</text>
          <circle cx="160" cy="122" r="72" className="meditation-aura" />
          <circle cx="160" cy="87" r="23" className="meditation-face" />
          <path d="M150 85h6m8 0h6M154 97q6 5 12 0" className="meditation-features" />
          <path d="M137 122q23-22 46 0l9 38h-64Z" className="meditation-body" />
          <path d="M138 123q-20 15-21 36m65-36q20 15 21 36M117 159q23 1 43 16 20-15 43-16" className="meditation-limbs" />
          <path d="M160 175q-22-25-49-10-4 26 49 23 53 3 49-23-27-15-49 10Z" className="meditation-legs" />
        </svg>
      </div>
    )
  }

  return (
    <div className="research-visual research-visual-confidence" aria-hidden="true">
      <svg className="evidence-chart" viewBox="0 0 320 220">
        <text x="160" y="30" textAnchor="middle" className="evidence-title">12 周正念课程</text>
        <rect x="24" y="68" width="112" height="82" rx="23" className="confidence-bubble is-before" />
        <rect x="184" y="68" width="112" height="82" rx="23" className="confidence-bubble is-after" />
        <text x="80" y="119" textAnchor="middle" className="confidence-bubble-copy">我不行</text>
        <text x="240" y="119" textAnchor="middle" className="confidence-bubble-copy">我可以试试</text>
        <path d="m46 80 12 12m0-12L46 92" className="confidence-bubble-mark is-before" />
        <path d="m258 82 6 6 11-13" className="confidence-bubble-mark is-after" />
        <path d="M146 109h28m-8-8 8 8-8 8" className="anxiety-release-arrow" />
        <text x="80" y="181" textAnchor="middle" className="evidence-label">自我否定</text>
        <text x="240" y="181" textAnchor="middle" className="evidence-label">积极看待自己</text>
      </svg>
    </div>
  )
}
