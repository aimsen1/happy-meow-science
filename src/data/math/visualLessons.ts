import { addLessonMaps } from '../lessonMaps'
import type { Chapter, DiagramMark, Exercise, ExerciseEvidence, LessonMap } from '../../types/curriculum'
import type { LessonMapEntries } from '../lessonMaps'

type Guide = [
  kind: LessonMap['kind'], keyIdea: string, nodes: LessonMap['nodes'],
  depth: [title: string, definition: string, reasoning: string, example: string],
  figure?: [id: string, caption: string],
]
type Steps = [string, string, ...string[]]
type Question =
  | [Exercise['difficulty'], 'choice', ExerciseEvidence, string, {options: string[]; correct: number}, Steps]
  | [Exercise['difficulty'], 'fill' | 'solution', ExerciseEvidence, string, string, Steps]
type Lessons<T> = Record<number, Record<string, T>>
export type MathGuides = Lessons<Guide>
export type MathVisualQuestions = Lessons<Question>

export function addMathVisualLessons(chapters: Chapter[], guides: MathGuides, questions: MathVisualQuestions) {
  const maps: LessonMapEntries = {}
  for (const chapter of chapters) {
    maps[chapter.number] = {}
    for (const section of chapter.sections) {
      const guide = guides[chapter.number]?.[section.id]
      const question = questions[chapter.number]?.[section.id]
      if (!guide || !question) throw new Error('缺少数学精讲或读图题：'+chapter.title+' / '+section.title)
      const [kind,keyIdea,nodes,[title,explanation,reasoning,example],figure] = guide
      maps[chapter.number][section.id] = [kind,keyIdea,nodes,figure]
      section.knowledge.unshift({title,explanation,details:[reasoning,example]})
      const [difficulty,type,source,prompt,answer,steps] = question
      const selection = typeof answer==='string' ? undefined : answer
      section.exercises.push({
        id:'math-ch-'+chapter.number+'-'+section.id+'-visual-1', difficulty,type,prompt,
        answer:typeof answer==='string' ? answer : answer.options[answer.correct],
        options:selection?.options, correctOption:selection?.correct, steps, featured:difficulty==='hard',
        tags:[section.title,source.kind==='table'||source.kind==='bars'?'数据分析':'读图推理'],
        evidence:source,
      })
    }
  }
  addLessonMaps('math',chapters,maps)
}

type PathTone = NonNullable<Extract<DiagramMark,{type:'path'}>['tone']>
type CircleTone = NonNullable<Extract<DiagramMark,{type:'circle'}>['tone']>
export const stroke = (d: string, tone?: PathTone): DiagramMark => ({type:'path',d,tone})
export const circle = (x: number, y: number, r: number, tone?: CircleTone): DiagramMark => ({type:'circle',x,y,r,tone})
export const label = (x: number, y: number, content: string): DiagramMark => ({type:'text',x,y,label:content})
export const diagram = (caption: string, ...marks: DiagramMark[]): ExerciseEvidence => ({kind:'diagram',caption,marks})
export const table = (caption: string, headers: string[], rows: string[][]): ExerciseEvidence => ({kind:'table',caption,headers,rows})
export const bars = (caption: string, unit: string, ticks: number[], data: [string,number][], touching = false): ExerciseEvidence =>
  ({kind:'bars',caption,unit,ticks,bars:data,touching})
export const plot = (
  caption: string,x: string,y: string,xTicks: number[],yTicks: number[],
  series: Extract<ExerciseEvidence,{kind:'plot'}>['series'], cartesian = false,
): ExerciseEvidence => ({kind:'plot',caption,x,y,xTicks,yTicks,series,axes:cartesian?'cartesian':undefined})
