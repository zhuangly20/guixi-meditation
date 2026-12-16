import { useEffect, useMemo, useRef, useState } from 'react'
import { ArrowRight, Check } from 'lucide-react'
import { SummaryInsights } from './SummaryInsights'
import { PlanOnboarding } from './PlanOnboarding'
import { OnboardingHeader } from './OnboardingHeader'
import { AtmosphereBackground } from './AtmosphereBackground'
import { GoalIllustration } from './GoalIllustration'
import { BrainRegionIllustration } from './BrainRegionIllustration'
import { ScoreGauge } from './ScoreGauge'
import { ResearchVisual } from './ResearchVisual'
import { AnswerSymbol } from './AnswerSymbol'
import { GuideIllustration } from './GuideIllustration'
import { MechanismCopy } from './MechanismCopy'
import { goalCommitments } from '../data/education'
import {
  getAssessmentForGoal,
  getAssessmentsForGoals,
  getResult,
} from '../data/assessments'
import { answerFeedback } from '../data/answerFeedback'
import type { GoalId } from '../data/assessments'

type SelectedGoal = {
  id: GoalId
  label: string
}

type AssessmentFlowProps = {
  selectedGoals: SelectedGoal[]
  onBackToGoals: () => void
}

type Phase = 'question' | 'result' | 'summary' | 'plan'
type ResultPage = 'status' | 'practice'
type AnswerMap = Record<string, number[]>

const testNames: Record<GoalId, string> = {
  sleep: '睡眠测试',
  anxiety: '焦虑测试',
  emo: '情绪测试',
  stress: '压力测试',
  focus: '专注测试',
  body: '身体放松测试',
  pain: '身体症状测试',
  confidence: '信心测试',
}

const statusNames: Record<GoalId, string> = {
  sleep: '睡眠',
  anxiety: '焦虑',
  emo: '情绪',
  stress: '压力',
  focus: '专注',
  body: '身体放松',
  pain: '疼痛相关',
  confidence: '信心',
}

