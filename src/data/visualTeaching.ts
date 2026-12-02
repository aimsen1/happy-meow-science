import type { Book, Exercise, ExerciseEvidence, LessonMap, SectionFigure, WorkedExample } from '../types/curriculum'
import { mathVisualTeaching } from './math/visualTeaching'
import { physicsVisualTeaching } from './physics/visualTeaching'
import { chemistryVisualTeaching } from './chemistry/visualTeaching'

export interface VisualLesson {
  book: string
  chapter: number
  section: number
  map: LessonMap & { figure: SectionFigure }
  example: WorkedExample & { evidence: ExerciseEvidence }
  practice: Pick<Exercise, 'prompt' | 'answer' | 'steps' | 'tags'> & { evidence: ExerciseEvidence }
}

export function addVisualTeaching(books: Book[]) {
  for (const entry of [...mathVisualTeaching, ...physicsVisualTeaching, ...chemistryVisualTeaching]) {
    const section = books.find(book => book.id === entry.book)
      ?.chapters.find(chapter => chapter.number === entry.chapter)
      ?.sections.find(section => section.id === 's-' + entry.section)
    if (!section || section.visualExample) throw new Error('图解例题课时引用无效：' + entry.map.figure.id)

    section.lessonMap = entry.map
    section.visualExample = entry.example
    section.exercises.unshift({
      ...entry.practice,
      id: entry.book + '-diagram-transfer-' + entry.chapter + '-' + entry.section,
      difficulty: 'medium',
      type: 'solution',
      featured: false,
    })
  }
}
