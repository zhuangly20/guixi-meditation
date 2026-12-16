import type { GoalId } from '../data/assessments'

type GoalIllustrationProps = {
  goal: GoalId
  scene: 'status' | 'practice'
}

function GoalSymbol({ goal }: { goal: GoalId }) {
  if (goal === 'sleep') {
    return <g transform="translate(126 20)"><path d="M22 3a17 17 0 1 0 17 25A19 19 0 0 1 22 3Z" className="ill-accent-fill" /><path d="M3 10h4M5 8v4M39 2h3M40.5.5v3" className="ill-line ill-thin" /></g>
  }
  if (goal === 'anxiety') {
    return <g transform="translate(119 24)"><path d="M8 28h35c9 0 10-13 2-16C42 1 26 1 21 10 11 6 1 14 4 23c1 3 2 4 4 5Z" className="ill-soft-fill" /><path d="M19 20c5-7 14-5 13 1-1 5-10 5-9 0 1-3 5-2 4 0" className="ill-line ill-thin" /></g>
  }
  if (goal === 'emo') {
    return <g transform="translate(124 18)"><circle cx="23" cy="23" r="13" className="ill-accent-fill" /><path d="M23 2v5M23 39v5M2 23h5M39 23h5M8 8l4 4M34 34l4 4M38 8l-4 4" className="ill-line ill-thin" /></g>
  }
  if (goal === 'stress') {
    return <g transform="translate(118 24)"><path d="M1 13h31c10 0 10-12 3-12-4 0-6 3-6 5M7 25h39c9 0 9 12 2 13-4 0-7-3-7-6M1 37h19" className="ill-line ill-thin" /></g>
  }
  if (goal === 'focus') {
    return <g transform="translate(122 18)"><circle cx="25" cy="25" r="22" className="ill-line ill-thin" /><circle cx="25" cy="25" r="13" className="ill-line ill-thin" /><circle cx="25" cy="25" r="5" className="ill-accent-fill" /><path d="M25 0v9M25 41v9M0 25h9M41 25h9" className="ill-line ill-thin" /></g>
  }
  if (goal === 'body') {
    return <g transform="translate(123 16)"><path d="M23 43C2 32 3 10 6 5c15-1 28 10 23 28M27 43C29 20 40 9 49 8c5 17-2 31-22 35Z" className="ill-soft-fill" /><path d="M10 12c8 6 13 14 17 29M43 16c-8 6-12 14-16 27" className="ill-line ill-thin" /></g>
  }
  if (goal === 'pain') {
    return <g transform="translate(120 21)"><path d="M3 16c8-9 15 9 23 0s15 9 23 0M3 30c8-9 15 9 23 0s15 9 23 0" className="ill-line ill-thin" /><circle cx="26" cy="22" r="8" className="ill-accent-fill ill-soft-opacity" /></g>
  }
  return <g transform="translate(123 17)"><path d="M25 43V20M25 30C9 28 5 17 7 9c12-1 20 7 18 21ZM25 25C29 10 40 5 49 7c1 12-8 21-24 18Z" className="ill-soft-fill" /><path d="M25 42V19M10 12c8 3 13 9 15 17M44 11c-9 3-15 9-19 17" className="ill-line ill-thin" /></g>
}

