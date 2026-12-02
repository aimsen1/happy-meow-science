import type { Chapter, LessonMap, SubjectId } from '../types/curriculum'

export type LessonMapEntries = Record<number, Record<string, [
  kind: LessonMap['kind'],
  takeaway: string,
  nodes: LessonMap['nodes'],
  figure?: [id: string, caption: string],
]>>

export function addLessonMaps(subject: SubjectId, chapters: Chapter[], entries: LessonMapEntries) {
  for (const chapter of chapters) for (const section of chapter.sections) {
    const entry = entries[chapter.number]?.[section.id]
    if (!entry) throw new Error('缺少课时重点图解：'+chapter.title+' / '+section.title)
    const [kind,takeaway,nodes,figure] = entry
    const illustration = figure ? {id:subject+'-'+figure[0],caption:figure[1]}
      : section.knowledge.find(point=>point.figure)?.figure ?? section.figure
    section.lessonMap = {kind,takeaway,nodes,figure:illustration}
  }
}
