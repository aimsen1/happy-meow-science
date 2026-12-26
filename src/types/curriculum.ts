export type SubjectId = 'math' | 'physics' | 'chemistry'
export type Grade = 7 | 8 | 9
export type Difficulty = 'easy' | 'medium' | 'hard'

export interface KnowledgePoint {
  title: string
  explanation: string
  details?: string[]
  figure?: SectionFigure
  tip?: string
  core?: true
  inquiry?: true
}

export interface KnowledgeCheck {
  question: string
  answer: string
}

export interface Pitfall {
  cause: string
  guide: string
  example: string
}

export interface Exercise {
  id: string
  type: 'choice' | 'fill' | 'solution'
  difficulty: Difficulty
  featured: boolean
  prompt: string
  options?: string[]
  correctOption?: number
  answer: string
  steps: string[]
  tags: string[]
  figure?: SectionFigure
  evidence?: ExerciseEvidence
  inquiry?: true
}

export interface SectionFigure { id: string; caption: string }

export interface LessonMap {
  kind: 'compare' | 'process' | 'model'
  takeaway: string
  nodes: [label: string, explanation: string][]
  figure?: SectionFigure
}

export type ExerciseEvidence =
  | { kind: 'table'; caption: string; headers: string[]; rows: string[][] }
  | { kind: 'plot'; caption: string; x: string; y: string; xTicks: number[]; yTicks: number[];
      axes?: 'cartesian'; showPoints?: boolean; series: { label: string; points: [number, number][] }[] }
  | { kind: 'bars'; caption: string; unit: string; ticks: number[];
      bars: [label: string, value: number][]; touching?: boolean }
  | { kind: 'diagram'; caption: string; marks: DiagramMark[] }
  | { kind: 'ruler'; caption: string; start: number; end: number; majorFrom: number; majorTo: number }

export type DiagramMark =
  | { type: 'path'; d: string; tone?: 'accent' | 'second' | 'dash' | 'fill' | 'shade' }
  | { type: 'circle'; x: number; y: number; r: number; tone?: 'accent' | 'second' | 'dash' | 'fill' | 'shade' | 'open' | 'dot' }
  | { type: 'text'; x: number; y: number; label: string }

export interface PhotoAnnotation {
  /** Coordinates measured as percentages from the image's top left. */
  x: number
  y: number
  label: string
  description: string
}

export interface LessonPhoto {
  file: string
  width: number
  height: number
  alt: string
  caption: string
  author: string
  source: string
  sourceName?: string
  license: string
  licenseUrl?: string
}

export interface WorkedExample {
  prompt: string
  strategy: string
  answer: string
  steps: string[]
  evidence?: ExerciseEvidence
}

export interface ConceptComparison {
  title: string
  criterion: string
  sides: readonly [
    { label: string; explanation: string; example: string },
    { label: string; explanation: string; example: string },
  ]
  check: KnowledgeCheck
}

export interface Section {
  id: string
  title: string
  knowledge: KnowledgePoint[]
  examPoints: { title: string; frequency: 1 | 2 | 3 | 4 | 5; method: string }[]
  pitfalls: Pitfall[]
  exercises: Exercise[]
  animationIds: string[]
  figure?: SectionFigure
  chemistryCase?: import('../data/chemistry/reasoning').ChemistryCase
  knowledgeCheck?: KnowledgeCheck
  workedExample?: WorkedExample
  followUpExample?: WorkedExample
  visualExample?: WorkedExample
  photo?: LessonPhoto
  reference?: string
  lessonMap?: LessonMap
  conceptNote?: KnowledgeCheck & { links: { label:string; path:string }[] }
  conceptComparisons?: readonly ConceptComparison[]
}

export interface Chapter {
  id: string
  number: number
  title: string
  sections: Section[]
}

export interface Book {
  id: string
  subject: SubjectId
  grade: Grade
  title: string
  edition: string
  textbook: { edition: string; officialUrl: string; smartEduUrl?: string; localPdf?: string }
  chapters: Chapter[]
}
