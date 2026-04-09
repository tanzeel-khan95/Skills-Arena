'use client'

import { type KeyboardEvent, useMemo, useState } from 'react'
import { CheckCircle2, CircleAlert, Grip } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { cn } from '@/lib/utils'
import type { MatrixBuilderChallenge, Prediction } from '@/data/sandbox-challenges'

const BUCKETS = ['TP', 'FP', 'FN', 'TN'] as const
type Bucket = (typeof BUCKETS)[number]

const BUCKET_META: Record<Bucket, { label: string; description: string; color: string }> = {
  TP: { label: 'True Positive', description: 'Predicted P, Actual P', color: 'border-emerald-400/50 bg-emerald-500/10' },
  FP: { label: 'False Positive', description: 'Predicted P, Actual N', color: 'border-rose-400/50 bg-rose-500/10' },
  FN: { label: 'False Negative', description: 'Predicted N, Actual P', color: 'border-amber-400/50 bg-amber-500/10' },
  TN: { label: 'True Negative', description: 'Predicted N, Actual N', color: 'border-slate-500/50 bg-slate-700/30' },
}

export const ChallengeMatrixBuilder = ({ challenge }: { challenge: MatrixBuilderChallenge }) => {
  const { predictions } = challenge

  const [placements, setPlacements] = useState<Record<string, Bucket | null>>(() =>
    Object.fromEntries(predictions.map((p) => [p.id, null]))
  )
  const [draggedId, setDraggedId] = useState<string | null>(null)
  const [selectedId, setSelectedId] = useState<string | null>(null)
  const [submitted, setSubmitted] = useState(false)
  const [wrongFlash, setWrongFlash] = useState<Bucket | null>(null)

  const unplaced = useMemo(() => predictions.filter((p) => !placements[p.id]), [placements, predictions])
  const isAllPlaced = unplaced.length === 0

  const predsInBucket = (bucket: Bucket) =>
    predictions.filter((p) => placements[p.id] === bucket)

  const handleDropToBucket = (bucket: Bucket, predId: string) => {
    setPlacements((prev) => ({ ...prev, [predId]: bucket }))
    setSelectedId(null)
  }

  const handleBucketKeyDown = (e: KeyboardEvent<HTMLDivElement>, bucket: Bucket) => {
    if (e.key !== 'Enter' && e.key !== ' ') return
    e.preventDefault()
    if (selectedId) handleDropToBucket(bucket, selectedId)
  }

  const handleRemoveFromBucket = (predId: string) => {
    setPlacements((prev) => ({ ...prev, [predId]: null }))
    setSubmitted(false)
  }

  const handleSubmit = () => {
    if (!isAllPlaced) return
    const allCorrect = predictions.every((p) => placements[p.id] === p.bucket)
    if (!allCorrect) {
      const firstWrong = predictions.find((p) => placements[p.id] !== p.bucket)
      if (firstWrong) {
        setWrongFlash(placements[firstWrong.id] as Bucket)
        setTimeout(() => setWrongFlash(null), 800)
      }
    }
    setSubmitted(true)
  }

  const handleReset = () => {
    setPlacements(Object.fromEntries(predictions.map((p) => [p.id, null])))
    setDraggedId(null)
    setSelectedId(null)
    setSubmitted(false)
    setWrongFlash(null)
  }

  const counts = useMemo(() => {
    const tp = predictions.filter((p) => placements[p.id] === 'TP' && p.bucket === 'TP').length
    const fp = predictions.filter((p) => placements[p.id] === 'FP' && p.bucket === 'FP').length
    const fn = predictions.filter((p) => placements[p.id] === 'FN' && p.bucket === 'FN').length
    const tn = predictions.filter((p) => placements[p.id] === 'TN' && p.bucket === 'TN').length
    return { tp, fp, fn, tn }
  }, [placements, predictions])

  const allCorrect = isAllPlaced && predictions.every((p) => placements[p.id] === p.bucket)
  const precision = counts.tp / (counts.tp + counts.fp) || 0
  const recall = counts.tp / (counts.tp + counts.fn) || 0
  const f1 = precision + recall > 0 ? (2 * precision * recall) / (precision + recall) : 0

  const PredChip = ({ pred }: { pred: Prediction }) => {
    const isSelected = selectedId === pred.id
    return (
      <button
        type="button"
        draggable
        onDragStart={() => setDraggedId(pred.id)}
        onDragEnd={() => setDraggedId(null)}
        onClick={() => setSelectedId(isSelected ? null : pred.id)}
        aria-label={pred.label}
        className={cn(
          'rounded-lg border px-2 py-1 text-xs font-medium transition-all',
          pred.predicted === 'P' ? 'border-indigo-600/50 bg-indigo-500/15 text-indigo-200' : 'border-slate-600 bg-slate-800 text-slate-300',
          isSelected ? 'ring-2 ring-indigo-400' : 'hover:border-indigo-400/50',
          'cursor-grab',
        )}
      >
        <div className="flex items-center gap-1">
          <Grip className="h-3 w-3" />
          <span>Pred:{pred.predicted} Act:{pred.actual}</span>
        </div>
      </button>
    )
  }

  return (
    <div className="space-y-5">
      {/* Unplaced predictions */}
      {unplaced.length > 0 && (
        <div>
          <p className="mb-2 text-xs font-semibold uppercase tracking-widest text-slate-400">
            Predictions to place ({unplaced.length} remaining)
          </p>
          <div className="flex flex-wrap gap-2 rounded-xl border border-slate-800 bg-slate-900/60 p-3">
            {unplaced.map((p) => <PredChip key={p.id} pred={p} />)}
          </div>
        </div>
      )}


      {/* 2×2 matrix */}
      <div>
        <p className="mb-2 text-xs font-semibold uppercase tracking-widest text-slate-400">Confusion Matrix</p>
        <div className="grid grid-cols-2 gap-2">
          {BUCKETS.map((bucket) => {
            const meta = BUCKET_META[bucket]
            const items = predsInBucket(bucket)
            const isFlashing = wrongFlash === bucket
            return (
              <div
                key={bucket}
                role="button"
                tabIndex={0}
                aria-label={`Bucket ${meta.label}`}
                onDragOver={(e) => e.preventDefault()}
                onDrop={(e) => { e.preventDefault(); if (draggedId) handleDropToBucket(bucket, draggedId) }}
                onKeyDown={(e) => handleBucketKeyDown(e, bucket)}
                className={cn(
                  'min-h-24 rounded-xl border p-3 transition-all duration-200',
                  meta.color,
                  isFlashing ? 'ring-2 ring-rose-400' : '',
                )}
              >
                <div className="mb-2 flex items-center justify-between">
                  <span className="text-sm font-bold text-white">{bucket}</span>
                  <span className="text-xs text-slate-400">{meta.description}</span>
                </div>
                <div className="flex flex-wrap gap-1">
                  {items.map((p) => {
                    const placedCorrectly = submitted && placements[p.id] === p.bucket
                    const placedWrong = submitted && placements[p.id] !== p.bucket
                    return (
                      <button
                        key={p.id}
                        type="button"
                        onClick={() => { if (!submitted) handleRemoveFromBucket(p.id) }}
                        title={submitted ? undefined : 'Click to remove'}
                        className={cn(
                          'rounded border px-1.5 py-0.5 text-xs transition-all',
                          placedCorrectly ? 'border-emerald-400/50 bg-emerald-500/15 text-emerald-200' :
                            placedWrong ? 'border-rose-400/50 bg-rose-500/15 text-rose-200' :
                              'border-slate-600 bg-slate-800 text-slate-300 hover:border-rose-400/50',
                          submitted ? 'cursor-default' : 'cursor-pointer',
                        )}
                      >
                        Pred:{p.predicted} Act:{p.actual}
                        {submitted && (placedCorrectly ? ' ✓' : ` → ${p.bucket}`)}
                      </button>
                    )
                  })}
                  {items.length === 0 && (
                    <span className="text-xs text-slate-600">Drop predictions here</span>
                  )}
                </div>
              </div>
            )
          })}
        </div>
      </div>

      {/* Metrics panel — visible after correct submit */}
      {submitted && allCorrect && (
        <div className="rounded-xl border border-emerald-500/40 bg-emerald-500/10 p-4">
          <div className="mb-2 flex items-center gap-2 text-sm font-semibold text-emerald-100">
            <CheckCircle2 className="h-5 w-5" />
            Matrix complete — computed metrics
          </div>
          <div className="mt-3 grid grid-cols-3 gap-2 text-center">
            {[
              { label: 'Precision', value: precision.toFixed(2) },
              { label: 'Recall', value: recall.toFixed(2) },
              { label: 'F1 Score', value: f1.toFixed(2) },
            ].map(({ label, value }) => (
              <div key={label} className="rounded-lg border border-emerald-500/30 bg-emerald-500/10 p-3">
                <span className="block text-xl font-black text-emerald-200">{value}</span>
                <span className="text-xs text-emerald-300/70">{label}</span>
              </div>
            ))}
          </div>
          <p className="mt-3 text-xs text-emerald-200/70">{challenge.successMessage}</p>
        </div>
      )}

      {submitted && !allCorrect && (
        <div className="flex items-start gap-2 rounded-xl border border-rose-500/40 bg-rose-500/10 p-3 text-sm text-rose-100">
          <CircleAlert className="mt-0.5 h-5 w-5 shrink-0" />
          Some predictions are in the wrong bucket. Check the highlighted ones above.
        </div>
      )}

      <div className="flex flex-wrap gap-3">
        {!submitted && (
          <Button onClick={handleSubmit} disabled={!isAllPlaced}>Submit Matrix</Button>
        )}
        <Button variant="secondary" onClick={handleReset}>Reset</Button>
      </div>
    </div>
  )
}
