'use client'

import { useState } from 'react'
import { CheckCircle2, CircleAlert, GitBranch, Merge } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { cn } from '@/lib/utils'
import type { SortVisualizerChallenge } from '@/data/sandbox-challenges'

const BAR_COLORS = [
  'bg-indigo-400', 'bg-violet-400', 'bg-sky-400',
  'bg-cyan-400', 'bg-teal-400', 'bg-blue-400',
]

export const ChallengeSortVisualizer = ({ challenge }: { challenge: SortVisualizerChallenge }) => {
  const [phaseIndex, setPhaseIndex] = useState(0)
  const [wrongFlash, setWrongFlash] = useState(false)
  const [wrongHint, setWrongHint] = useState<string | null>(null)
  const [solved, setSolved] = useState(false)

  const maxVal = Math.max(...challenge.initialArray)
  const currentPhase = challenge.phases[phaseIndex]
  const nextPhase = challenge.phases[phaseIndex + 1]

  const handleAction = (action: 'split' | 'merge') => {
    if (solved) return
    if (action !== currentPhase.action) {
      setWrongFlash(true)
      setWrongHint(
        action === 'split'
          ? 'You cannot split now — the sub-arrays still need to be merged first.'
          : 'You cannot merge yet — this sub-array still needs to be split further.',
      )
      setTimeout(() => setWrongFlash(false), 600)
      return
    }
    setWrongHint(null)
    if (phaseIndex >= challenge.phases.length - 1) {
      setSolved(true)
    } else {
      setPhaseIndex((i) => i + 1)
    }
  }

  const handleReset = () => {
    setPhaseIndex(0)
    setWrongFlash(false)
    setWrongHint(null)
    setSolved(false)
  }

  const displaySections = solved ? [[...challenge.initialArray].sort((a, b) => a - b)] : currentPhase.arraySections

  return (
    <div className="space-y-6">
      {/* Bar visualization */}
      <div>
        <p className="mb-3 text-xs font-semibold uppercase tracking-widest text-slate-400">
          {solved ? 'Sorted Array' : `Phase ${phaseIndex + 1} of ${challenge.phases.length}`}
        </p>
        <div className="flex flex-wrap gap-4">
          {displaySections.map((section, si) => (
            <div key={si} className={cn('rounded-xl border p-3 transition-all duration-500', solved ? 'border-emerald-500/40 bg-emerald-500/5' : 'border-slate-800 bg-slate-900/60')}>
              <div className="flex items-end gap-1.5" style={{ height: 80 }}>
                {section.map((value, vi) => {
                  const heightPct = Math.round((value / maxVal) * 100)
                  const colorIndex = challenge.initialArray.indexOf(value) % BAR_COLORS.length
                  return (
                    <div key={vi} className="flex flex-col items-center gap-1">
                      <div
                        className={cn('w-8 rounded-t-md transition-all duration-500', BAR_COLORS[colorIndex])}
                        style={{ height: `${heightPct}%` }}
                      />
                      <span className="text-[10px] text-slate-300">{value}</span>
                    </div>
                  )
                })}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Phase description */}
      {!solved && (
        <div className={cn('rounded-xl border border-slate-800 bg-slate-900/70 p-4 transition-all', wrongFlash && 'border-rose-500/50 bg-rose-500/5')}>
          <p className="mb-1 text-xs font-semibold uppercase tracking-widest text-slate-500">Current Phase</p>
          <p className="mb-4 text-sm font-medium text-slate-200">{currentPhase.label}</p>
          <p className="mb-4 text-xs text-slate-400">{currentPhase.description}</p>
          <div className="flex flex-wrap gap-3">
            <Button onClick={() => handleAction('split')} variant="outline" className="gap-2">
              <GitBranch className="h-4 w-4" />
              Split
            </Button>
            <Button onClick={() => handleAction('merge')} variant="outline" className="gap-2">
              <Merge className="h-4 w-4" />
              Merge
            </Button>
          </div>
          {wrongHint && (
            <div className="mt-3 flex items-start gap-2 rounded-lg border border-amber-500/40 bg-amber-500/10 p-3 text-xs text-amber-200">
              <CircleAlert className="mt-0.5 h-4 w-4 shrink-0" />
              {wrongHint}
            </div>
          )}
        </div>
      )}

      {/* Next phase preview */}
      {!solved && nextPhase && (
        <div className="rounded-lg border border-slate-800/60 bg-slate-900/30 px-4 py-2 text-xs text-slate-500">
          Up next: <span className="text-slate-300">{nextPhase.label}</span>
        </div>
      )}

      {solved && (
        <div className="flex items-start gap-2 rounded-xl border border-emerald-500/40 bg-emerald-500/10 p-4 text-sm text-emerald-100">
          <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0" />
          <div>
            <p className="font-semibold">Sort complete — [1, 3, 4, 6, 7, 9]</p>
            <p className="mt-1 text-emerald-200/80">{challenge.successMessage}</p>
          </div>
        </div>
      )}

      <Button variant="secondary" onClick={handleReset}>Restart</Button>
    </div>
  )
}
