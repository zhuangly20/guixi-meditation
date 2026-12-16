import type { GoalId } from '../data/assessments'

const goalMarks: Record<GoalId, string> = {
  sleep: '眠',
  anxiety: '安',
  emo: '情',
  stress: '松',
  focus: '专',
  body: '舒',
  pain: '缓',
  confidence: '信',
}

export function GuideIllustration({ goal }: { goal: GoalId }) {
  return (
    <svg className="guide-illustration" viewBox="0 0 140 140" aria-hidden="true">
      <circle cx="70" cy="69" r="62" className="guide-background" />
      <path d="M25 139c2-35 17-54 43-57h8c27 3 43 22 46 57" className="guide-coat" />
      <path d="M58 72v19c7 7 17 7 24 0V72" className="guide-skin" />
      <ellipse cx="70" cy="48" rx="25" ry="30" className="guide-skin" />
      <path d="M45 50c-4-24 7-37 27-37 20 0 30 15 25 39-3-6-5-15-5-21-12 9-27 12-42 9-1 4-2 7-5 10Z" className="guide-hair" />
      <path d="M47 43c-5-2-8 2-6 9 1 5 4 8 8 7M93 43c5-2 8 2 6 9-1 5-4 8-8 7" className="guide-skin guide-line" />
      <path d="M57 49h5M78 49h5" className="guide-face" />
      <path d="M65 62c4 3 8 3 12 0" className="guide-face" />
      <path d="m57 84 13 15 13-15M70 99v39M47 91l-9 47M94 90l10 48" className="guide-coat-line" />
      <path d="M42 99c-10 7-14 18-13 30 8 4 16 2 23-5l20-19" className="guide-coat" />
      <path d="M42 99c-10 7-14 18-13 30 8 4 16 2 23-5l20-19" className="guide-coat-line" />
      <rect x="83" y="76" width="39" height="51" rx="6" className="guide-clipboard" />
      <rect x="94" y="70" width="18" height="10" rx="4" className="guide-clip" />
      <text x="102.5" y="108" textAnchor="middle" className="guide-mark">{goalMarks[goal]}</text>
      <path d="M99 117h15" className="guide-clipboard-line" />
    </svg>
  )
}
