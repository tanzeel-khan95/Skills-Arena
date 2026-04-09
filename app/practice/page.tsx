'use client'

import { useMemo, useState } from 'react'
import Link from 'next/link'
import { ArrowRight, Search, CheckCircle, Circle } from 'lucide-react'
import { challenges } from '@/data/challenges'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Input } from '@/components/ui/input'
import { buttonVariants } from '@/components/ui/button'
import { cn } from '@/lib/utils'

export default function PracticePage() {
  const [searchQuery, setSearchQuery] = useState('')

  const filteredChallenges = useMemo(
    () => challenges.filter((challenge) => challenge.title.toLowerCase().includes(searchQuery.toLowerCase())),
    [searchQuery]
  )

  return (
    <main className="container mx-auto px-4 py-10">
      <h1 className="text-4xl font-bold">Practice Challenges</h1>
      <p className="mt-2 text-neutral-600 dark:text-neutral-400">Master patterns through focused coding exercises</p>
      <div className="relative mt-8 max-w-xl">
        <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-neutral-400" />
        <Input value={searchQuery} onChange={(event) => setSearchQuery(event.target.value)} placeholder="Search challenges..." className="pl-9" />
      </div>
      <section className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {filteredChallenges.map((challenge) => (
          <Card key={challenge.id} className="flex flex-col">
            <CardHeader>
              <div className="mb-2 flex items-center justify-between">
                <Badge variant={challenge.difficulty}>{challenge.difficulty}</Badge>
                {challenge.completed ? <CheckCircle className="h-4 w-4 text-success-600" /> : <Circle className="h-4 w-4 text-neutral-400" />}
              </div>
              <CardTitle>{challenge.title}</CardTitle>
              <CardDescription>{challenge.pattern}</CardDescription>
            </CardHeader>
            <CardContent className="flex h-full flex-col justify-between">
              <p className="text-sm text-neutral-600 dark:text-neutral-400">{challenge.description}</p>
              <div className="mt-5 flex items-center justify-between">
                <span className="text-xs text-neutral-500">{challenge.acceptanceRate}% acceptance</span>
                <Link
                  href={`/practice/${challenge.category}/${challenge.slug}`}
                  className={cn(buttonVariants({ variant: 'ghost', size: 'sm' }), 'h-8')}
                >
                  Solve
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </CardContent>
          </Card>
        ))}
      </section>
    </main>
  )
}
