'use client'

import { useState } from 'react'
import { CheckCircle2, CircleAlert, ChevronRight } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { cn } from '@/lib/utils'
import type { WindowSliderChallenge } from '@/data/sandbox-challenges'

export const ChallengeWindowSlider = ({ challenge }: { challenge: WindowSliderChallenge }) => {
  const [windowStart, setWindowStart] = useState(0)
  const [markedIndex, setMarkedIndex] = useState<number | null>(null)
  const [wrongFlash, setWrongFlash] = useState(false)
  const [solved, setSolved] = useState(false)

  const { array, k, maxWindowStartIndex } = challenge
  const maxStart = array.length - k
  const windowSum = array.slice(windowStart, windowStart + k).reduce((a, b) => a + b, 0)
  const maxBarHeight = Math.max(...array)

  const handleMoveRight = () => {
    if (windowStart < maxStart) setWindowStart((s) => s + 1)
  }

  const handleMarkMax = () => {
    if (solved) return
    if (windowStart !== maxWindowStartIndex) {
      setWrongFlash(true)
      setTimeout(() => setWrongFlash(false), 600)
      setMarkedIndex(windowStart)
      return
    }
    setMarkedIndex(windowStart)
    setSolved(true)
  }

  const handleReset = () => {
    setWindowStart(0)
    setMarkedIndex(null)
    setWrongFlash(false)
    setSolved(false)
  }

  return (
    <div className="space-y-6">
      {/* Bar chart */}
      <div>
        <p className="mb-3 text-xs font-semibold uppercase tracking-widest text-slate-400">
          Array — window size k = {k}
        </p>
        <div className="inline-flex items-end gap-1.5 rounded-2xl border border-slate-800 bg-slate-900/60 p-4" style={{ height: 120 }}>
          {array.map((value, idx) => {
            const inWindow = idx >= windowStart && idx < windowStart + k
            const heightPct = Math.round((value / maxBarHeight) * 100)
            return (
              <div key={idx} className="flex flex-col items-center gap-1">
                <div
                  className={cn(
                    'w-9 rounded-t-md transition-all duration-300',
                    inWindow
                      ? solved
                        ? 'bg-emerald-400'
                        : wrongFlash && markedIndex === windowStart
                          ? 'bg-rose-400'
                          : 'bg-indigo-400'
                      : 'bg-slate-600',
                  )}
                  style={{ height: `${heightPct}%` }}
                />
                <span className="text-[10px] text-slate-400">{value}</span>
              </div>
            )
          })}
        </div>
      </div>

      {/* Window bracket indicator */}
      <div className="flex items-center gap-3 rounded-xl border border-slate-800 bg-slate-900/60 p-3">
        <div className="text-sm text-slate-300">
          Window: [{array.slice(windowStart, windowStart + k).join(', ')}]
        </div>
        <div className={cn(
          'ml-auto rounded-full border px-3 py-1 text-sm font-mono font-semibold transition-all',
          wrongFlash ? 'border-rose-500/50 bg-rose-500/10 text-rose-200' : 'border-indigo-500/40 bg-indigo-500/10 text-indigo-200',
        )}>
          sum = {windowSum}
        </div>
      </div>

      {/* Controls */}
      {!solved && (
        <div className="flex flex-wrap gap-3">
          <Button
            onClick={handleMoveRight}
            disabled={windowStart >= maxStart}
            variant="outline"
            className="gap-2"
          >
            <ChevronRight className="h-4 w-4" />
            Slide Window Right
          </Button>
          <Button onClick={handleMarkMax} className="gap-2">
            <CheckCircle2 className="h-4 w-4" />
            Mark as Maximum
          </Button>
        </div>
      )}

      {wrongFlash && markedIndex !== null && !solved && (
        <div className="flex items-start gap-2 rounded-xl border border-amber-500/40 bg-amber-500/10 p-3 text-xs text-amber-200">
          <CircleAlert className="mt-0.5 h-4 w-4 shrink-0" />
          Sum of {array.slice(markedIndex, markedIndex + k).reduce((a, b) => a + b, 0)} is not the maximum. Keep sliding to find the peak window.
        </div>
      )}

      {solved && (
        <div className="flex items-start gap-2 rounded-xl border border-emerald-500/40 bg-emerald-500/10 p-4 text-sm text-emerald-100">
          <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0" />
          <div>
            <p className="font-semibold">Maximum window found — sum = {windowSum}</p>
            <p className="mt-1 text-emerald-200/80">{challenge.successMessage}</p>
          </div>
        </div>
      )}

      <div className="flex items-center gap-3">
        <Button variant="secondary" onClick={handleReset}>Restart</Button>
        <span className="text-xs text-slate-400">
          Window position: {windowStart} / {maxStart}
        </span>
      </div>
    </div>
  )
}