function StatusScene({ goal }: { goal: GoalId }) {
  if (goal === 'sleep') {
    return <>
      <path d="M34 91h115v25H34zM29 116h126M38 116v12M141 116v12" className="ill-line" />
      <path d="M40 88c15-20 38-20 52 0l47 4v24H40Z" className="ill-soft-fill" />
      <circle cx="62" cy="72" r="15" className="ill-skin-fill" />
      <path d="M53 71c4 4 9 4 13 0M77 88c18-10 36-7 48 6" className="ill-line ill-thin" />
      <path d="M126 20a18 18 0 1 0 19 27 21 21 0 0 1-19-27Z" className="ill-accent-fill" />
    </>
  }
  if (goal === 'anxiety' || goal === 'focus' || goal === 'confidence') {
    return <>
      <path d="M63 120c0-26 12-35 28-38-11-7-15-20-12-34 4-22 22-32 39-25 13 5 20 17 18 30l9 12-10 5c0 16-8 23-22 22l-2 28Z" className="ill-soft-fill" />
      <path d="M80 119c1-21 11-32 28-37-11-7-15-20-12-34 4-22 22-32 39-25 13 5 20 17 18 30l9 12-10 5c0 16-8 23-22 22l-2 28" className="ill-line" />
      <path d="M113 39c9-9 24-2 21 9 7 2 7 13-1 15-5 9-18 5-18-3-10-1-12-14-2-21Z" className="ill-line ill-thin" />
      <circle cx={goal === 'anxiety' ? 120 : goal === 'focus' ? 109 : 124} cy={goal === 'focus' ? 45 : 53} r="6" className="ill-accent-fill" />
      {goal === 'focus' && <path d="M25 52h31M20 66h36M30 80h21" className="ill-line ill-thin" />}
      {goal === 'anxiety' && <path d="M28 43c11-10 23 8 32-1M22 59c13-10 23 11 36 0M30 75c8-5 14 4 21 0" className="ill-line ill-thin" />}
      {goal === 'confidence' && <><circle cx="35" cy="38" r="15" className="ill-accent-fill" /><path d="M35 14v7M35 55v7M11 38h7M52 38h7" className="ill-line ill-thin" /></>}
    </>
  }
  if (goal === 'emo') {
    return <>
      <path d="M33 45h92c17 0 19-23 4-28C121-2 91 2 82 17 60 8 36 23 40 40" className="ill-soft-fill" />
      <path d="M47 57l-4 9M72 57l-4 9M97 57l-4 9" className="ill-line ill-thin" />
      <circle cx="127" cy="77" r="17" className="ill-accent-fill" />
      <circle cx="75" cy="82" r="12" className="ill-skin-fill" />
      <path d="M54 123c1-24 9-31 22-31s24 9 25 31M61 106l54-23M94 106l25-20" className="ill-line" />
      <path d="M67 81c3 3 7 3 10 0" className="ill-line ill-thin" />
    </>
  }
  if (goal === 'pain') {
    return <>
      <circle cx="91" cy="36" r="18" className="ill-skin-fill" />
      <path d="M58 124V82c0-20 13-31 33-31s34 11 34 31v42" className="ill-soft-fill" />
      <path d="M58 124V82c0-20 13-31 33-31s34 11 34 31v42M72 76c9 7 29 7 39 0" className="ill-line" />
      <circle cx="111" cy="99" r="17" className="ill-accent-fill ill-soft-opacity" />
      <path d="M129 87c10-7 17 7 26 0M130 101c10-7 17 7 26 0M31 92c8-6 14 6 22 0" className="ill-line ill-thin" />
    </>
  }
  return <>
    <circle cx="91" cy="39" r="15" className="ill-skin-fill" />
    <path d="M57 124c1-33 10-55 34-55s33 22 35 55M64 84l-25-9M118 84l25-9M73 123l-9-27M111 123l9-27" className="ill-line" />
    {goal === 'stress'
      ? <path d="M18 37h38c14 0 14-18 4-18-6 0-8 4-8 8M115 31h38M127 45h27M19 54h26" className="ill-line ill-thin" />
      : <><path d="M35 120C15 99 18 74 22 67c20 1 34 19 22 45M132 120c21-23 17-45 12-52-19 3-31 20-21 44" className="ill-soft-fill" /><path d="M25 78c11 10 15 23 17 38M140 78c-9 11-13 24-14 37" className="ill-line ill-thin" /></>}
  </>
}

export function GoalIllustration({ goal, scene }: GoalIllustrationProps) {
  return (
    <svg className={`goal-illustration goal-illustration-${scene}`} viewBox="0 0 180 140" aria-hidden="true">
      <path d="M23 115C4 86 19 39 53 19 87-2 141 8 159 42c18 35 0 76-31 89-35 14-84 8-105-16Z" className="ill-background" />
      {scene === 'practice' ? (
        <>
          <GoalSymbol goal={goal} />
          <circle cx="88" cy="54" r="15" className="ill-skin-fill" />
          <path d="M68 104c0-25 7-35 21-35 15 0 22 11 22 35M72 82l-25 20M107 82l25 20M47 101c-9 0-17 5-22 13 14 12 40 14 64 6 24 8 50 6 64-6-5-8-13-13-22-13-12 0-28 9-42 19-14-10-30-19-42-19Z" className="ill-soft-fill" />
          <path d="M68 104c0-25 7-35 21-35 15 0 22 11 22 35M72 82l-25 20M107 82l25 20M47 101c-9 0-17 5-22 13 14 12 40 14 64 6 24 8 50 6 64-6-5-8-13-13-22-13-12 0-28 9-42 19-14-10-30-19-42-19Z" className="ill-line" />
          <path d="M81 54c3 3 7 3 10 0M84 61h5M30 65c-8 5-12 11-14 18M145 65c8 5 12 11 14 18" className="ill-line ill-thin" />
        </>
      ) : <StatusScene goal={goal} />}
    </svg>
  )
}
