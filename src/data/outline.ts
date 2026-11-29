import type { Chapter, Section } from '../types/curriculum'

export type ChapterLessons = Record<string, Pick<Section, 'knowledge' | 'examPoints' | 'pitfalls' | 'exercises'>>

export function addLessons(chapter: Chapter, lessons: ChapterLessons) {
  for (const [id, lesson] of Object.entries(lessons)) {
    const section = chapter.sections.find(s => s.id === id)
    if (!section) throw new Error(chapter.title + '：找不到小节 ' + id)
    section.knowledge.push(...lesson.knowledge)
    section.examPoints.push(...lesson.examPoints)
    section.pitfalls.push(...lesson.pitfalls)
    section.exercises.push(...lesson.exercises)
  }
}

// Numbers are the printed chapter and section numbers for this edition.
export function chapter(number: number, title: string, titles: string[]): Chapter {
  return { id: 'ch-' + number, number, title, sections: titles.map((title, index) => ({
    id: 's-' + (index + 1), title, knowledge: [], examPoints: [], pitfalls: [], exercises: [], animationIds: [],
  })) }
}

export function sectionContent(section: Section, title: string, explanation: string, cause: string, guide: string, example: string) {
  section.knowledge.push({ title, explanation })
  section.pitfalls.push({ cause, guide, example })
}
