'use client'

import { useState } from 'react'
import { CheckCircle2 } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { cn } from '@/lib/utils'
import type { GridBuilderChallenge } from '@/data/sandbox-challenges'

const ISLAND_COLORS = [
  'bg-indigo-500/30 border-indigo-400 text-indigo-100',
  'bg-violet-500/30 border-violet-400 text-violet-100',
  'bg-sky-500/30 border-sky-400 text-sky-100',
  'bg-teal-500/30 border-teal-400 text-teal-100',
  'bg-amber-500/30 border-amber-400 text-amber-100',
]

export const ChallengeGridBuilder = ({ challenge }: { challenge: GridBuilderChallenge }) => {
  const [step, setStep] = useState(0)
  const [solved, setSolved] = useState(false)

  const currentPositions = challenge.positions.slice(0, step)
  const islandCount = step > 0 ? challenge.islandCountsAfterEach[step - 1] : 0

  // Assign a stable color per island using union-find simulation
  const getIslandColor = (r: number, c: number): string => {
    const idx = currentPositions.findIndex(([pr, pc]) => pr === r && pc === c)
    return ISLAND_COLORS[idx % ISLAND_COLORS.length]
  }

  const nextPos = challenge.positions[step] as [number, number] | undefined

  const handleAddLand = () => {
    if (!nextPos || solved) return
    const next = step + 1
    setStep(next)
    if (next >= challenge.positions.length) setSolved(true)
  }

  const handleReset = () => {
    setStep(0)
    setSolved(false)
  }

  const cells = Array.from({ length: challenge.gridSize }, (_, r) =>
    Array.from({ length: challenge.gridSize }, (_, c) => ({ r, c }))
  )

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap gap-6 items-start">
        {/* Grid */}
        <div>
          <p className="mb-3 text-xs font-semibold uppercase tracking-widest text-slate-400">
            Land Grid ({challenge.gridSize}×{challenge.gridSize})
          </p>
          <div className="inline-block rounded-2xl border border-slate-800 bg-slate-900/60 p-3">
            {cells.map((row, ri) => (
              <div key={ri} className="flex gap-1.5 mb-1.5 last:mb-0">
                {row.map(({ r, c }) => {
                  const isLand = currentPositions.some(([pr, pc]) => pr === r && pc === c)
                  return (
                    <div
                      key={`${r}-${c}`}
                      className={cn(
                        'flex h-14 w-14 items-center justify-center rounded-xl border text-xs font-bold transition-all duration-500',
                        isLand
                          ? getIslandColor(r, c)
                          : 'border-slate-700 bg-slate-800/60 text-slate-600',
                      )}
                    >
                      {isLand ? '▪' : '~'}
                    </div>
                  )
                })}
              </div>
            ))}
          </div>
        </div>

        {/* Island counter */}
        <div className="space-y-3">
          <p className="text-xs font-semibold uppercase tracking-widest text-slate-400">Island Count</p>
          <div className="flex items-center justify-center rounded-2xl border border-slate-800 bg-slate-900/60 p-6">
            <span className={cn(
              'text-5xl font-black tabular-nums transition-all duration-300',
              islandCount === 1 ? 'text-emerald-300' : 'text-indigo-300',
            )}>
              {islandCount}
            </span>
          </div>

          <div className="space-y-1 text-xs text-slate-400">
            {challenge.positions.slice(0, step).map(([r, c], i) => (
              <div key={i} className="flex items-center gap-2">
                <span className="font-mono text-slate-300">[{r},{c}]</span>
                <span>→</span>
                <span className="text-indigo-300">{challenge.islandCountsAfterEach[i]} island(s)</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Controls */}
      {!solved && nextPos && (
        <div className="rounded-xl border border-slate-800 bg-slate-900/60 p-4">
          <p className="mb-3 text-sm text-slate-200">
            Next: Add land at <span className="font-mono text-indigo-300">[{nextPos[0]},{nextPos[1]}]</span>
          </p>
          <Button onClick={handleAddLand} className="gap-2">
            Add Land Cell
          </Button>
        </div>
      )}

      {solved && (
        <div className="flex items-start gap-2 rounded-xl border border-emerald-500/40 bg-emerald-500/10 p-4 text-sm text-emerald-100">
          <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0" />
          <div>
            <p className="font-semibold">All land cells placed — final island count: {islandCount}</p>
            <p className="mt-1 text-emerald-200/80">{challenge.successMessage}</p>
          </div>
        </div>
      )}

      <Button variant="secondary" onClick={handleReset}>Restart</Button>
    </div>
  )
}
