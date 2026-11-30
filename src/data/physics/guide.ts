import type { Chapter, Section } from '../../types/curriculum'
import { lifePhysics } from './life'

type Point = [title: string, definition: string, analysis: string, example: string, picture?: [id: string, caption: string]]
interface SectionGuide {
  check: [question: string, answer: string]
  points: Point[]
}
export type PhysicsGuide = Record<number, Record<number, SectionGuide>>

export function applyPhysicsGuide(chapters: Chapter[], content: PhysicsGuide) {
  for (const chapter of chapters) {
    chapter.sections.forEach((section,index)=>{
      const entry=content[chapter.number]?.[index+1]
      if(!entry) throw new Error('缺少物理精讲：'+chapter.title+' / '+section.title)
      if(section.figure && section.knowledge[0]) section.knowledge[0].figure=section.figure
      for(const [title,explanation,analysis,example,picture] of entry.points) {
        const id=picture && 'physics-'+picture[0]
        section.knowledge.push({title,explanation,details:[analysis,example],
          figure:picture && id && !section.knowledge.some(point=>point.figure?.id===id) ? {id,caption:picture[1]} : undefined})
      }
      const [question,answer] = entry.check
      section.knowledgeCheck={question,answer}
      const scenario=lifePhysics.find(c=>c.chapter===chapter.number&&c.section===index+1)
      if(scenario) section.photo=scenario.photo
      section.reference=referencePath(chapter.number)
    })
  }
}

function referencePath(chapter: number): NonNullable<Section['reference']> {
  const group = chapter<=2 || chapter===21 ? 'motion' : chapter<=3 || chapter===13 || chapter===14 || chapter===22 ? 'thermal'
    : chapter<=5 ? 'optics' : chapter<=12 ? 'mechanics' : 'electric'
  return '/subject/physics/reference?group='+group+'&chapter='+chapter
}
