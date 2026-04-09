import Link from 'next/link'
import { notFound } from 'next/navigation'
import { ChevronLeft, Clock3, Cpu } from 'lucide-react'
import { SandboxChallengePlayground } from '@/components/challenge/sandbox-challenge-playground'
import { SANDBOX_CHALLENGES, SANDBOX_DIFFICULTY_STYLES } from '@/data/sandbox-challenges'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { cn } from '@/lib/utils'

type Props = { params: { slug: string } }

export function generateStaticParams() {
  return SANDBOX_CHALLENGES.map((c) => ({ slug: c.slug }))
}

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

export default function SandboxChallengeDetailPage({ params }: Props) {
  const challenge = SANDBOX_CHALLENGES.find((c) => c.slug === params.slug)
  if (!challenge) notFound()

  return (
    <main className="container mx-auto space-y-6 px-4 py-8">
      <Link
        href="/sandbox"
        className="inline-flex items-center gap-1.5 text-sm text-slate-400 transition-colors hover:text-white"
      >
        <ChevronLeft className="h-4 w-4" />
        Back to Sandbox
      </Link>

      {/* Header */}
      <header className="rounded-3xl border border-slate-800 bg-gradient-to-r from-slate-950 via-slate-900 to-indigo-950 p-6 shadow-[0_0_40px_rgba(79,70,229,0.12)]">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div>
            <div className="mb-2 flex flex-wrap items-center gap-2">
              <span className={cn('rounded-full border px-2.5 py-0.5 text-xs font-semibold', SANDBOX_DIFFICULTY_STYLES[challenge.difficulty])}>
                {challenge.difficulty}
              </span>
              <span className="rounded-full border border-indigo-400/30 bg-indigo-500/10 px-2.5 py-0.5 text-xs font-medium text-indigo-200">
                {INTERACTION_LABELS[challenge.interactionType] ?? challenge.interactionType}
              </span>
              <span className="rounded-full border border-slate-700 bg-slate-800 px-2.5 py-0.5 text-xs text-slate-300">
                {challenge.domain}
              </span>
            </div>
            <h1 className="text-2xl font-bold text-white sm:text-3xl">{challenge.title}</h1>
            <p className="mt-2 max-w-2xl text-sm text-slate-300">{challenge.summary}</p>
          </div>
          <div className="flex items-center gap-1.5 rounded-xl border border-slate-700 bg-slate-800/60 px-3 py-2 text-xs text-slate-300">
            <Clock3 className="h-3.5 w-3.5" />
            {challenge.estimatedMinutes} min
          </div>
        </div>
      </header>

      {/* Content grid: guide sidebar + interactive playground */}
      <div className="grid gap-5 lg:grid-cols-3">
        {/* Guide */}
        <Card className="border-slate-800 bg-slate-950/70 lg:col-span-1">
          <CardHeader className="pb-2">
            <div className="flex items-center gap-2">
              <Cpu className="h-4 w-4 text-indigo-300" />
              <CardTitle className="text-base text-white">Problem Guide</CardTitle>
            </div>
            <CardDescription>What to learn and what to watch out for</CardDescription>
          </CardHeader>
          <CardContent className="space-y-5 text-sm">
            <div>
              <p className="mb-1 text-[11px] font-semibold uppercase tracking-widest text-slate-500">The Problem</p>
              <p className="text-slate-300">{challenge.guide.explanation}</p>
            </div>
            <div>
              <p className="mb-1 text-[11px] font-semibold uppercase tracking-widest text-slate-500">After Solving</p>
              <p className="text-slate-300">{challenge.guide.expectedAfterSolve}</p>
            </div>
            <div>
              <p className="mb-2 text-[11px] font-semibold uppercase tracking-widest text-slate-500">Key Considerations</p>
              <ul className="space-y-1.5">
                {challenge.guide.considerations.map((item) => (
                  <li key={item} className="flex items-start gap-2 text-slate-300">
                    <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-indigo-400" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>

            {/* Test case */}
            <div className="rounded-xl border border-slate-800 bg-slate-900 p-3 text-xs">
              <p className="mb-1 font-semibold uppercase tracking-widest text-slate-500">Input</p>
              <p className="font-mono text-slate-200">{challenge.input}</p>
              <p className="mt-2 mb-1 font-semibold uppercase tracking-widest text-emerald-500/80">Expected Output</p>
              <p className="font-mono text-emerald-200">{challenge.expectedOutput}</p>
            </div>
          </CardContent>
        </Card>

        {/* Interactive Playground */}
        <div className="lg:col-span-2">
          <Card className="border-slate-800 bg-slate-950/70">
            <CardHeader className="pb-3">
              <CardTitle className="text-lg text-white">Interactive Challenge</CardTitle>
              <CardDescription>{INTERACTION_LABELS[challenge.interactionType]} — complete the interaction to validate your understanding</CardDescription>
            </CardHeader>
            <CardContent>
              <SandboxChallengePlayground challenge={challenge} />
            </CardContent>
          </Card>
        </div>
      </div>
    </main>
  )
}
