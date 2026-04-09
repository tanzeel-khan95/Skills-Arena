export type Difficulty = 'easy' | 'medium' | 'hard'

export type TestCase = {
  id: string
  input: Record<string, unknown>
  expected: unknown
  description: string
}

export type Challenge = {
  id: string
  slug: string
  title: string
  description: string
  difficulty: Difficulty
  category: string
  pattern: string
  acceptanceRate: number
  attempts: number
  completed: boolean
  testCases: TestCase[]
  starterCode: Record<string, string>
  hints: string[]
  timeComplexity: string
  spaceComplexity: string
}
