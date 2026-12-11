import { scienceHistories } from '../data/history'
import { historyInquiries } from '../data/history/inquiries'
import { historyTrails } from '../data/history/trails'
import { historySubjects, type HistorySubject } from '../data/history/types'

interface HistoryPosition {
  storyId: string
  trailId?: string
}

export interface HistoryProgress {
  recentBySubject: Partial<Record<HistorySubject, HistoryPosition>>
  readStories: string[]
  passedTasks: string[]
}

export const emptyHistoryProgress: HistoryProgress = { recentBySubject: {}, readStories: [], passedTasks: [] }

export const historyTaskKey = (storyId: string, taskId: string) => storyId + '/' + taskId
const stories = new Set(Object.values(scienceHistories).flatMap(collection => collection.events.map(event => event.id)))
const tasks = new Set(Object.entries(historyInquiries).flatMap(([id, inquiry]) =>
  inquiry?.tasks.map(task => historyTaskKey(id, task.id)) ?? []))

const isObject = (value: unknown): value is Record<string, unknown> =>
  value !== null && typeof value === 'object' && !Array.isArray(value)
const isStringList = (value: unknown): value is string[] =>
  Array.isArray(value) && value.every(entry => typeof entry === 'string')

export function readHistoryProgress(value: unknown): HistoryProgress | undefined {
  if (!isObject(value)) return undefined
  const { recentBySubject, readStories, passedTasks } = value
  if (!isObject(recentBySubject) || !isStringList(readStories) || !isStringList(passedTasks)) return undefined

  const recent: HistoryProgress['recentBySubject'] = {}
  for (const subject of historySubjects) {
    const value = recentBySubject[subject]
    const storyId = isObject(value) ? value.storyId : value
    const story = scienceHistories[subject].events.find(event => event.id === storyId)
    if (!story) continue
    const trail = isObject(value) ? historyTrails[subject].find(item => item.id === value.trailId
      && item.stops.some(([id]) => id === story.id)) : undefined
    recent[subject] = trail ? { storyId: story.id, trailId: trail.id } : { storyId: story.id }
  }
  return {
    recentBySubject: recent,
    readStories: [...new Set(readStories.filter(id => stories.has(id)))],
    passedTasks: [...new Set(passedTasks.filter(id => tasks.has(id)))],
  }
}

export function recordHistoryPosition(progress: HistoryProgress, subject: HistorySubject, storyId: string, trailId?: string): HistoryProgress {
  const current = progress.recentBySubject[subject]
  if (current?.storyId === storyId && current.trailId === trailId) return progress
  const position = trailId ? { storyId, trailId } : { storyId }
  return { ...progress, recentBySubject: { ...progress.recentBySubject, [subject]: position } }
}

export function mergeHistoryProgress(current: HistoryProgress, incoming: HistoryProgress): HistoryProgress {
  return {
    recentBySubject: { ...incoming.recentBySubject, ...current.recentBySubject },
    readStories: [...new Set([...current.readStories, ...incoming.readStories])],
    passedTasks: [...new Set([...current.passedTasks, ...incoming.passedTasks])],
  }
}
