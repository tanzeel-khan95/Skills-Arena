'use client'

import { useState } from 'react'
import { CheckCircle2, XCircle, AlertTriangle } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { cn } from '@/lib/utils'
import type { SpotTheBugChallenge } from '@/data/sandbox-challenges'

export const ChallengeSpotTheBug = ({ challenge }: { challenge: SpotTheBugChallenge }) => {
  const [selected, setSelected] = useState<number | null>(null)
  const [committed, setCommitted] = useState(false)

  const isCorrect = selected === challenge.bugIndex
  const selectedStep = selected !== null ? challenge.steps[selected] : null

  const handleSelect = (idx: number) => {
    if (committed) return
    setSelected(idx)
  }

  const handleCommit = () => {
    if (selected === null) return
    setCommitted(true)
  }

  const handleReset = () => {
    setSelected(null)
    setCommitted(false)
  }

  return (
    <div className="space-y-6">
      <div>
        <p className="mb-1 text-xs font-semibold uppercase tracking-widest text-slate-400">
          Pipeline Steps — click the step that contains the bug
        </p>
        <p className="mb-4 text-xs text-slate-500">One step has a data leakage mistake. Identify it.</p>

        <div className="space-y-2">
          {challenge.steps.map((step, idx) => {
            const isSelected = selected === idx
            const showResult = committed

            return (
              <button
                key={step.id}
                type="button"
                onClick={() => handleSelect(idx)}
                disabled={committed}
                aria-label={`Step ${step.id}`}
                className={cn(
                  'group w-full rounded-xl border p-4 text-left transition-all duration-200',
                  showResult && !step.isCorrect
                    ? 'border-rose-500/60 bg-rose-500/10'
                    : showResult && step.isCorrect
                      ? 'border-emerald-500/30 bg-emerald-500/5'
                      : isSelected
                        ? 'border-indigo-400 bg-indigo-500/10'
                        : 'border-slate-800 bg-slate-900/60 hover:border-slate-700',
                  committed ? 'cursor-default' : 'cursor-pointer',
                )}
              >
                <div className="flex items-start gap-3">
                  {/* Step number */}
                  <span className={cn(
                    'mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full text-xs font-bold',
                    showResult && !step.isCorrect ? 'bg-rose-500/30 text-rose-200' :
                      showResult && step.isCorrect ? 'bg-emerald-500/20 text-emerald-300' :
                        isSelected ? 'bg-indigo-500/30 text-indigo-200' :
                          'bg-slate-800 text-slate-400',
                  )}>
                    {step.id}
                  </span>

                  <div className="flex-1 min-w-0">
                    <pre className="overflow-x-auto text-xs leading-relaxed text-slate-200 font-mono whitespace-pre-wrap">
                      {step.code}
                    </pre>

                    {/* Reveal explanation after commit */}
                    {showResult && (
                      <p className={cn(
                        'mt-2 text-xs',
                        !step.isCorrect ? 'text-rose-300' : 'text-slate-400',
                      )}>
                        {step.explanation}
                      </p>
                    )}
                  </div>

                  {/* Result icon */}
                  {showResult && (
                    <div className="shrink-0 mt-0.5">
                      {!step.isCorrect
                        ? <AlertTriangle className="h-4 w-4 text-rose-400" />
                        : <CheckCircle2 className="h-4 w-4 text-emerald-400" />}
                    </div>
                  )}
                </div>
              </button>
            )
          })}
        </div>
      </div>

      {/* Action */}
      {!committed ? (
        <div className="flex flex-wrap gap-3">
          <Button onClick={handleCommit} disabled={selected === null} className="gap-2">
            <AlertTriangle className="h-4 w-4" />
            Commit Answer
          </Button>
          {selected !== null && (
            <span className="flex items-center text-xs text-slate-400">
              Step {selected + 1} selected
            </span>
          )}
        </div>
      ) : (
        <div className={cn(
          'flex items-start gap-2 rounded-xl border p-4 text-sm',
          isCorrect
            ? 'border-emerald-500/40 bg-emerald-500/10 text-emerald-100'
            : 'border-rose-500/40 bg-rose-500/10 text-rose-100',
        )}>
          {isCorrect
            ? <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0" />
            : <XCircle className="mt-0.5 h-5 w-5 shrink-0" />}
          <div>
            <p className="font-semibold">
              {isCorrect ? 'Correct!' : `Incorrect — the bug is in step ${challenge.bugIndex + 1}`}
            </p>
            <p className="mt-1 opacity-80">
              {isCorrect
                ? challenge.successMessage
                : selectedStep?.explanation}
            </p>
          </div>
        </div>
      )}

      <Button variant="secondary" onClick={handleReset}>Try Again</Button>
    </div>
  )
}
