import { ArrowLeft, Leaf } from 'lucide-react'

type OnboardingHeaderProps = {
  onBack?: () => void
  backLabel?: string
}

export function OnboardingHeader({ onBack, backLabel = '返回上一页' }: OnboardingHeaderProps) {
  return (
    <header className="topbar">
      <div className="topbar-leading">
        {onBack && (
          <button type="button" className="icon-button" onClick={onBack} aria-label={backLabel}>
            <ArrowLeft aria-hidden="true" />
          </button>
        )}
        <div className="brand" aria-label="归息冥想">
          <span className="brand-mark" aria-hidden="true"><Leaf /></span>
          <span>归息</span>
        </div>
      </div>
    </header>
  )
}
