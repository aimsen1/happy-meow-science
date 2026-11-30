import type { Book, Difficulty, Exercise, Section } from '../types/curriculum'

export type PracticeQuestion =
  | { difficulty: Difficulty; prompt: string; choices: [string, string, string, string]; steps: string[] }
  | { difficulty: Difficulty; prompt: string; answer: string; steps: string[] }
export type PracticeSets = Record<number, [section: number, questions: PracticeQuestion[]][]>

function attach(book: Book, chapter: number, section: Section, questions: PracticeQuestion[], kind: 'review' | 'applied', offset: number) {
  section.exercises.push(...questions.map((question, index): Exercise => {
    const id = book.id + '-ch-' + chapter + '-' + section.id + '-' + kind + '-' + (offset + index + 1)
    const featured = question.difficulty === 'hard'
    if ('choices' in question) {
      const correctOption = (chapter + offset + index) % question.choices.length
      const [correct, ...options] = question.choices
      options.splice(correctOption, 0, correct)
      return { id, type:'choice', difficulty:question.difficulty, featured, prompt:question.prompt,
        options, correctOption, answer:correct, steps:question.steps, tags:[section.title,'概念辨析'] }
    }
    return { id, type:'solution', difficulty:question.difficulty, featured, prompt:question.prompt,
      answer:question.answer, steps:question.steps, tags:[section.title,'综合运用'] }
  }))
}

export function addPracticeSets(book: Book, sets: PracticeSets, kind: 'review' | 'applied') {
  for (const chapter of book.chapters) {
    const offsets = new Map<number, number>()
    for (const [number, questions] of sets[chapter.number] ?? []) {
      const section = chapter.sections[number - 1]
      if (!section) throw new Error(book.id + ' 的习题关联到不存在的第 ' + chapter.number + ' 章第 ' + number + ' 节')
      const offset = offsets.get(number) ?? 0
      attach(book, chapter.number, section, questions, kind, offset)
      offsets.set(number, offset + questions.length)
    }
  }
}
