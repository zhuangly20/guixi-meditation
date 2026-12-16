type AnswerSymbolProps = {
  value: number
}

export function AnswerSymbol({ value }: AnswerSymbolProps) {
  return (
    <span className="answer-symbol" data-level={value} aria-hidden="true">
      {Array.from({ length: 3 }, (_, index) => <i key={index} />)}
    </span>
  )
}
