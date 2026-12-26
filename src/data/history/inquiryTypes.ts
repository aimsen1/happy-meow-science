import type { ExerciseEvidence } from '../../types/curriculum'

export interface HistoryEvidenceTask {
  id: string
  label: string
  observation: ExerciseEvidence | { kind: 'gw150914' | 'galileo-jupiter' | 'fullerene-mass' | 'declination' }
  prompt: string
  choices: readonly [string, string, string]
  answer: 0 | 1 | 2
  feedback: readonly [string, string, string]
}

export interface HistoryInquiry {
  title: string
  introduction: string
  tasks: readonly [HistoryEvidenceTask, HistoryEvidenceTask, ...HistoryEvidenceTask[]]
  source: readonly [label: string, url: string]
}
