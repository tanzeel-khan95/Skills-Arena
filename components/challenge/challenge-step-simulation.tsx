'use client'

import { useState } from 'react'
import { CheckCircle2, CircleAlert, ChevronLeft, ChevronRight, Search } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { cn } from '@/lib/utils'
import type { StepSimulationChallenge } from '@/data/sandbox-challenges'

export const ChallengeStepSimulation = ({ challenge }: { challenge: StepSimulationChallenge }) => {
  const [stepIndex, setStepIndex] = useState(0)
  const [wrongFlash, setWrongFlash] = useState(false)
  const [wrongHint, setWrongHint] = useState<string | null>(null)
  const [solved, setSolved] = useState(false)

  const step = challenge.steps[stepIndex]
  const isLastStep = stepIndex === challenge.steps.length - 1

  const handleChoice = (choice: 'left' | 'right' | 'found') => {
    if (solved) return
    if (choice !== step.correctChoice) {
      setWrongFlash(true)
      setWrongHint(step.wrongExplanation)
      setTimeout(() => setWrongFlash(false), 600)
      return
    }
    setWrongHint(null)
    if (isLastStep) {
      setSolved(true)
    } else {
      setStepIndex((i) => i + 1)
    }
  }

  const handleReset = () => {
    setStepIndex(0)
    setWrongFlash(false)
    setWrongHint(null)
    setSolved(false)
  }

  const { array, target } = challenge

  return (
    <div className="space-y-6">
      {/* Array visualization */}
      <div>
        <p className="mb-3 text-xs font-semibold uppercase tracking-widest text-slate-400">Array — target = {target}</p>
        <div className="flex flex-wrap gap-2">
          {array.map((value, idx) => {
            const isMid = idx === step.mid
            const inWindow = idx >= step.left && idx <= step.right
            return (
              <div
                key={idx}
                className={cn(
                  'flex h-14 w-14 flex-col items-center justify-center rounded-xl border text-sm font-bold transition-all duration-300',
                  isMid && !solved
                    ? 'border-indigo-400 bg-indigo-500/30 text-indigo-100 ring-2 ring-indigo-400 scale-110'
                    : inWindow && !solved
                      ? 'border-slate-600 bg-slate-800 text-slate-100'
                      : solved
                        ? (value === target ? 'border-emerald-400 bg-emerald-500/20 text-emerald-100 ring-2 ring-emerald-400' : 'border-slate-800 bg-slate-900/40 text-slate-500')
                        : 'border-slate-800 bg-slate-900/40 text-slate-500',
                  wrongFlash && isMid ? 'border-rose-400 bg-rose-500/20 animate-pulse' : '',
                )}
              >
                <span>{value}</span>
                <span className="text-[10px] font-normal text-slate-400">[{idx}]</span>
              </div>
            )
          })}
        </div>

        {/* Pointer labels */}
        {!solved && (
          <div className="mt-3 flex flex-wrap gap-3 text-xs">
            <span className="rounded-full border border-slate-700 bg-slate-800 px-2 py-0.5 text-slate-300">
              left = {step.left}
            </span>
            <span className="rounded-full border border-indigo-500/50 bg-indigo-500/15 px-2 py-0.5 text-indigo-200">
              mid = {step.mid} (value: {array[step.mid]})
            </span>
            <span className="rounded-full border border-slate-700 bg-slate-800 px-2 py-0.5 text-slate-300">
              right = {step.right}
            </span>
          </div>
        )}
      </div>

      {/* Decision prompt */}
      {!solved ? (
        <div className={cn('rounded-xl border border-slate-800 bg-slate-900/70 p-4 transition-all', wrongFlash && 'border-rose-500/50 bg-rose-500/5')}>
          <p className="mb-4 text-sm font-medium text-slate-200">
            <Search className="mr-2 inline h-4 w-4 text-indigo-300" />
            {step.prompt}
          </p>
          <div className="flex flex-wrap gap-3">
            {(['left', 'right', 'found'] as const)
              .filter((choice) => {
                if (isLastStep) return choice === 'found'
                return choice !== 'found'
              })
              .map((choice) => (
                <Button
                  key={choice}
                  onClick={() => handleChoice(choice)}
                  variant={choice === 'found' ? 'default' : 'outline'}
                  className="gap-2"
                >
                  {choice === 'left' && <ChevronLeft className="h-4 w-4" />}
                  {choice === 'right' && <ChevronRight className="h-4 w-4" />}
                  {choice === 'found' && <CheckCircle2 className="h-4 w-4" />}
                  {choice === 'left' ? 'Search Left Half'
                    : choice === 'right' ? 'Search Right Half'
                      : 'Found It!'}
                </Button>
              ))}
          </div>

          {wrongHint && (
            <div className="mt-3 flex items-start gap-2 rounded-lg border border-amber-500/40 bg-amber-500/10 p-3 text-xs text-amber-200">
              <CircleAlert className="mt-0.5 h-4 w-4 shrink-0" />
              {wrongHint}
            </div>
          )}
        </div>
      ) : (
        <div className="flex items-start gap-2 rounded-xl border border-emerald-500/40 bg-emerald-500/10 p-4 text-sm text-emerald-100">
          <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0" />
          <div>
            <p className="font-semibold">Target found at index {step.mid}</p>
            <p className="mt-1 text-emerald-200/80">{challenge.successMessage}</p>
          </div>
        </div>
      )}

      <div className="flex gap-3">
        <Button variant="secondary" onClick={handleReset}>Restart</Button>
        {!solved && (
          <span className="flex items-center text-xs text-slate-400">
            Step {stepIndex + 1} of {challenge.steps.length}
          </span>
        )}
      </div>
    </div>
  )
}
