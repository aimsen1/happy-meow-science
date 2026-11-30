import type { Chapter } from '../../types/curriculum'

type Example = [prompt: string, strategy: string, answer: string, ...steps: string[]]
type Question = [prompt: string, answer: string, firstStep: string, secondStep: string, ...steps: string[]]
export type VolumeExtensions = Record<number, [example: Example, transfer: Question, challenge: Question][]>

export function addVolumeExtensions(chapters: Chapter[], extensions: VolumeExtensions) {
  for (const chapter of chapters) {
    const entries = extensions[chapter.number]
    if (!entries || entries.length !== chapter.sections.length) {
      throw new Error(chapter.title + '的拓展内容与目录不匹配')
    }
    chapter.sections.forEach((section,index) => {
      const [[prompt,strategy,answer,...steps], transfer,challenge] = entries[index]
      section.workedExample = { prompt,strategy,answer,steps }
      for (const [level,[prompt,answer,...steps]] of [['medium',transfer],['hard',challenge]] as const) {
        section.exercises.push({
          id: 'math-extension-' + chapter.number + '-' + section.id + '-' + level,
          type:'solution', difficulty:level, featured:level==='hard',
          prompt, answer, steps, tags:[section.title, level==='hard'?'综合推理':'方法迁移'],
        })
      }
    })
  }
}
