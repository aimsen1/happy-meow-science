import type { Chapter, Difficulty, Exercise, ExerciseEvidence, SectionFigure } from '../../types/curriculum'

export interface VisualPractice {
  section: number
  difficulty: Difficulty
  evidence?: ExerciseEvidence
  figure?: SectionFigure
  prompt: string
  answer: string
  steps: string[]
}
export type VisualPracticeBook = Record<number, VisualPractice[]>

export function addVisualPractice(chapters: Chapter[], options: VisualPracticeBook) {
  for (const chapter of chapters) {
    const entries=options[chapter.number]
    if(!entries) throw new Error('缺少物理读图习题：'+chapter.title)
    const countBySection = new Map<number,number>()
    for(const {section,...question} of entries) {
      const lesson=chapter.sections[section-1]
      if(!lesson) throw new Error('图表题关联不存在的课时：'+chapter.title+' '+section)
      const count=(countBySection.get(section)??0)+1
      countBySection.set(section,count)
      const exercise: Exercise = {
        ...question, id:'physics-ch-'+chapter.number+'-'+lesson.id+'-visual-'+count,
        type:'solution', featured:question.difficulty!=='easy',
        tags:[lesson.title,question.evidence?.kind==='table'?'实验数据分析':'读图与建模'],
      }
      lesson.exercises.push(exercise)
    }
  }
}
