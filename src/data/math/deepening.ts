import type { Chapter, Exercise } from '../../types/curriculum'
import { deepening7 } from './deepening7'
import { deepening8 } from './deepening8'
import { deepening9 } from './deepening9'

interface LessonExtension {
  title: string
  explanation: string
  example: string
}

export type MathExtension = Record<number, {
  lessons: readonly LessonExtension[]
  practice: {
    section: number
    exercise: Omit<Exercise, 'id' | 'tags' | 'featured'>
  }
}>

const extension: MathExtension = { ...deepening7, ...deepening8, ...deepening9 }

export function addMathDeepening(chapters: Chapter[]) {
  for (const chapter of chapters) {
    const entry = extension[chapter.number]
    if (entry?.lessons.length !== chapter.sections.length) {
      throw new Error('数学知识拓展与目录不匹配：' + chapter.title)
    }
    for (const [index, { title, explanation, example }] of entry.lessons.entries()) {
      chapter.sections[index].knowledge.push({ title, explanation, details: [example], core: true })
    }
    const section = chapter.sections.find(section => section.id === 's-' + entry.practice.section)
    if (!section) throw new Error('数学进阶应用题引用无效：' + chapter.title)
    const exercise = entry.practice.exercise
    section.exercises.push({
      ...exercise,
      id: 'math-ch-' + chapter.number + '-' + section.id + '-extension-1',
      featured: exercise.difficulty === 'hard',
      tags: [section.title, '进阶应用'],
    })
  }
}
