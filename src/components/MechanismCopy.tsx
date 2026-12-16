import { neuroEducation, neuroHighlights } from '../data/education'
import type { GoalId } from '../data/assessments'

function escapeRegExp(value: string) {
  return value.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')
}

export function MechanismCopy({ goal }: { goal: GoalId }) {
  const text = neuroEducation[goal]
  const highlights = neuroHighlights[goal]
  const pattern = new RegExp(`(${highlights.map(escapeRegExp).join('|')})`, 'g')

  return (
    <p className="mechanism-copy">
      {text.split(pattern).map((part, index) => (
        highlights.includes(part)
          ? <strong className="mechanism-highlight" key={`${part}-${index}`}>{part}</strong>
          : part
      ))}
    </p>
  )
}
