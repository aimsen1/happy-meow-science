import type { Chapter, Exercise } from '../../types/curriculum'
import type { InquiryVolume } from './inquiryTypes'
import { inquiry8a } from './inquiry8a'
import { inquiry8b } from './inquiry8b'
import { inquiry9Foundations } from './inquiry9Foundations'
import { inquiry9Applications } from './inquiry9Applications'

const entries: InquiryVolume = { ...inquiry8a, ...inquiry8b, ...inquiry9Foundations, ...inquiry9Applications }

export function addPhysicsInquiry(chapters: Chapter[]) {
  for (const chapter of chapters) {
    const lessons = entries[chapter.number]
    if (!lessons || Object.keys(lessons).length !== chapter.sections.length) {
      throw new Error('物理探究内容与目录不匹配：' + chapter.title)
    }
    chapter.sections.forEach((section, index) => {
      const lesson = lessons[section.id]
      if (!lesson) throw new Error('缺少物理探究内容：' + chapter.title + ' / ' + section.title)
      const { concept: [title, explanation, reasoning, example], question } = lesson
      section.knowledge.splice(1, 0, { title, explanation, details: [reasoning, example], inquiry: true })
      const base = {
        id: 'physics-ch-' + chapter.number + '-' + section.id + '-inquiry-1',
        difficulty: question.difficulty, prompt: question.prompt, steps: [...question.steps],
        featured: question.difficulty === 'hard', inquiry: true as const,
        tags: [section.title, title], evidence: question.evidence,
      }
      let exercise: Exercise
      if (question.type === 'choice') {
        const [answer, ...options] = question.choices
        const correctOption = (chapter.number + index) % question.choices.length
        options.splice(correctOption, 0, answer)
        exercise = { ...base, type: 'choice', answer, options, correctOption }
      } else {
        exercise = { ...base, type: question.type, answer: question.answer }
      }
      section.exercises.push(exercise)
    })
  }
}
