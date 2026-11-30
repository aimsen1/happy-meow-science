import type { Chapter, Difficulty, Exercise, SubjectId } from '../types/curriculum'

type Question = [prompt: string, answer: string, firstStep: string, secondStep: string, ...steps: string[]]
interface Lesson {
  knowledge: [title: string, explanation: string][]
  analogy: string
  figure: [id: string, caption: string]
  exam: [title: string, method: string]
  pitfall: [claim: string, correction: string, example: string]
  example: [prompt: string, strategy: string, answer: string, firstStep: string, secondStep: string, ...steps: string[]]
  practice: [basic: Question, transfer: Question, challenge: Question]
}
export type VolumeLessons = Record<number, Lesson[]>

export function addVolumeLessons(subject: SubjectId, chapters: Chapter[], volume: VolumeLessons) {
  for (const chapter of chapters) {
    const lessons=volume[chapter.number]
    if (!lessons || lessons.length!==chapter.sections.length) {
      throw new Error(chapter.title+'的课时内容与目录不匹配')
    }
    chapter.sections.forEach((section,index)=>{
      const { knowledge, analogy, figure, exam, pitfall, example, practice }=lessons[index]
      section.knowledge.push(...knowledge.map(([title,explanation],i)=>({title,explanation,tip:i===0?analogy:undefined})))
      section.figure={id:subject+'-'+figure[0],caption:figure[1]}
      section.examPoints.push({title:exam[0],method:exam[1],frequency:4})
      const [claim,correction,counterexample]=pitfall
      section.pitfalls.push({cause:claim,guide:correction,example:counterexample})
      const [prompt,strategy,answer,...steps]=example
      section.workedExample={prompt,strategy,answer,steps}
      const levels: Difficulty[]=['easy','medium','hard']
      const id=subject+'-ch-'+chapter.number+'-'+section.id
      const questions: Exercise[]=practice.map(([prompt,answer,...steps],i)=>({
        id:id+'-'+levels[i], type:i===0?'fill':'solution', difficulty:levels[i],
        featured:i===2, prompt,answer,steps,tags:[section.title],
      }))
      questions.push({
        id:id+'-reason',type:'solution',difficulty:'medium',featured:false,
        prompt:'判断这个说法并给出理由：“'+claim+'”',
        answer:'说法不成立。'+correction,steps:[correction,counterexample],
        tags:[section.title,'易错辨析'],
      })
      section.exercises.push(...questions)
    })
  }
}
