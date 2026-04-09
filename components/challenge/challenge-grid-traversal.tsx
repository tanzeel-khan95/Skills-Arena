'use client'

import { useState } from 'react'
import { CheckCircle2, CircleAlert } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { cn } from '@/lib/utils'
import type { GridTraversalChallenge } from '@/data/sandbox-challenges'

export const ChallengeGridTraversal = ({ challenge }: { challenge: GridTraversalChallenge }) => {
  const [clickedOrder, setClickedOrder] = useState<[number, number][]>([])
  const [wrongCell, setWrongCell] = useState<[number, number] | null>(null)
  const [solved, setSolved] = useState(false)

  const isWall = (r: number, c: number) => challenge.walls.some(([wr, wc]) => wr === r && wc === c)
  const isStart = (r: number, c: number) => challenge.start[0] === r && challenge.start[1] === c
  const isEnd = (r: number, c: number) => challenge.end[0] === r && challenge.end[1] === c
  const clickIndex = (r: number, c: number) => clickedOrder.findIndex(([cr, cc]) => cr === r && cc === c)

  const handleCellClick = (r: number, c: number) => {
    if (solved || isWall(r, c)) return
    if (clickIndex(r, c) !== -1) return

    const nextExpected = challenge.correctOrder[clickedOrder.length]
    if (!nextExpected || nextExpected[0] !== r || nextExpected[1] !== c) {
      setWrongCell([r, c])
      setTimeout(() => setWrongCell(null), 700)
      return
    }

    const next = [...clickedOrder, [r, c] as [number, number]]
    setClickedOrder(next)

    if (isEnd(r, c)) setSolved(true)
  }

  const handleReset = () => {
    setClickedOrder([])
    setWrongCell(null)
    setSolved(false)
  }

  const cells = Array.from({ length: challenge.gridSize }, (_, r) =>
    Array.from({ length: challenge.gridSize }, (_, c) => ({ r, c }))
  )

  return (
    <div className="space-y-6">
      <div>
        <p className="mb-3 text-xs font-semibold uppercase tracking-widest text-slate-400">
          BFS Grid — click cells in frontier expansion order
        </p>

        <div className="inline-block rounded-2xl border border-slate-800 bg-slate-900/60 p-3">
          {cells.map((row, ri) => (
            <div key={ri} className="flex gap-1.5 mb-1.5 last:mb-0">
              {row.map(({ r, c }) => {
                const wall = isWall(r, c)
                const start = isStart(r, c)
                const end = isEnd(r, c)
                const idx = clickIndex(r, c)
                const isWrong = wrongCell?.[0] === r && wrongCell?.[1] === c

                return (
                  <button
                    key={`${r}-${c}`}
                    type="button"
                    disabled={wall || solved}
                    onClick={() => handleCellClick(r, c)}
                    aria-label={`Cell ${r},${c}`}
                    className={cn(
                      'h-12 w-12 rounded-lg border text-xs font-bold transition-all duration-200',
                      wall ? 'cursor-not-allowed border-slate-600 bg-slate-700 text-slate-500' :
                        isWrong ? 'border-rose-500 bg-rose-500/20 text-rose-200 animate-pulse' :
                        start ? 'border-emerald-400 bg-emerald-500/25 text-emerald-200' :
                        end ? 'border-amber-400 bg-amber-500/25 text-amber-200' :
                        idx !== -1 ? 'border-indigo-400/60 bg-indigo-500/20 text-indigo-100' :
                        'border-slate-700 bg-slate-800/80 text-slate-400 hover:border-indigo-400/50 hover:bg-slate-700/80',
                    )}
                  >
                    {wall ? '▪' : start ? 'S' : end ? 'E' : idx !== -1 ? idx + 1 : ''}
                  </button>
                )
              })}
            </div>
          ))}
        </div>
      </div>

      {/* Legend */}
      <div className="flex flex-wrap gap-3 text-xs">
        {[
          { color: 'bg-emerald-500/25 border-emerald-400', label: 'Start' },
          { color: 'bg-amber-500/25 border-amber-400', label: 'End' },
          { color: 'bg-slate-700 border-slate-600', label: 'Wall' },
          { color: 'bg-indigo-500/20 border-indigo-400/60', label: 'Queued' },
        ].map(({ color, label }) => (
          <span key={label} className="flex items-center gap-1.5">
            <span className={cn('h-4 w-4 rounded border', color)} />
            <span className="text-slate-400">{label}</span>
          </span>
        ))}
      </div>

      <div className="rounded-lg border border-slate-800 bg-slate-900/60 p-3 text-xs text-slate-400">
        Clicked {clickedOrder.length} / {challenge.correctOrder.length} BFS cells
      </div>

      {solved && (
        <div className="flex items-start gap-2 rounded-xl border border-emerald-500/40 bg-emerald-500/10 p-4 text-sm text-emerald-100">
          <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0" />
          <div>
            <p className="font-semibold">Correct BFS traversal — {clickedOrder.length} cells enqueued</p>
            <p className="mt-1 text-emerald-200/80">{challenge.successMessage}</p>
          </div>
        </div>
      )}

      {wrongCell && !solved && (
        <div className="flex items-start gap-2 rounded-xl border border-amber-500/40 bg-amber-500/10 p-3 text-xs text-amber-200">
          <CircleAlert className="mt-0.5 h-4 w-4 shrink-0" />
          Wrong order — BFS must expand all cells at distance {Math.floor(clickedOrder.length / 2)} before moving further.
        </div>
      )}

      <Button variant="secondary" onClick={handleReset}>Restart</Button>
    </div>
  )
}
