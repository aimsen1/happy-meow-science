import { catalog } from './catalog'

interface Study { recent: string; completed: string[]; mistakeIds: string[] }
const key = 'happy-meow.study.v1'
const validPaths = new Set(catalog.map(row => row.path))
const exerciseIds = new Set(catalog.flatMap(row => row.section.exercises.map(q => q.id)))
const empty: Study = { recent: '', completed: [], mistakeIds: [] }
let transient: Study = empty
let memoryOnly = false

export function readStudy(): Study {
  if (memoryOnly) return transient
  try {
    const data = JSON.parse(localStorage.getItem(key) || '{}')
    return {
      recent: validPaths.has(data?.recent) ? data.recent : '',
      completed: Array.isArray(data?.completed) ? [...new Set<string>(data.completed.filter((p: unknown) => typeof p === 'string' && validPaths.has(p)))] : [],
      mistakeIds: Array.isArray(data?.mistakeIds) ? [...new Set<string>(data.mistakeIds.filter((id: unknown) => typeof id === 'string' && exerciseIds.has(id)))] : [],
    }
  } catch { return empty }
}

export function updateStudy(change: Partial<Study>) {
  const next = { ...readStudy(), ...change }
  transient = next
  try { localStorage.setItem(key, JSON.stringify(next)) } catch { memoryOnly = true }
  return next
}
