import { diagnosis } from '../data/diagnosis'
import { catalog } from './catalog'

export const diagnosisLessons = catalog.flatMap(({book,chapter,section,path})=>{
  const task = diagnosis[book.subject][chapter.number]
  if (!task || chapter.sections[task.section-1]!==section) return []
  return [{book,chapter,section,task,path:path+'&tab=pitfalls'}]
})
