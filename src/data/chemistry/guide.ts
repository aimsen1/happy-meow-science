import type { Chapter, KnowledgePoint } from '../../types/curriculum'

type Concept = [title: string, definition: string, reasoning: string, example: string, picture?: [id: string, caption: string]]
interface LessonGuide {
  memory: string
  check: [question: string, answer: string]
  concepts: Concept[]
}
export type ChemistryGuides = Record<string, Record<string, LessonGuide>>

export function applyChemistryGuides(chapters: Chapter[], guides: ChemistryGuides) {
  for (const chapter of chapters) {
    for (const section of chapter.sections) {
      const guide = guides[chapter.id]?.[section.id]
      if (!guide) throw new Error('缺少化学精讲：' + chapter.title + ' / ' + section.title)
      section.knowledge = guide.concepts.map(([title, explanation, reasoning, example, picture], index): KnowledgePoint => ({
        title, explanation, details:[reasoning,example],
        figure:picture ? { id:'chemistry-'+picture[0], caption:picture[1] } : undefined,
        tip:index===0 ? guide.memory : undefined,
      }))
      const [question,answer] = guide.check
      section.knowledgeCheck = { question,answer }
    }
  }
}
