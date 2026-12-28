import { mathHistory } from './math'
import { chemistryHistory } from './chemistry'
import { physicsHistory } from './physics'
import { historyInquiries } from './inquiries'
import { historySubjects, type HistoryCollection, type HistorySubject } from './types'

export const scienceHistories: Record<HistorySubject, HistoryCollection> = {
  chemistry: chemistryHistory, physics: physicsHistory, math: mathHistory,
}

export const historyPath = (subject: HistorySubject) => subject === 'chemistry'
  ? '/subject/chemistry/explore/history'
  : '/subject/'+subject+'/history'

export function historyEventPath(subject: HistorySubject, storyId: string, trailId?: string) {
  const params = new URLSearchParams({ event: storyId })
  if (trailId) params.set('trail', trailId)
  return historyPath(subject) + '?' + params
}

export function historyInquiryPath(subject: HistorySubject, storyId: string) {
  return historyEventPath(subject, storyId) + '&view=evidence'
}

export function historyForLesson(bookId: string, chapterNumber: number, sectionNumber: number) {
  const subject = bookId.startsWith('chemistry-') ? 'chemistry' : bookId.startsWith('physics-') ? 'physics' : bookId.startsWith('math-') ? 'math' : undefined
  if (!subject) return []
  return scienceHistories[subject].events
    .filter(({ lesson: [book, chapter, section] }) => book === bookId && chapter === chapterNumber && section === sectionNumber)
    .map(({ id, title }) => ({ id, title, path: historyEventPath(subject, id) }))
}

export function historyForExperiment(animationId: string) {
  return historySubjects.flatMap(subject => scienceHistories[subject].events
    .filter(event => event.animation === animationId || event.extraLab?.[0] === animationId)
    .map(event => ({
      event,
      cue: event.extraLab?.[0] === animationId ? event.extraLab[1] : event.labCue,
      path: historyEventPath(subject, event.id),
      inquiryPath: historyInquiries[event.id] ? historyInquiryPath(subject, event.id) : undefined,
    })))
}
