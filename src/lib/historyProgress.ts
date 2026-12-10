import { scienceHistories } from '../data/history'
import { historyInquiries } from '../data/history/inquiries'
import { historySubjects, type HistorySubject } from '../data/history/types'

export interface HistoryProgress {
  recentBySubject: Partial<Record<HistorySubject, string>>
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
    const story = scienceHistories[subject].events.find(event => event.id === recentBySubject[subject])
    if (story) recent[subject] = story.id
  }
  return {
    recentBySubject: recent,
    readStories: [...new Set(readStories.filter(id => stories.has(id)))],
    passedTasks: [...new Set(passedTasks.filter(id => tasks.has(id)))],
  }
}

export function mergeHistoryProgress(current: HistoryProgress, incoming: HistoryProgress): HistoryProgress {
  return {
    recentBySubject: { ...incoming.recentBySubject, ...current.recentBySubject },
    readStories: [...new Set([...current.readStories, ...incoming.readStories])],
    passedTasks: [...new Set([...current.passedTasks, ...incoming.passedTasks])],
  }
}
