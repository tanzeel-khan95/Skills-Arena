'use client'

import { useState } from 'react'
import { CheckCircle2, TrendingDown, TrendingUp, Minus } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { cn } from '@/lib/utils'
import type { ParameterSliderChallenge } from '@/data/sandbox-challenges'

export const ChallengeParameterSlider = ({ challenge }: { challenge: ParameterSliderChallenge }) => {
  const [selectedLrIndex, setSelectedLrIndex] = useState(0)
  const [committed, setCommitted] = useState(false)

  const selected = challenge.lrOptions[selectedLrIndex]
  const isCorrect = selected.isOptimal

  const maxLoss = Math.max(...challenge.lrOptions.flatMap((o) => o.lossPoints))
  const width = 480
  const height = 160
  const padX = 32
  const padY = 16

  const toSvgPoint = (epochIdx: number, loss: number): [number, number] => {
    const x = padX + (epochIdx / (challenge.epochs.length - 1)) * (width - padX * 2)
    const y = padY + ((maxLoss - loss) / maxLoss) * (height - padY * 2)
    return [x, y]
  }

  const polylinePoints = selected.lossPoints.map((loss, i) => toSvgPoint(i, loss).join(',')).join(' ')

  const trendIcon = () => {
    const first = selected.lossPoints[0]
    const last = selected.lossPoints[selected.lossPoints.length - 1]
    const mid = selected.lossPoints[Math.floor(selected.lossPoints.length / 2)]
    if (last > first) return <TrendingUp className="h-4 w-4 text-rose-400" />
    if (mid > first + 0.3) return <Minus className="h-4 w-4 text-amber-400" />
    return <TrendingDown className="h-4 w-4 text-emerald-400" />
  }

  const handleReset = () => {
    setSelectedLrIndex(0)
    setCommitted(false)
  }

  return (
    <div className="space-y-6">
      {/* LR selector */}
      <div>
        <p className="mb-3 text-xs font-semibold uppercase tracking-widest text-slate-400">
          Learning Rate Options
        </p>
        <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
          {challenge.lrOptions.map((opt, idx) => (
            <button
              key={opt.value}
              type="button"
              onClick={() => { setSelectedLrIndex(idx); setCommitted(false) }}
              disabled={committed}
              className={cn(
                'rounded-xl border p-3 text-left transition-all',
                selectedLrIndex === idx
                  ? 'border-indigo-400 bg-indigo-500/15 ring-2 ring-indigo-400'
                  : 'border-slate-700 bg-slate-900/60 hover:border-slate-600',
                committed ? 'cursor-default' : 'cursor-pointer',
              )}
            >
              <span className="block font-mono text-sm font-bold text-white">{opt.value}</span>
              <span className="mt-0.5 block text-[10px] text-slate-400">{opt.label.split(' ').slice(1).join(' ')}</span>
            </button>
          ))}
        </div>
      </div>

      {/* Loss curve SVG */}
      <div className="rounded-2xl border border-slate-800 bg-slate-900/60 p-4">
        <div className="mb-2 flex items-center justify-between">
          <span className="text-xs text-slate-400">Loss over {challenge.epochs.length} epochs — LR = {selected.value}</span>
          <span className="flex items-center gap-1 text-xs">
            {trendIcon()}
            <span className="text-slate-300">{selected.outcomeLabel}</span>
          </span>
        </div>

        <svg viewBox={`0 0 ${width} ${height}`} className="w-full" style={{ height }}>
          {/* Grid lines */}
          {[0, 0.25, 0.5, 0.75, 1].map((t) => {
            const y = padY + t * (height - padY * 2)
            return (
              <line key={t} x1={padX} x2={width - padX} y1={y} y2={y}
                stroke="#334155" strokeWidth="1" strokeDasharray="4,4" />
            )
          })}

          {/* Loss curve */}
          <polyline
            points={polylinePoints}
            fill="none"
            stroke={
              committed
                ? isCorrect ? '#34d399' : '#f87171'
                : '#818cf8'
            }
            strokeWidth="2.5"
            strokeLinejoin="round"
            strokeLinecap="round"
            className="transition-all duration-500"
          />

          {/* Data points */}
          {selected.lossPoints.map((loss, i) => {
            const [cx, cy] = toSvgPoint(i, loss)
            return (
              <circle
                key={i} cx={cx} cy={cy} r="3.5"
                fill={committed ? (isCorrect ? '#34d399' : '#f87171') : '#818cf8'}
                className="transition-all duration-500"
              />
            )
          })}

          {/* Axis labels */}
          <text x={padX} y={height - 2} fontSize="9" fill="#64748b">epoch 1</text>
          <text x={width - padX - 10} y={height - 2} fontSize="9" fill="#64748b">10</text>
          <text x={2} y={padY + 4} fontSize="9" fill="#64748b">loss</text>
        </svg>
      </div>

      {/* Commit */}
      {!committed ? (
        <Button onClick={() => setCommitted(true)} className="gap-2">
          <CheckCircle2 className="h-4 w-4" />
          Submit Learning Rate
        </Button>
      ) : (
        <div className={cn(
          'flex items-start gap-2 rounded-xl border p-4 text-sm',
          isCorrect
            ? 'border-emerald-500/40 bg-emerald-500/10 text-emerald-100'
            : 'border-rose-500/40 bg-rose-500/10 text-rose-100',
        )}>
          <CheckCircle2 className={cn('mt-0.5 h-5 w-5 shrink-0', !isCorrect && 'text-rose-400')} />
          <div>
            <p className="font-semibold">
              {isCorrect ? 'Optimal learning rate!' : `LR ${selected.value} is not optimal`}
            </p>
            <p className="mt-1 opacity-80">
              {isCorrect
                ? challenge.successMessage
                : `${selected.outcomeLabel}. Try LR = 0.01 for smooth convergence.`}
            </p>
          </div>
        </div>
      )}

      <Button variant="secondary" onClick={handleReset}>Reset</Button>
    </div>
  )
}
