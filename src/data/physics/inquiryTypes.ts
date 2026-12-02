import type { Difficulty, ExerciseEvidence } from '../../types/curriculum'

type InquiryQuestion = {
  difficulty: Difficulty
  prompt: string
  steps: readonly [string, string, ...string[]]
  evidence?: ExerciseEvidence
} & (
  | { type: 'choice'; choices: readonly [correct: string, string, string, string] }
  | { type: 'fill' | 'solution'; answer: string }
)

export type InquiryVolume = Record<number, Record<string, {
  concept: readonly [title: string, explanation: string, reasoning: string, example: string]
  question: InquiryQuestion
}>>
