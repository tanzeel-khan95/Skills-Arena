'use client'

import { useMemo, useState } from 'react'
import Link from 'next/link'
import { Clock3 } from 'lucide-react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { SANDBOX_CHALLENGES, SANDBOX_DIFFICULTY_STYLES } from '@/data/sandbox-challenges'
import { cn } from '@/lib/utils'

const INTERACTION_LABELS: Record<string, string> = {
  'workflow-builder': 'Workflow Builder',
  'step-simulation': 'Step Simulation',
  'sort-visualizer': 'Sort Visualizer',
  'grid-traversal': 'Grid Traversal',
  'window-slider': 'Window Slider',
  'grid-builder': 'Grid Builder',
  'spot-the-bug': 'Spot the Bug',
  'parameter-slider': 'Parameter Slider',
  'matrix-builder': 'Matrix Builder',
}

export default function SandboxPage() {
  const [selectedDomain, setSelectedDomain] = useState<'All' | 'DSA' | 'AI/ML'>('All')
  const [selectedDifficulty, setSelectedDifficulty] = useState<'All' | 'Easy' | 'Medium' | 'Hard'>('All')
  const [selectedTime, setSelectedTime] = useState<'All' | '10' | '15'>('All')

  const filteredChallenges = useMemo(
    () =>
      SANDBOX_CHALLENGES.filter((challenge) => {
        const matchesDomain = selectedDomain === 'All' || challenge.domain === selectedDomain
        const matchesDifficulty = selectedDifficulty === 'All' || challenge.difficulty === selectedDifficulty
        const matchesTime =
          selectedTime === 'All' || (selectedTime === '10' ? challenge.estimatedMinutes <= 10 : challenge.estimatedMinutes <= 15)

        return matchesDomain && matchesDifficulty && matchesTime
      }),
    [selectedDifficulty, selectedDomain, selectedTime]
  )

  return (
    <main className="container mx-auto px-4 py-8">
      <header className="mb-8 rounded-3xl border border-slate-800 bg-gradient-to-r from-slate-950 via-slate-900 to-indigo-950 p-6 shadow-[0_0_40px_rgba(79,70,229,0.15)]">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div>
            <h1 className="text-3xl font-bold text-white sm:text-4xl">Sandbox Challenges</h1>
            <p className="mt-2 max-w-2xl text-sm text-slate-300">
              Pick a puzzle card to open a dedicated challenge page with full guide and interactive solver
            </p>
          </div>
          <div className="rounded-xl border border-indigo-400/30 bg-indigo-500/15 px-4 py-3 text-xs text-indigo-100">
            10 static interactive modules live
          </div>
        </div>
      </header>

      <section className="mb-6 rounded-2xl border border-slate-800 bg-slate-950/70 p-4">
        <div className="flex flex-wrap items-center gap-3">
          <span className="text-xs font-semibold uppercase tracking-wide text-slate-400">Filters</span>
          {(['All', 'DSA', 'AI/ML'] as const).map((domain) => (
            <button
              key={domain}
              type="button"
              onClick={() => setSelectedDomain(domain)}
              className={cn(
                'rounded-full border px-3 py-1 text-xs transition-all',
                selectedDomain === domain ? 'border-blue-500 bg-blue-500/20 text-blue-100' : 'border-neutral-700 text-slate-300 hover:border-neutral-500'
              )}
            >
              {domain}
            </button>
          ))}
          {(['All', 'Easy', 'Medium', 'Hard'] as const).map((difficulty) => (
            <button
              key={difficulty}
              type="button"
              onClick={() => setSelectedDifficulty(difficulty)}
              className={cn(
                'rounded-full border px-3 py-1 text-xs transition-all',
                selectedDifficulty === difficulty ? 'border-violet-500 bg-violet-500/20 text-violet-100' : 'border-neutral-700 text-slate-300 hover:border-neutral-500'
              )}
            >
              {difficulty}
            </button>
          ))}
          <select
            aria-label="Filter by estimated solve time"
            value={selectedTime}
            onChange={(event) => setSelectedTime(event.target.value as 'All' | '10' | '15')}
            className="rounded-full border border-neutral-700 bg-neutral-900 px-3 py-1 text-xs text-slate-200 outline-none ring-0 focus:border-blue-500"
          >
            <option value="All">Any time</option>
            <option value="10">10 min or less</option>
            <option value="15">15 min or less</option>
          </select>
          <button
            type="button"
            onClick={() => {
              setSelectedDomain('All')
              setSelectedDifficulty('All')
              setSelectedTime('All')
            }}
            className="rounded-full border border-neutral-600 px-3 py-1 text-xs text-slate-300 hover:border-neutral-400"
          >
            Reset
          </button>
          <span className="ml-auto text-xs text-slate-400">{filteredChallenges.length} challenge(s)</span>
        </div>
      </section>

      <section className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {filteredChallenges.map((challenge) => (
          <Link key={challenge.id} href={`/sandbox/${challenge.slug}`} className="group">
            <Card className="h-full border-slate-800 bg-slate-950/80 transition-all duration-300 group-hover:-translate-y-1 group-hover:border-indigo-500/70 group-hover:bg-slate-900/95 group-hover:shadow-[0_12px_30px_rgba(79,70,229,0.2)]">
              <CardHeader>
                <div className="flex items-start justify-between gap-3">
                  <CardTitle className="text-lg text-white">{challenge.title}</CardTitle>
                  <span className={cn('rounded-full border px-2 py-0.5 text-[10px] font-semibold', SANDBOX_DIFFICULTY_STYLES[challenge.difficulty])}>
                    {challenge.difficulty}
                  </span>
                </div>
                <CardDescription>{challenge.summary}</CardDescription>
              </CardHeader>
              <CardContent className="space-y-2 pt-0">
                <span className="inline-block rounded-full border border-indigo-400/25 bg-indigo-500/10 px-2 py-0.5 text-[10px] font-medium text-indigo-200">
                  {INTERACTION_LABELS[challenge.interactionType] ?? challenge.interactionType}
                </span>
                <div className="flex items-center justify-between text-xs text-slate-400">
                  <span>{challenge.domain}</span>
                  <span className="flex items-center gap-1">
                    <Clock3 className="h-3 w-3" />
                    {challenge.estimatedMinutes} min
                  </span>
                </div>
              </CardContent>
            </Card>
          </Link>
        ))}
        {!filteredChallenges.length ? (
          <Card className="border-dashed border-neutral-700 bg-neutral-950/40 sm:col-span-2 lg:col-span-3">
            <CardContent className="py-8 text-center text-sm text-slate-400">No challenges found for selected filters</CardContent>
          </Card>
        ) : null}
      </section>
    </main>
  )
}
