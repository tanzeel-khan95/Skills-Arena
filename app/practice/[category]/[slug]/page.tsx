'use client'

import { useMemo } from 'react'
import { useParams } from 'next/navigation'
import { Play, RotateCcw, Lightbulb } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { ChallengeDescription } from '@/components/challenge/challenge-description'
import { CodeEditor } from '@/components/challenge/code-editor'
import { HintPanel } from '@/components/challenge/hint-panel'
import { TestResults } from '@/components/challenge/test-results'
import { MetricsDashboard } from '@/components/challenge/metrics-dashboard'
import { challenges } from '@/data/challenges'
import { useChallengeStore } from '@/stores/challenge-store'

export default function ChallengePage() {
  const params = useParams<{ category: string; slug: string }>()
  const challenge = useMemo(
    () => challenges.find((item) => item.category === params.category && item.slug === params.slug),
    [params.category, params.slug]
  )

  const { code, setCode, isRunning, runCode, submitCode, resetCode, revealHint, hintsUsed } = useChallengeStore()

  if (!challenge) {
    return (
      <main className="container mx-auto px-4 py-10">
        <h1 className="text-2xl font-semibold">Challenge not found</h1>
      </main>
    )
  }

  return (
    <main className="grid min-h-[calc(100vh-8rem)] grid-cols-1 lg:grid-cols-2">
      <section className="border-r border-neutral-200 p-6 dark:border-neutral-800">
        <Tabs defaultValue="description">
          <TabsList>
            <TabsTrigger value="description">Description</TabsTrigger>
            <TabsTrigger value="hints">Hints</TabsTrigger>
            <TabsTrigger value="metrics">Metrics</TabsTrigger>
          </TabsList>
          <TabsContent value="description" className="pt-4">
            <ChallengeDescription
              title={challenge.title}
              description={challenge.description}
              complexity={{ time: challenge.timeComplexity, space: challenge.spaceComplexity }}
            />
          </TabsContent>
          <TabsContent value="hints" className="pt-4">
            <HintPanel hints={challenge.hints} hintsUsed={hintsUsed} />
          </TabsContent>
          <TabsContent value="metrics" className="pt-4">
            <MetricsDashboard timeComplexity={challenge.timeComplexity} spaceComplexity={challenge.spaceComplexity} />
          </TabsContent>
        </Tabs>
      </section>

      <section className="flex flex-col">
        <div className="flex items-center justify-between border-b border-neutral-200 p-3 dark:border-neutral-800">
          <div className="flex gap-2">
            <Button variant="outline" size="sm" onClick={resetCode} aria-label="Reset code">
              <RotateCcw className="h-4 w-4" />
              Reset
            </Button>
            <Button variant="outline" size="sm" onClick={revealHint} aria-label="Reveal hint">
              <Lightbulb className="h-4 w-4" />
              Hint
            </Button>
          </div>
          <div className="flex gap-2">
            <Button variant="outline" size="sm" onClick={runCode} loading={isRunning} aria-label="Run code">
              <Play className="h-4 w-4" />
              Run
            </Button>
            <Button size="sm" onClick={submitCode} loading={isRunning} aria-label="Submit code">
              Submit
            </Button>
          </div>
        </div>
        <div className="h-[420px]">
          <CodeEditor code={code} onChange={setCode} />
        </div>
        <div className="border-t border-neutral-200 p-4 dark:border-neutral-800">
          <TestResults passed={hintsUsed > 0 ? 1 : 0} total={challenge.testCases.length} />
        </div>
      </section>
    </main>
  )
}
