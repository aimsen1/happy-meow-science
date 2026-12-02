import type { Chapter, ConceptComparison } from '../../types/curriculum'
import { contrasts9a } from './contrast9a'
import { contrasts9b } from './contrast9b'

export type ChemistryComparisons = Record<number, Record<string, readonly ConceptComparison[]>>
const comparisons: ChemistryComparisons = { ...contrasts9a, ...contrasts9b }

export function addChemistryConceptComparisons(chapters: Chapter[]) {
  for (const chapter of chapters) {
    const entries = comparisons[chapter.number]
    if (!entries || Object.keys(entries).length !== chapter.sections.length) {
      throw new Error('化学易混概念与课程目录不匹配：' + chapter.title)
    }
    for (const section of chapter.sections) {
      const items = entries[section.id]
      if (!items?.length) throw new Error('缺少化学易混概念：' + chapter.title + ' / ' + section.title)
      section.conceptComparisons = items
    }
  }
}
