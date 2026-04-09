'use client'

import { type KeyboardEvent, useMemo, useState } from 'react'
import { CheckCircle2, CircleAlert, Grip } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { cn } from '@/lib/utils'
import type { WorkflowBuilderChallenge } from '@/data/sandbox-challenges'

export const ChallengeWorkflowBuilder = ({ challenge }: { challenge: WorkflowBuilderChallenge }) => {
  const [placements, setPlacements] = useState<Array<string | null>>(Array.from({ length: challenge.slots.length }, () => null))
  const [draggedNodeId, setDraggedNodeId] = useState<string | null>(null)
  const [selectedNodeId, setSelectedNodeId] = useState<string | null>(null)
  const [feedback, setFeedback] = useState<{ type: 'success' | 'error'; message: string } | null>(null)

  const usedNodeIds = useMemo(() => new Set(placements.filter(Boolean) as string[]), [placements])
  const solvedCount = useMemo(() => placements.filter(Boolean).length, [placements])

  const handleReset = () => {
    setPlacements(Array.from({ length: challenge.slots.length }, () => null))
    setDraggedNodeId(null)
    setSelectedNodeId(null)
    setFeedback(null)
  }

  const handleDrop = (slotIndex: number, nodeId: string) => {
    setPlacements((prev) => {
      const next = [...prev]
      const existing = next.findIndex((v) => v === nodeId)
      if (existing !== -1) next[existing] = null
      next[slotIndex] = nodeId
      return next
    })
    setSelectedNodeId(null)
    setFeedback(null)
  }

  const handleSlotKey = (event: KeyboardEvent<HTMLDivElement>, slotIndex: number) => {
    if (event.key !== 'Enter' && event.key !== ' ') return
    event.preventDefault()
    if (!selectedNodeId) return
    handleDrop(slotIndex, selectedNodeId)
  }

  const handleClearSlot = (slotIndex: number) => {
    setPlacements((prev) => { const next = [...prev]; next[slotIndex] = null; return next })
    setFeedback(null)
  }

  const handleVerify = () => {
    if (solvedCount < challenge.slots.length) {
      setFeedback({ type: 'error', message: `Fill all ${challenge.slots.length} slots before verifying.` })
      return
    }
    const correct = placements.every((id, i) => id === challenge.solution[i])
    setFeedback(correct
      ? { type: 'success', message: challenge.successMessage }
      : { type: 'error', message: 'Sequence mismatch — re-check the execution order.' })
  }

  return (
    <div className="grid gap-4 lg:grid-cols-12">
      {/* Toolbox */}
      <div className="space-y-2 lg:col-span-4">
        <p className="text-xs font-semibold uppercase tracking-widest text-slate-400">Available Nodes</p>
        <div className="space-y-2">
          {challenge.nodes.map((node) => {
            const isUsed = usedNodeIds.has(node.id)
            const isSelected = selectedNodeId === node.id
            return (
              <button
                key={node.id}
                type="button"
                draggable={!isUsed}
                onDragStart={() => setDraggedNodeId(node.id)}
                onDragEnd={() => setDraggedNodeId(null)}
                onClick={() => setSelectedNodeId(isSelected ? null : node.id)}
                disabled={isUsed}
                aria-label={`Node: ${node.label}`}
                className={cn(
                  'w-full rounded-xl border p-3 text-left transition-all duration-150',
                  'border-slate-700 bg-slate-900/80',
                  isSelected && 'ring-2 ring-indigo-400 border-indigo-500',
                  isUsed ? 'cursor-not-allowed opacity-40' : 'cursor-grab hover:border-indigo-400/70 hover:bg-slate-800',
                )}
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="text-sm font-medium text-slate-100">{node.label}</span>
                  {isUsed
                    ? <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-400" />
                    : <Grip className="h-4 w-4 shrink-0 text-slate-500" />}
                </div>
                <p className="mt-1 text-xs text-slate-400">{node.hint}</p>
              </button>
            )
          })}
        </div>
      </div>

      {/* Workflow canvas */}
      <div className="space-y-3 lg:col-span-8">
        <div className="flex items-center justify-between">
          <p className="text-xs font-semibold uppercase tracking-widest text-slate-400">Workflow Canvas</p>
          <span className="rounded-full border border-indigo-500/40 bg-indigo-500/10 px-3 py-0.5 text-xs text-indigo-200">
            {solvedCount}/{challenge.slots.length} placed
          </span>
        </div>

        <div className="space-y-2">
          {challenge.slots.map((slot, i) => {
            const nodeId = placements[i]
            const node = challenge.nodes.find((n) => n.id === nodeId)
            return (
              <div key={slot} className="rounded-xl border border-slate-800 bg-slate-900/60 p-3">
                <div className="mb-2 flex items-center justify-between gap-2">
                  <span className="text-xs font-medium text-slate-300">Step {i + 1} — {slot}</span>
                  <Button variant="ghost" size="sm" className="h-6 px-2 text-xs" onClick={() => handleClearSlot(i)} disabled={!nodeId}>
                    Clear
                  </Button>
                </div>
                <div
                  role="button"
                  tabIndex={0}
                  aria-label={`Drop zone: ${slot}`}
                  onDragOver={(e) => e.preventDefault()}
                  onDrop={(e) => { e.preventDefault(); if (draggedNodeId) handleDrop(i, draggedNodeId) }}
                  onKeyDown={(e) => handleSlotKey(e, i)}
                  className={cn(
                    'min-h-12 w-full rounded-lg border border-dashed p-3 text-sm transition-all',
                    node
                      ? 'border-indigo-400/50 bg-indigo-500/10 text-indigo-100'
                      : 'border-slate-700 bg-slate-950 text-slate-500 hover:border-indigo-400/40',
                  )}
                >
                  {node
                    ? <div className="flex items-center gap-2"><Grip className="h-4 w-4 text-indigo-300" />{node.label}</div>
                    : <span>Drop a node here, or select one and press Space</span>}
                </div>
              </div>
            )
          })}
        </div>

        <div className="flex flex-wrap gap-3 pt-1">
          <Button onClick={handleVerify}>Verify Workflow</Button>
          <Button variant="secondary" onClick={handleReset}>Reset</Button>
        </div>

        {feedback && (
          <div className={cn(
            'flex items-start gap-2 rounded-xl border p-3 text-sm',
            feedback.type === 'success'
              ? 'border-emerald-500/40 bg-emerald-500/10 text-emerald-100'
              : 'border-rose-500/40 bg-rose-500/10 text-rose-100',
          )}>
            {feedback.type === 'success'
              ? <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0" />
              : <CircleAlert className="mt-0.5 h-4 w-4 shrink-0" />}
            {feedback.message}
          </div>
        )}
      </div>
    </div>
  )
}
