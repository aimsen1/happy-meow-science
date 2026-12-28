import { additionalPairs } from './additionalPairs'
import { completePairs } from '../lessonPairs'
import type { Chapter, ConceptComparison, Exercise, ExerciseEvidence } from '../../types/curriculum'
import { review8a } from './review8a'
import { review8b } from './review8b'
import { review9 } from './review9'

interface ReviewLesson {
  comparison: ConceptComparison
  exercise?: Pick<Exercise, 'difficulty' | 'prompt' | 'answer' | 'steps'> & { evidence: ExerciseEvidence }
}

export type PhysicsReview = Record<number, Record<string, ReviewLesson>>

const reviews: PhysicsReview = { ...review8a, ...review8b, ...review9 }

export function addPhysicsReview(chapters: Chapter[]) {
  for (const chapter of chapters) {
    for (const [id, { comparison, exercise }] of Object.entries(reviews[chapter.number] ?? {})) {
      const section = chapter.sections.find(section => section.id === id)
      if (!section) throw new Error('物理概念对照引用无效：' + chapter.title + ' / ' + id)
      section.conceptComparisons = [comparison]
      if (exercise) {
        section.exercises.unshift({
          ...exercise,
          id: 'physics-ch-' + chapter.number + '-' + id + '-evidence-review',
          tags: [section.title, comparison.title, '证据推理'],
          type: 'solution',
          featured: exercise.difficulty === 'hard',
        })
      }
    }
  }
  completePairs(chapters,additionalPairs)
}
