import { useState } from 'react'
import { ArrowRight, Bell, Check, Clock3 } from 'lucide-react'
import { AtmosphereBackground } from './AtmosphereBackground'
import { OnboardingHeader } from './OnboardingHeader'
import type { GoalId } from '../data/assessments'

type Goal = { id: GoalId; label: string }
type PlanStep = 'profile' | 'reminder' | 'membership'

type PlanOnboardingProps = {
  selectedGoals: Goal[]
  onExitPlan: () => void
}

const genders = ['女', '男']
const experiences = [
  { id: 'new', title: '第一次接触', detail: '还没有尝试过冥想' },
  { id: 'sometimes', title: '偶尔练习', detail: '做过几次，还不规律' },
  { id: 'regular', title: '有规律练习', detail: '已经有持续练习的习惯' },
]

export function PlanOnboarding({ selectedGoals, onExitPlan }: PlanOnboardingProps) {
  const [step, setStep] = useState<PlanStep>('profile')
  const [gender, setGender] = useState('')
  const [age, setAge] = useState('')
  const [experience, setExperience] = useState('')
  const [reminderEnabled, setReminderEnabled] = useState(true)
  const [reminderTime, setReminderTime] = useState('20:30')
  const [membership, setMembership] = useState('yearly')
  const [notice, setNotice] = useState('')

  const numericAge = Number(age)
  const profileComplete = Boolean(gender && experience && Number.isInteger(numericAge) && numericAge >= 12 && numericAge <= 100)

  function goBack() {
    if (step === 'profile') onExitPlan()
    else if (step === 'reminder') setStep('profile')
    else setStep('reminder')
  }

  function saveReminder() {
    localStorage.setItem('guixi-reminder', JSON.stringify({ enabled: reminderEnabled, time: reminderTime }))
    setStep('membership')
  }

  return (
    <div className="page-stage">
      <main className={`onboarding-shell assessment-shell plan-shell plan-${step}`}>
        <AtmosphereBackground />
        <OnboardingHeader onBack={goBack} />
        <div className="assessment-content plan-content">
          {step === 'profile' && (
            <form id="profile-form" className="plan-step" onSubmit={(event) => { event.preventDefault(); if (profileComplete) setStep('reminder') }}>
              <span className="section-label">完善练习背景</span>
              <h1>让计划更适合你</h1>

              <fieldset className="plan-fieldset">
                <legend>你的性别</legend>
                <div className="gender-options">
                  {genders.map((item) => <button key={item} type="button" aria-pressed={gender === item} className={gender === item ? 'is-selected' : ''} onClick={() => setGender(item)}>{item}</button>)}
                </div>
              </fieldset>

              <label className="age-field">
                <span>你的年龄</span>
                <span className="age-input-wrap"><input aria-label="年龄" type="number" min="12" max="100" step="1" inputMode="numeric" placeholder="例如 28" value={age} onChange={(event) => setAge(event.target.value)} /><span>岁</span></span>
              </label>

              <fieldset className="plan-fieldset experience-fieldset">
                <legend>你的冥想基础</legend>
                <div className="experience-options">
                  {experiences.map((item) => (
                    <button key={item.id} type="button" aria-pressed={experience === item.id} className={experience === item.id ? 'is-selected' : ''} onClick={() => setExperience(item.id)}>
                      <span><strong>{item.title}</strong><small>{item.detail}</small></span>
                      <i aria-hidden="true">{experience === item.id && <Check />}</i>
                    </button>
                  ))}
                </div>
              </fieldset>
            </form>
          )}

          {step === 'reminder' && (
            <form id="reminder-form" className="plan-step reminder-step" onSubmit={(event) => { event.preventDefault(); saveReminder() }}>
              <span className="section-label">建立练习节奏</span>
              <h1>每天，给自己留几分钟</h1>
              <div className="reminder-visual" aria-hidden="true"><span><Bell /></span><i /><i /><i /></div>
              <div className="reminder-card">
                <div className="reminder-switch-row">
                  <span><strong>每日练习提醒</strong><small>正式 App 将按此时间通知你</small></span>
                  <button type="button" className={`switch-control${reminderEnabled ? ' is-on' : ''}`} role="switch" aria-checked={reminderEnabled} aria-label="每日练习提醒" onClick={() => setReminderEnabled((value) => !value)}><i /></button>
                </div>
                <label className={`time-field${!reminderEnabled ? ' is-disabled' : ''}`}>
                  <Clock3 aria-hidden="true" />
                  <span>提醒时间</span>
                  <input aria-label="提醒时间" type="time" value={reminderTime} disabled={!reminderEnabled} onChange={(event) => setReminderTime(event.target.value)} />
                </label>
              </div>
            </form>
          )}

          {step === 'membership' && (
            <section className="plan-step membership-step" aria-labelledby="membership-heading">
              <span className="section-label">归息会员</span>
              <h1 id="membership-heading">你的练习计划已准备好</h1>
              <div className="member-goals">{selectedGoals.map((goal) => <span key={goal.id}>{goal.label}</span>)}</div>
              <ul className="member-benefits">
                <li><Check aria-hidden="true" /><span><strong>适合当前状态的入门练习</strong><small>从短练习开始，逐步建立节奏</small></span></li>
                <li><Check aria-hidden="true" /><span><strong>完整课程与进度记录</strong><small>持续看见自己的练习轨迹</small></span></li>
                <li><Check aria-hidden="true" /><span><strong>每日提醒与练习回顾</strong><small>{reminderEnabled ? `已选择每天 ${reminderTime} 提醒` : '按自己的节奏自由练习'}</small></span></li>
              </ul>
              <fieldset className="membership-options">
                <legend className="sr-only">选择会员方案</legend>
                <label className={membership === 'yearly' ? 'is-selected' : ''}>
                  <input type="radio" name="membership" value="yearly" checked={membership === 'yearly'} onChange={() => setMembership('yearly')} />
                  <span><strong>年度计划</strong><small>7 天免费体验</small></span>
                  <span className="membership-price"><strong>¥168</strong><small>/ 年</small></span>
                </label>
                <label className={membership === 'monthly' ? 'is-selected' : ''}>
                  <input type="radio" name="membership" value="monthly" checked={membership === 'monthly'} onChange={() => setMembership('monthly')} />
                  <span><strong>月度计划</strong><small>灵活开始</small></span>
                  <span className="membership-price"><strong>¥25</strong><small>/ 月</small></span>
                </label>
              </fieldset>
              {notice && <p className="membership-notice" role="status">{notice}</p>}
            </section>
          )}
        </div>

        <footer className="footer-action plan-footer">
          {step === 'profile' && <button type="submit" form="profile-form" className="start-button" disabled={!profileComplete}><span>为我定制练习计划</span><ArrowRight aria-hidden="true" /></button>}
          {step === 'reminder' && <button type="submit" form="reminder-form" className="start-button"><span>我愿意规律练习冥想</span><ArrowRight aria-hidden="true" /></button>}
          {step === 'membership' && <button type="button" className="start-button" onClick={() => setNotice('已记录你的方案选择。当前为原型演示，不会发起扣款。')}><span>{membership === 'yearly' ? '开始 7 天免费体验' : '选择月度计划'}</span><ArrowRight aria-hidden="true" /></button>}
        </footer>
      </main>
    </div>
  )
}
