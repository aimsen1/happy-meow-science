import type { Chapter, Difficulty, KnowledgePoint } from '../../types/curriculum'

type TextPair = [title: string, text: string]
type Question = [difficulty: Difficulty, prompt: string, answer: string, ...steps: string[]]
interface Lesson {
  knowledge: TextPair[]
  analogy: string
  exam: TextPair
  pitfall: [cause: string, guide: string, example: string]
  questions: Question[]
  figure?: [id: string, caption: string]
}
export type VolumeLessons = Record<number, Lesson[]>

export function addVolumeLessons(chapters: Chapter[], lessons: VolumeLessons) {
  for (const chapter of chapters) {
    const entries = lessons[chapter.number]
    if (!entries || entries.length !== chapter.sections.length) {
      throw new Error(chapter.title + '的课时内容与目录不匹配')
    }
    chapter.sections.forEach((section, index) => {
      const { knowledge, analogy, exam, pitfall, questions, figure } = entries[index]
      const points: KnowledgePoint[] = knowledge.map(([title, explanation]) => ({ title, explanation }))
      points[0].tip = analogy
      // Preserve existing material and exercise IDs used by saved learning records.
      section.knowledge.push(...points)
      section.examPoints.push({ title: exam[0], method: exam[1], frequency: 4 })
      section.pitfalls.push({ cause: pitfall[0], guide: pitfall[1], example: pitfall[2] })
      section.exercises.push(...questions.map(([difficulty, prompt, answer, ...steps], questionIndex) => ({
        id: 'math-ch-' + chapter.number + '-' + section.id + '-' + (questionIndex + 1),
        type: difficulty === 'easy' ? 'fill' as const : 'solution' as const,
        difficulty, prompt, answer, steps, featured: questionIndex === questions.length - 1,
        tags: [section.title],
      })))
      if (figure) section.figure = { id: figure[0], caption: figure[1] }
    })
  }
}
