import type { Chapter } from '../../types/curriculum'
import type { TextbookVolume } from './textbookLessonTypes'
import { textbook7a } from './textbook7a'
import { textbook7b } from './textbook7b'
import { textbook8a } from './textbook8a'
import { textbook8b } from './textbook8b'
import { textbook9a } from './textbook9a'
import { textbook9b } from './textbook9b'

const lessons: TextbookVolume = { ...textbook7a, ...textbook7b, ...textbook8a, ...textbook8b, ...textbook9a, ...textbook9b }

export function addTextbookLessons(chapters: Chapter[]) {
  for (const chapter of chapters) {
    const entries = lessons[chapter.number]
    if (!entries || Object.keys(entries).length !== chapter.sections.length) {
      throw new Error('数学教材精讲与目录不匹配：' + chapter.title)
    }
    for (const section of chapter.sections) {
      const entry = entries[section.id]
      if (!entry) throw new Error('缺少数学教材精讲：' + chapter.title + ' / ' + section.title)
      const { concepts, example: [prompt, strategy, answer, ...steps] } = entry
      section.knowledge.unshift(...concepts.map(([title, explanation]) => ({ title, explanation, core: true as const })))
      section.followUpExample = section.workedExample
      section.workedExample = { prompt, strategy, answer, steps }
    }
  }
}
