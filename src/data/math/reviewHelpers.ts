import type { ConceptComparison, DiagramMark, Exercise, ExerciseEvidence } from '../../types/curriculum'

export interface ReviewLesson {
  comparison: ConceptComparison
  exercise?: Pick<Exercise, 'difficulty' | 'prompt' | 'answer' | 'steps'> & { evidence: ExerciseEvidence }
}

export type MathReview = Record<number, Record<string, ReviewLesson>>

type PathTone = NonNullable<Extract<DiagramMark, { type: 'path' }>['tone']>
type CircleTone = NonNullable<Extract<DiagramMark, { type: 'circle' }>['tone']>
export const stroke = (d: string, tone?: PathTone): DiagramMark => ({ type: 'path', d, tone })
export const circle = (x: number, y: number, r: number, tone?: CircleTone): DiagramMark => ({ type: 'circle', x, y, r, tone })
export const label = (x: number, y: number, content: string): DiagramMark => ({ type: 'text', x, y, label: content })
export const diagram = (caption: string, ...marks: DiagramMark[]): ExerciseEvidence => ({ kind: 'diagram', caption, marks })
export const table = (caption: string, headers: string[], rows: string[][]): ExerciseEvidence => ({ kind: 'table', caption, headers, rows })
export const bars = (caption: string, unit: string, ticks: number[], data: [string, number][], touching = false): ExerciseEvidence =>
  ({ kind: 'bars', caption, unit, ticks, bars: data, touching })
export const plot = (
  caption: string, x: string, y: string, xTicks: number[], yTicks: number[],
  series: Extract<ExerciseEvidence, { kind: 'plot' }>['series'], cartesian = false,
): ExerciseEvidence => ({ kind: 'plot', caption, x, y, xTicks, yTicks, series, axes: cartesian ? 'cartesian' : undefined })