export function AssessmentFlow({ selectedGoals, onBackToGoals }: AssessmentFlowProps) {
  const modules = useMemo(
    () => getAssessmentsForGoals(selectedGoals.map((goal) => goal.id)),
    [selectedGoals],
  )
  const [phase, setPhase] = useState<Phase>('question')
  const [resultPage, setResultPage] = useState<ResultPage>('status')
  const [moduleIndex, setModuleIndex] = useState(0)
  const [questionIndex, setQuestionIndex] = useState(0)
  const [answers, setAnswers] = useState<AnswerMap>({})
  const contentRef = useRef<HTMLDivElement>(null)

  const current = modules[moduleIndex]
  const currentAnswers = answers[current.id] ?? []
  const question = current.questions[questionIndex]
  const selectedAnswer = currentAnswers[questionIndex]
  const currentResult = currentAnswers.length === current.questions.length
    ? getResult(current, currentAnswers)
    : null
  const featuredResearch = current.research[0]

  useEffect(() => {
    contentRef.current?.scrollTo({ top: 0 })
  }, [phase, resultPage, moduleIndex, questionIndex])

  function chooseAnswer(value: number) {
    setAnswers((previous) => {
      const nextAnswers = [...(previous[current.id] ?? [])]
      nextAnswers[questionIndex] = value
      return { ...previous, [current.id]: nextAnswers }
    })
  }

  function goBack() {
    if (phase === 'question') {
      if (questionIndex > 0) {
        setQuestionIndex((index) => index - 1)
      } else if (moduleIndex > 0) {
        setModuleIndex((index) => index - 1)
        setResultPage('status')
        setPhase('result')
      } else {
        onBackToGoals()
      }
    }
    if (phase === 'result') {
      if (resultPage === 'practice') {
        setResultPage('status')
      } else {
        setQuestionIndex(current.questions.length - 1)
        setPhase('question')
      }
    }
    if (phase === 'summary') {
      setModuleIndex(modules.length - 1)
      setResultPage('status')
      setPhase('result')
    }
  }

  function continueFromResult() {
    if (resultPage === 'status') {
      setResultPage('practice')
      return
    }
    if (moduleIndex < modules.length - 1) {
      setModuleIndex((index) => index + 1)
      setQuestionIndex(0)
      setResultPage('status')
      setPhase('question')
    } else {
      setPhase('summary')
    }
  }

  const summaryItems = phase === 'summary'
    ? selectedGoals.map((goal) => {
        const assessment = getAssessmentForGoal(goal.id)
        return {
          id: goal.id,
          label: goal.label,
          score: getResult(assessment, answers[assessment.id]).stateScore,
        }
      })
    : []

  if (phase === 'plan') {
    return <PlanOnboarding selectedGoals={selectedGoals} onExitPlan={() => setPhase('summary')} />
  }

  return (
    <div className="page-stage">
      <main className={`onboarding-shell assessment-shell phase-${phase} result-page-${resultPage}`}>
        <AtmosphereBackground />
        <div className="ambient-glow ambient-glow-one" aria-hidden="true" />
        <OnboardingHeader onBack={goBack} />

        <div className="assessment-content" ref={contentRef}>
          {phase === 'question' && (
            <section className="question-screen" aria-labelledby="question-heading">
              <div className="question-scale">
                <span>{testNames[current.id]}</span>
                <span>根据《{current.scaleName.replace(/（[^）]+）/g, '')}》改编</span>
              </div>
              <div className="question-progress-row">
                <div
                  className="question-progress"
                  role="progressbar"
                  aria-label={`${current.goalLabel}答题进度`}
                  aria-valuemin={0}
                  aria-valuemax={current.questions.length}
                  aria-valuenow={questionIndex + 1}
                >
                  <span style={{ width: `${((questionIndex + 1) / current.questions.length) * 100}%` }} />
                </div>
                <span className="question-count">{questionIndex + 1} / {current.questions.length}</span>
              </div>
              <fieldset className="question-fieldset">
                <legend id="question-heading">{question.text}</legend>
                <div className="question-illustration">
                  <GoalIllustration goal={current.id} scene="status" />
                </div>
                <div className="answer-list">
                  {(question.options ?? current.options).map((option) => {
                    const inputId = `${current.id}-${questionIndex}-${option.value}`
                    const isSelected = selectedAnswer === option.value
                    return (
                      <label className={`answer-option${isSelected ? ' is-answer-selected' : ''}`} key={option.value} htmlFor={inputId}>
                        <input
                          id={inputId}
                          className="answer-radio"
                          type="radio"
                          name={`${current.id}-${questionIndex}`}
                          value={option.value}
                          checked={isSelected}
                          onChange={() => chooseAnswer(option.value)}
                        />
                        <span className="answer-option-main">
                          <AnswerSymbol value={option.value} />
                          <span className="answer-label">{option.label}</span>
                          <span className="answer-check" aria-hidden="true"><Check /></span>
                        </span>
                        {isSelected && (
                          <span className="answer-option-feedback" aria-live="polite">
                            {answerFeedback[current.id][questionIndex][option.value]}
                          </span>
                        )}
                      </label>
                    )
                  })}
                </div>
              </fieldset>
            </section>
          )}

          {phase === 'result' && currentResult && (
            <section className={`assessment-result result-${resultPage}`} aria-labelledby="assessment-result-heading">
              {resultPage === 'status' ? (
                <>
                  <div className="result-score-zone">
                    <h1 id="assessment-result-heading" className="result-heading">你当前的{statusNames[current.id]}状态</h1>
                    <div className="result-score-main">
                      <ScoreGauge score={currentResult.stateScore} goalLabel={current.goalLabel} evaluation={currentResult.band.shortLabel} />
                      <BrainRegionIllustration goal={current.id} />
                    </div>
                  </div>
                  <div className="result-status-copy">
                    <MechanismCopy goal={current.id} />
                  </div>
                </>
              ) : (
                <div className="practice-screen">
                  <span className="practice-goal">{current.goalLabel}</span>
                  <div className="practice-intro">
                    <h1 id="assessment-result-heading" className="practice-lead">{current.practice}</h1>
                    <GuideIllustration goal={current.id} />
                  </div>
                  <article className="research-feature" aria-label="相关研究发现">
                    <div className="research-chart-stage">
                      <GoalIllustration goal={current.id} scene="status" />
                      <ResearchVisual goal={current.id} />
                    </div>
                    <p>{featuredResearch.text}</p>
                    <span>—— {featuredResearch.source}</span>
                  </article>
                </div>
              )}
            </section>
          )}

          {phase === 'summary' && <SummaryInsights items={summaryItems} />}
        </div>

        <footer className="footer-action assessment-footer">
          {phase === 'question' && (
            <button
              type="button"
              className="start-button"
              disabled={selectedAnswer === undefined}
              onClick={() => {
                if (questionIndex < current.questions.length - 1) setQuestionIndex((index) => index + 1)
                else {
                  setResultPage('status')
                  setPhase('result')
                }
              }}
            >
              <span>{questionIndex === current.questions.length - 1 ? '查看结果' : '下一题'}</span>
              <ArrowRight aria-hidden="true" />
            </button>
          )}
          {phase === 'result' && (
            <button type="button" className={`start-button${resultPage === 'status' ? ' is-commitment' : ''}`} onClick={continueFromResult}>
              <span>{resultPage === 'status' ? goalCommitments[current.id] : moduleIndex < modules.length - 1 ? '我相信我也能有所改变' : '我准备好做出改变'}</span>
              <ArrowRight aria-hidden="true" />
            </button>
          )}
          {phase === 'summary' && (
            <button type="button" className="start-button" onClick={() => setPhase('plan')}>
              <span>查看我的计划</span><ArrowRight aria-hidden="true" />
            </button>
          )}
        </footer>
      </main>
    </div>
  )
}
