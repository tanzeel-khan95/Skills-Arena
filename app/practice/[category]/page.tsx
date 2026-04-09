import Link from 'next/link'
import { notFound } from 'next/navigation'
import { challenges } from '@/data/challenges'

type Props = {
  params: Promise<{ category: string }>
}

export default async function CategoryPage({ params }: Props) {
  const { category } = await params
  const filtered = challenges.filter((challenge) => challenge.category === category)

  if (filtered.length === 0) {
    notFound()
  }

  return (
    <main className="container mx-auto px-4 py-10">
      <h1 className="text-4xl font-bold capitalize">{category} challenges</h1>
      <ul className="mt-6 space-y-3">
        {filtered.map((challenge) => (
          <li key={challenge.id} className="rounded-lg border border-neutral-200 p-4 dark:border-neutral-800">
            <Link href={`/practice/${challenge.category}/${challenge.slug}`} className="font-medium hover:text-primary-700">
              {challenge.title}
            </Link>
          </li>
        ))}
      </ul>
    </main>
  )
}
