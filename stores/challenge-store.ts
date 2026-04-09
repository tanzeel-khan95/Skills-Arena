import { create } from 'zustand'

type Language = 'javascript' | 'python' | 'typescript'

type ChallengeState = {
  code: string
  language: Language
  isRunning: boolean
  showHints: boolean
  hintsUsed: number
  setCode: (code: string) => void
  setLanguage: (language: Language) => void
  runCode: () => Promise<void>
  submitCode: () => Promise<void>
  resetCode: () => void
  revealHint: () => void
}

export const useChallengeStore = create<ChallengeState>((set, get) => ({
  code: '// Write your solution here',
  language: 'javascript',
  isRunning: false,
  showHints: false,
  hintsUsed: 0,
  setCode: (code) => set({ code }),
  setLanguage: (language) => set({ language }),
  runCode: async () => {
    set({ isRunning: true })
    await new Promise((resolve) => setTimeout(resolve, 600))
    set({ isRunning: false })
  },
  submitCode: async () => {
    set({ isRunning: true })
    await new Promise((resolve) => setTimeout(resolve, 900))
    set({ isRunning: false })
  },
  resetCode: () => set({ code: '// Write your solution here' }),
  revealHint: () => {
    const { hintsUsed } = get()
    set({ showHints: true, hintsUsed: hintsUsed + 1 })
  }
}))
