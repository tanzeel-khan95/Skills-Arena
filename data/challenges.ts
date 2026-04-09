import { Challenge } from '@/types/challenge'

export const challenges: Challenge[] = [
  {
    id: '1',
    slug: 'two-sum',
    title: 'Two Sum',
    description: 'Given an array of integers nums and an integer target, return the two indices whose values sum to target.',
    difficulty: 'easy',
    category: 'arrays',
    pattern: 'Hash Table',
    acceptanceRate: 89,
    attempts: 12450,
    completed: true,
    testCases: [
      {
        id: '1',
        input: { nums: [2, 7, 11, 15], target: 9 },
        expected: [0, 1],
        description: 'Basic case'
      }
    ],
    starterCode: {
      javascript: `function twoSum(nums, target) {\n  // Write your code here\n}`,
      typescript: `function twoSum(nums: number[], target: number): number[] {\n  // Write your code here\n  return []\n}`
    },
    hints: ['Use a hash map', 'Check complement before storing current value', 'Target complexity: O(n)'],
    timeComplexity: 'O(n)',
    spaceComplexity: 'O(n)'
  },
  {
    id: '2',
    slug: 'best-time-to-buy-and-sell-stock',
    title: 'Best Time to Buy and Sell Stock',
    description: 'Find the maximum profit from a single stock trade.',
    difficulty: 'easy',
    category: 'arrays',
    pattern: 'Two Pointers',
    acceptanceRate: 72,
    attempts: 10400,
    completed: false,
    testCases: [
      {
        id: '1',
        input: { prices: [7, 1, 5, 3, 6, 4] },
        expected: 5,
        description: 'Simple profit example'
      }
    ],
    starterCode: {
      javascript: `function maxProfit(prices) {\n  // Write your code here\n}`
    },
    hints: ['Track minimum price so far', 'Update max profit at each step', 'Single pass is enough'],
    timeComplexity: 'O(n)',
    spaceComplexity: 'O(1)'
  }
]
