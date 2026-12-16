import { useEffect, useId, useRef, useState } from 'react'

type ScoreGaugeProps = {
  score: number
  goalLabel: string
  evaluation: string
}

const frameCount = 18
const frameInterval = 16

export function ScoreGauge({ score, goalLabel, evaluation }: ScoreGaugeProps) {
  const id = useId().replace(/:/g, '')
  const [displayScore, setDisplayScore] = useState(0)
  const timerRef = useRef<number | null>(null)

  useEffect(() => {
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (reduceMotion || score === 0) {
      timerRef.current = window.setTimeout(() => setDisplayScore(score), 0)
    } else {
      let frame = 0
      const tick = () => {
        frame += 1
        const progress = Math.min(frame / frameCount, 1)
        const eased = 1 - (1 - progress) ** 3
        setDisplayScore(Math.round(score * eased))
        if (progress < 1) timerRef.current = window.setTimeout(tick, frameInterval)
      }
      timerRef.current = window.setTimeout(tick, frameInterval)
    }
    return () => {
      if (timerRef.current !== null) window.clearTimeout(timerRef.current)
    }
  }, [score])

  const angle = -90 + displayScore * 1.8
  const tone = score >= 67 ? 'good' : score >= 34 ? 'medium' : 'low'

  return (
    <div className={`score-gauge score-${tone}`}>
      <span className="score-gauge-evaluation">{evaluation}</span>
      <div className="score-gauge-body">
        <span className="gauge-endnote gauge-endnote-low"><strong>0</strong><small>需要关注</small></span>
        <svg
          viewBox="0 0 200 144"
          role="img"
          aria-label={`${goalLabel}状态得分 ${score} 分，满分 100 分，${evaluation}`}
        >
          <defs>
            <linearGradient id={`gauge-color-${id}`} x1="0" y1="0" x2="1" y2="0">
              <stop offset="0%" stopColor="#d88478" />
              <stop offset="48%" stopColor="#e2b36f" />
              <stop offset="100%" stopColor="#719777" />
            </linearGradient>
          </defs>
          <path d="M25 94A75 75 0 0 1 175 94" className="gauge-track" />
          <path
            d="M25 94A75 75 0 0 1 175 94"
            className="gauge-color"
            stroke={`url(#gauge-color-${id})`}
          />
          {[0, 25, 50, 75, 100].map((tick) => {
            const tickAngle = (-180 + tick * 1.8) * (Math.PI / 180)
            const x1 = 100 + Math.cos(tickAngle) * 62
            const y1 = 94 + Math.sin(tickAngle) * 62
            const x2 = 100 + Math.cos(tickAngle) * 67
            const y2 = 94 + Math.sin(tickAngle) * 67
            return <line key={tick} x1={x1} y1={y1} x2={x2} y2={y2} className="gauge-tick" />
          })}
          <g className="gauge-needle" style={{ transform: `rotate(${angle}deg)` }}>
            <path d="M100 91L96 39Q100 32 104 39Z" className="gauge-needle-shape" />
          </g>
          <circle cx="100" cy="94" r="9" className="gauge-pivot" />
          <circle cx="100" cy="94" r="3" className="gauge-pivot-center" />
          <text x="100" y="132" textAnchor="middle" className="gauge-number">
            {displayScore}<tspan className="gauge-total"> 分</tspan>
          </text>
        </svg>
        <span className="gauge-endnote gauge-endnote-high"><strong>100</strong><small>状态较好</small></span>
      </div>
      <div className="gauge-labels"><span>总分越高，状态越好</span></div>
    </div>
  )
}
