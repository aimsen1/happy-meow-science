import { chemistryHistory } from './chemistry'
import { physicsHistory } from './physics'
import type { HistoryCollection, HistorySubject } from './types'

export const scienceHistories: Record<HistorySubject, HistoryCollection> = {
  chemistry: chemistryHistory, physics: physicsHistory,
}

export const historyPath = (subject: HistorySubject) => subject === 'chemistry'
  ? '/subject/chemistry/explore/history'
  : '/subject/physics/history'

export function historyForLesson(bookId: string, chapterNumber: number, sectionNumber: number) {
  const subject = bookId.startsWith('chemistry-') ? 'chemistry' : bookId.startsWith('physics-') ? 'physics' : undefined
  if (!subject) return []
  return scienceHistories[subject].events
    .filter(({ lesson: [book, chapter, section] }) => book === bookId && chapter === chapterNumber && section === sectionNumber)
    .map(({ id, title }) => ({ id, title, path: historyPath(subject) + '?event=' + id }))
}
