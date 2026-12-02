import { ArrowRight, GitCompareArrows, Lightbulb, Workflow } from 'lucide-react'
import type { KnowledgePoint, LessonMap as LessonMapData } from '../types/curriculum'
import { FormulaText } from './FormulaText'
import { MathFigure } from './MathFigure'
import './lessonMap.css'

const kinds = {
  compare: { name:'对照理解', Icon:GitCompareArrows },
  process: { name:'按步骤看', Icon:ArrowRight },
  model: { name:'看清关系', Icon:Workflow },
}

export function LessonMap({ map, onPractice }: { map: LessonMapData; onPractice?: () => void }) {
  const { name,Icon } = kinds[map.kind]
  return <section className="lesson-map" aria-labelledby="lesson-map-heading">
    <h3 id="lesson-map-heading"><Lightbulb aria-hidden="true" size={19}/>本节重点</h3>
    <p className="lesson-map-takeaway"><FormulaText>{map.takeaway}</FormulaText></p>
    {map.figure&&<MathFigure figure={map.figure} zoomTitle="本节重点"/>}
    <div className="lesson-map-kind"><Icon aria-hidden="true" size={15}/>{name}</div>
    <ol className={'lesson-map-nodes lesson-map-'+map.kind}>
      {map.nodes.map(([label,explanation],index)=><li key={label}>
        <strong><FormulaText>{label}</FormulaText></strong>
        <p><FormulaText>{explanation}</FormulaText></p>
        {map.kind==='process'&&index<map.nodes.length-1&&<ArrowRight className="lesson-map-arrow" aria-hidden="true" size={15}/>}
      </li>)}
    </ol>
    {onPractice&&<button className="btn-outline lesson-map-practice" onClick={onPractice}>做本节图表题 <ArrowRight size={15} aria-hidden="true"/></button>}
  </section>
}

export function ConceptDetails({ details, expanded }: { details: NonNullable<KnowledgePoint['details']>; expanded?: boolean }) {
  const [reason,example,...more] = details
  return <details className="concept-more" open={expanded}>
    <summary>看解释与例子</summary>
    <dl>
      <dt>怎么理解</dt><dd><FormulaText>{reason}</FormulaText></dd>
      {example&&<><dt>举个例子</dt><dd><FormulaText>{example}</FormulaText></dd></>}
      {more.map(detail=><dd key={detail}><FormulaText>{detail}</FormulaText></dd>)}
    </dl>
  </details>
}
