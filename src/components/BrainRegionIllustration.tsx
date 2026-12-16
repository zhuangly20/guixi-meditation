import { useId } from 'react'
import type { GoalId } from '../data/assessments'

type BrainRegionIllustrationProps = {
  goal: GoalId
}

type Region = {
  x: number
  y: number
  label: string
  labelY: number
  details: string[]
}

const regions: Record<GoalId, Region[]> = {
  sleep: [{ x: 92, y: 76, label: '下丘脑', labelY: 55, details: ['睡眠—觉醒节律', '更容易失调'] }],
  anxiety: [{ x: 102, y: 74, label: '杏仁核', labelY: 62, details: ['威胁警报更敏感', '担忧更难停下'] }],
  emo: [{ x: 96, y: 62, label: '默认模式网络', labelY: 55, details: ['反复自我思考', '反刍更易持续'] }],
  stress: [{ x: 92, y: 76, label: '下丘脑', labelY: 55, details: ['启动应激反应', '促使皮质醇升高'] }],
  focus: [
    { x: 119, y: 54, label: '前额叶', labelY: 36, details: ['持续注意更费力'] },
    { x: 99, y: 65, label: '前扣带皮层', labelY: 102, details: ['更难察觉走神'] },
  ],
  body: [{ x: 78, y: 92, label: '脑干', labelY: 67, details: ['参与自主神经调节', '身体难以松弛'] }],
  pain: [
    { x: 94, y: 61, label: '岛叶', labelY: 36, details: ['身体不适更突出'] },
    { x: 105, y: 69, label: '前扣带皮层', labelY: 102, details: ['疼痛困扰增加'] },
  ],
  confidence: [{ x: 109, y: 54, label: '内侧前额叶', labelY: 55, details: ['自我评价偏消极', '更容易怀疑自己'] }],
}

export function BrainRegionIllustration({ goal }: BrainRegionIllustrationProps) {
  const id = useId().replace(/:/g, '')
  const activeRegions = regions[goal]

  return (
    <svg
      className={`brain-illustration brain-illustration-${goal}`}
      viewBox="0 0 320 180"
      role="img"
      aria-label={activeRegions.map((region) => `${region.label}：${region.details.join('，')}`).join('；')}
    >
      <defs>
        <radialGradient id={`brain-halo-${id}`} cx="45%" cy="42%" r="64%">
          <stop offset="0%" stopColor="#f4d8a9" stopOpacity=".72" />
          <stop offset="100%" stopColor="#e8edd9" stopOpacity=".08" />
        </radialGradient>
      </defs>
      <path
        d="M21 123C3 91 20 36 60 17c39-18 89-1 105 35 16 38-8 86-48 99-39 12-77 0-96-28Z"
        fill={`url(#brain-halo-${id})`}
      />
      <path
        d="M32 151c1-24 12-41 30-51-13-12-19-30-15-48 5-26 25-40 49-37 24 2 40 19 42 41 1 7 0 12-2 18l12 11-12 7c0 15-10 24-25 22l-3 37"
        className="brain-head-fill"
      />
      <path
        d="M32 151c1-24 12-41 30-51-13-12-19-30-15-48 5-26 25-40 49-37 24 2 40 19 42 41 1 7 0 12-2 18l12 11-12 7c0 15-10 24-25 22l-3 37"
        className="brain-line"
      />
      <path
        d="M62 82c-11-7-13-20-7-29-2-13 11-24 23-21 9-11 25-7 31 3 13-1 24 10 21 22 9 8 5 23-6 27-6 10-20 12-29 5-12 7-26 1-33-7Z"
        className="brain-shape"
      />
      <g className="brain-folds">
        <path d="M64 52c7-5 15-2 16 5M84 33c-1 8 4 12 11 12M108 38c-7 4-8 12-3 17M56 66c8-4 16 0 17 8M80 56c-5 6-3 14 4 17M104 58c9-5 19 1 18 10M88 84c1-8 8-12 16-10M63 81c5-1 10 2 12 7" />
      </g>
      <path d="M75 86c-1 9 1 17 6 24M82 103l-8 10" className="brain-line brain-thin" />
      <path d="M129 86c-3 2-6 2-9 0M122 99c4 2 8 2 11-1" className="brain-line brain-thin" />
      {activeRegions.map((region) => (
        <g key={region.label} className="brain-region">
          <path
            d={`M${region.x + 5} ${region.y - 2}C${region.x + 28} ${region.y - 8} 146 ${region.labelY + 4} 156 ${region.labelY + 4}`}
            className="brain-leader"
          />
          <circle cx={region.x} cy={region.y} r="11" className="brain-region-halo" />
          <circle cx={region.x} cy={region.y} r="5" className="brain-region-dot" />
          <text x="163" y={region.labelY} className="brain-label">{region.label}</text>
          {region.details.map((detail, index) => (
            <text key={detail} x="163" y={region.labelY + 20 + index * 18} className="brain-detail">{detail}</text>
          ))}
        </g>
      ))}
      <path d="M279 135c7-9 18-8 22 0-9 1-17 6-20 14M284 152c-1-8 2-16 9-23" className="brain-leaf" />
    </svg>
  )
}
