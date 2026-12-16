import { useState } from 'react'
import type { LucideIcon } from 'lucide-react'
import {
  ArrowRight,
  Check,
  CloudSun,
  Flower2,
  Focus,
  HandHeart,
  HeartHandshake,
  MoonStar,
  Sprout,
  Wind,
} from 'lucide-react'
import { OnboardingHeader } from './components/OnboardingHeader'
import { AssessmentFlow } from './components/AssessmentFlow'
import { AtmosphereBackground } from './components/AtmosphereBackground'
import type { GoalId } from './data/assessments'
import './App.css'

type Goal = {
  id: GoalId
  label: string
  subtitle: string
  icon: LucideIcon
}

type Screen = 'goals' | 'success' | 'assessment'

const goals: Goal[] = [
  { id: 'sleep', label: '睡得更好', subtitle: '改善入睡和睡眠质量', icon: MoonStar },
  { id: 'anxiety', label: '缓解焦虑', subtitle: '减少紧张和担忧', icon: CloudSun },
  { id: 'emo', label: '缓解 emo', subtitle: '改善低落情绪', icon: HeartHandshake },
  { id: 'stress', label: '释放压力', subtitle: '缓解紧绷和疲惫', icon: Wind },
  { id: 'focus', label: '提升专注', subtitle: '减少分心，专心做事', icon: Focus },
  { id: 'body', label: '放松身体', subtitle: '缓解肌肉紧绷', icon: Flower2 },
  { id: 'pain', label: '减少疼痛', subtitle: '减轻疼痛带来的困扰', icon: HandHeart },
  { id: 'confidence', label: '增强信心', subtitle: '减少自我怀疑', icon: Sprout },
]

export default function App() {
  const [selectedIds, setSelectedIds] = useState<GoalId[]>([])
  const [notice, setNotice] = useState('')
  const [screen, setScreen] = useState<Screen>('goals')

  const selectedGoals = goals.filter((goal) => selectedIds.includes(goal.id))

  function toggleGoal(id: GoalId) {
    const isSelected = selectedIds.includes(id)
    if (!isSelected && selectedIds.length >= 3) {
      setNotice('最多选 3 项。先取消一项，再选择其他目标。')
      return
    }
    setNotice('')
    setSelectedIds(isSelected ? selectedIds.filter((selectedId) => selectedId !== id) : [...selectedIds, id])
  }

  if (screen === 'success') {
    return (
      <div className="page-stage">
        <main className="onboarding-shell result-shell">
          <AtmosphereBackground />
          <OnboardingHeader />
          <section className="success-content" aria-labelledby="success-heading">
            <div className="success-visual" aria-hidden="true">
              <span className="confetti confetti-one" />
              <span className="confetti confetti-two" />
              <span className="confetti confetti-three" />
              <span className="confetti confetti-four" />
              <div className="success-badge"><Check /></div>
            </div>
            <h1 id="success-heading">恭喜，你确定了目标</h1>
            <p className="success-description">接下来会了解你目前的状态，再推荐适合你的练习。</p>
            <div className="success-goals">
              <span className="success-goals-label">你的目标</span>
              <div className="selected-summary" aria-label="已选择的目标">
                {selectedGoals.map((goal) => <span key={goal.id}>{goal.label}</span>)}
              </div>
            </div>
          </section>
          <footer className="footer-action">
            <button type="button" className="start-button" onClick={() => setScreen('assessment')}>
              <span>继续</span><ArrowRight aria-hidden="true" />
            </button>
          </footer>
        </main>
      </div>
    )
  }

  if (screen === 'assessment') {
    return <AssessmentFlow selectedGoals={selectedGoals} onBackToGoals={() => setScreen('success')} />
  }

  return (
    <div className="page-stage">
      <main className="onboarding-shell">
        <AtmosphereBackground />
        <OnboardingHeader />

        <div className="onboarding-content">
          <section className="goal-intro" aria-labelledby="goal-heading">
            <h1 id="goal-heading">你想通过冥想改善什么？</h1>
            <p>选 1–3 项，我们会按你的选择推荐练习。</p>
          </section>

          <fieldset className="goal-fieldset">
            <legend className="sr-only">选择你想改善的方向，最多三项</legend>
            <div className="goal-grid">
              {goals.map((goal) => {
                const Icon = goal.icon
                const isSelected = selectedIds.includes(goal.id)
                return (
                  <button
                    key={goal.id}
                    type="button"
                    className={`goal-card${isSelected ? ' is-selected' : ''}`}
                    aria-pressed={isSelected}
                    onClick={() => toggleGoal(goal.id)}
                  >
                    <span className="goal-check" aria-hidden="true"><Check /></span>
                    <span className="goal-icon" aria-hidden="true"><Icon /></span>
                    <span className="goal-copy">
                      <span className="goal-label">{goal.label}</span>
                      <span className="goal-subtitle">{goal.subtitle}</span>
                    </span>
                  </button>
                )
              })}
            </div>
          </fieldset>

          {notice && <div className="selection-feedback" aria-live="polite"><p>{notice}</p></div>}
        </div>

        <footer className="footer-action">
          <button
            type="button"
            className="start-button"
            disabled={selectedIds.length === 0}
            onClick={() => setScreen('success')}
          >
            <span>{selectedIds.length === 0 ? '请先选择目标' : '就从这里开始'}</span>
            <ArrowRight aria-hidden="true" />
          </button>
        </footer>
      </main>
    </div>
  )
}
