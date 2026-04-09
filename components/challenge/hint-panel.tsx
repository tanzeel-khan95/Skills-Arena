type Props = {
  hints: string[]
  hintsUsed: number
}

export const HintPanel = ({ hints, hintsUsed }: Props) => (
  <div className="space-y-3">
    {hints.slice(0, hintsUsed).map((hint) => (
      <div key={hint} className="rounded-lg border border-primary-200 bg-primary-50 p-3 text-sm text-primary-800 dark:border-primary-900 dark:bg-primary-900/20 dark:text-primary-300">
        {hint}
      </div>
    ))}
    {hintsUsed === 0 ? <p className="text-sm text-neutral-500">Reveal a hint when you need guidance</p> : null}
  </div>
)
