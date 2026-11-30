export type SubjectId = 'math' | 'physics' | 'chemistry'
export type Grade = 7 | 8 | 9
export type Difficulty = 'easy' | 'medium' | 'hard'

export interface KnowledgePoint {
  title: string
  explanation: string
  details?: string[]
  figure?: SectionFigure
  tip?: string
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
}

export interface SectionFigure { id: string; caption: string }

export interface WorkedExample {
  prompt: string
  strategy: string
  answer: string
  steps: string[]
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
  knowledgeCheck?: KnowledgeCheck
  workedExample?: WorkedExample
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
