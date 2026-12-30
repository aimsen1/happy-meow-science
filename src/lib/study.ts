import { reasoning, reasoningKey } from '../data/reasoning'
import { graphs } from '../data/graphs'
import { catalog } from './catalog'
import { emptyHistoryProgress, mergeHistoryProgress, readHistoryProgress, type HistoryProgress } from './historyProgress'

export interface Study {
  recent: string
  completed: string[]
  mistakeIds: string[]
  favoriteIds: string[]
  masteredIds: string[]
  chemReview?: string[]
  reasoned?: string[]
  graphSteps?: string[]
  history?: HistoryProgress
}
export type ExerciseList = 'mistakeIds' | 'favoriteIds' | 'masteredIds'
export const studyChanged = 'happy-meow:study-changed'
const key = 'happy-meow.study.v1'
const chemKeys=new Set(catalog.filter(row=>row.section.chemistryCase).map(row=>row.number))
const reasoningKeys = new Set(reasoning.map(reasoningKey))
const graphKeys = new Set(graphs.flatMap(g=>[g.id+'/predict',g.id+'/transfer',g.id+'/measure']))
const validPaths = new Set(catalog.map(row => row.path))
const exerciseIds = new Set(catalog.flatMap(row => row.section.exercises.map(q => q.id)))
const empty: Study = { recent: '', completed: [], mistakeIds: [], favoriteIds: [], masteredIds: [] }
let transient: Study = empty
let memoryOnly = false

function knownIds(value: unknown, known: Set<string>): string[] {
  if (!Array.isArray(value)) return []
  return [...new Set<string>(value.filter(id => typeof id === 'string' && known.has(id)))]
}

export function readStudy(): Study {
  if (memoryOnly) return transient
  try {
    const data = JSON.parse(localStorage.getItem(key) || '{}')
    const history = readHistoryProgress(data?.history)
    return {
      recent: validPaths.has(data?.recent) ? data.recent : '',
      completed: knownIds(data?.completed, validPaths),
      mistakeIds: knownIds(data?.mistakeIds, exerciseIds),
      favoriteIds: knownIds(data?.favoriteIds, exerciseIds),
      masteredIds: knownIds(data?.masteredIds, exerciseIds),
      ...(data?.chemReview ? {chemReview:knownIds(data.chemReview,chemKeys)} : {}),
      ...(data?.reasoned ? {reasoned:knownIds(data.reasoned,reasoningKeys)} : {}),
      ...(data?.graphSteps ? {graphSteps:knownIds(data.graphSteps,graphKeys)} : {}),
      ...(history ? { history } : {}),
    }
  } catch { return empty }
}

export function updateStudy(change: Partial<Study> | ((current: Study) => Partial<Study>)) {
  const current = readStudy()
  const next = { ...current, ...(typeof change === 'function' ? change(current) : change) }
  transient = next
  try { localStorage.setItem(key, JSON.stringify(next)) } catch { memoryOnly = true }
  window.dispatchEvent(new Event(studyChanged))
  return next
}

export function updateHistoryProgress(change: (previous: HistoryProgress) => HistoryProgress) {
  const current = readStudy().history ?? emptyHistoryProgress
  const next = change(current)
  if (next !== current) updateStudy({ history: next })
}

export function toggleExercise(list: ExerciseList, id: string) {
  updateStudy(current => {
    const adding = !current[list].includes(id)
    const change: Partial<Study> = { [list]: adding ? [...current[list], id] : current[list].filter(item => item !== id) }
    if (list === 'mistakeIds' && adding) change.masteredIds = current.masteredIds.filter(item => item !== id)
    return change
  })
}

export function subscribeStudy(refresh: () => void) {
  function storage(event: StorageEvent) {
    if (event.key === key || event.key === null) refresh()
  }
  window.addEventListener(studyChanged, refresh)
  window.addEventListener('storage', storage)
  return () => {
    window.removeEventListener(studyChanged, refresh)
    window.removeEventListener('storage', storage)
  }
}

export function exportStudy() {
  return JSON.stringify({ format: 'happy-meow-study', version: 1, study: readStudy() }, null, 2)
}

export function importStudy(text: string) {
  const file = JSON.parse(text)
  if (file?.format !== 'happy-meow-study' || file.version !== 1 || !file.study) throw new Error('请选择快乐喵导出的第 1 版学习记录。')
  const incoming = file.study
  if (Object.hasOwn(incoming,'chemReview') && (!Array.isArray(incoming.chemReview) ||
      !incoming.chemReview.every((id:unknown)=>typeof id==='string'&&chemKeys.has(id)))) {
    throw new Error('化学回练记录格式无效。')
  }
  if (Object.hasOwn(incoming,'reasoned') && (!Array.isArray(incoming.reasoned) ||
      !incoming.reasoned.every((id:unknown)=>typeof id==='string'&&reasoningKeys.has(id)))) {
    throw new Error('推理进度格式无效。')
  }
  if (Object.hasOwn(incoming,'graphSteps') && (!Array.isArray(incoming.graphSteps) ||
      !incoming.graphSteps.every((id:unknown)=>typeof id==='string'&&graphKeys.has(id)))) {
    throw new Error('读图探究进度格式无效。')
  }
  const history = readHistoryProgress(incoming.history)
  if (Object.hasOwn(incoming, 'history') && !history) throw new Error('备份中的科学史进度格式无效。')
  if (incoming.recent !== '' && !validPaths.has(incoming.recent)) throw new Error('最近学习的小节无效。')
  const lists = ['completed', 'mistakeIds', 'favoriteIds', 'masteredIds'] as const
  for (const list of lists) {
    const valid = list === 'completed' ? validPaths : exerciseIds
    if (!Array.isArray(incoming[list]) || !incoming[list].every((id: unknown) => typeof id === 'string' && valid.has(id))) {
      throw new Error('备份中有缺失字段或本题库无法识别的记录。')
    }
  }
  return updateStudy(current => {
    const merged = { ...current, recent: current.recent || incoming.recent }
    for (const list of lists) merged[list] = [...new Set<string>([...current[list], ...incoming[list]])]
    if (incoming.chemReview) merged.chemReview = [...new Set<string>([...(current.chemReview??[]),...incoming.chemReview])]
    if (incoming.reasoned) merged.reasoned = [...new Set<string>([...(current.reasoned??[]),...incoming.reasoned])]
    if (incoming.graphSteps) merged.graphSteps = [...new Set<string>([...(current.graphSteps??[]),...incoming.graphSteps])]
    if (history) merged.history = mergeHistoryProgress(current.history ?? emptyHistoryProgress, history)
    return merged
  })
}
