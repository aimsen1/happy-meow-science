import type { Chapter, Section } from '../types/curriculum'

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
