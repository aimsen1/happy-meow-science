import { additionalPairs } from './additionalPairs'
import { completePairs } from '../lessonPairs'
import type { Chapter } from '../../types/curriculum'
import type { MathReview } from './reviewHelpers'
import { review7 } from './review7'
import { review8 } from './review8'
import { review9 } from './review9'

const reviews: MathReview = { ...review7, ...review8, ...review9 }

export function addMathReview(chapters: Chapter[]) {
  for (const chapter of chapters) {
    for (const [id, { comparison, exercise }] of Object.entries(reviews[chapter.number] ?? {})) {
      const section = chapter.sections.find(section => section.id === id)
      if (!section) throw new Error('数学概念对照引用无效：' + chapter.title + ' / ' + id)
      section.conceptComparisons = [comparison]
      if (exercise) {
        section.exercises.unshift({
          ...exercise,
          id: 'math-ch-' + chapter.number + '-' + id + '-evidence-review',
          tags: [section.title, comparison.title, '证据推理'],
          type: 'solution',
          featured: exercise.difficulty === 'hard',
        })
      }
    }
  }
  completePairs(chapters,additionalPairs)
}
