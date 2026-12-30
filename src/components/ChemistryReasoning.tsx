import { useId, useState } from 'react'
import { Link } from 'react-router-dom'
import { updateStudy } from '../lib/study'
import { useStudy } from '../hooks/useStudy'
import { Check, Search, RotateCcw, Maximize2 } from 'lucide-react'
import type { ChemistryCase } from '../data/chemistry/reasoning'
import { ChemistryScene } from './chemistryFigures/Investigation'
import { Dialog } from './Dialog'
import { FormulaText } from './FormulaText'
import './chemistryReasoning.css'

function Observation({ diagram, title }: { diagram: NonNullable<ChemistryCase['diagram']>; title: string }) {
  const [scene, first, second] = diagram
  const [after, setAfter] = useState(false)
  const [zoom, setZoom] = useState(false)
  const view = (large: boolean) => <>
    <div role="group" aria-label="切换观察条件" className="chem-views">
      {[first, second].map((name, i) => <button type="button" key={name}
        aria-pressed={after === Boolean(i)} onClick={() => setAfter(Boolean(i))}>{name}</button>)}
    </div>
    <div className={large ? 'chem-scene large' : 'chem-scene'} tabIndex={large ? 0 : undefined}>
      <ChemistryScene scene={scene} after={after}/>
    </div>
  </>
  return <figure className="chem-observe">
    {view(false)}
    <figcaption>教学示意图
      <button type="button" className="text-link" onClick={() => setZoom(true)}>
        <Maximize2 size={15} aria-hidden="true"/>放大观察</button>
    </figcaption>
    {zoom && <Dialog title={title} close={() => setZoom(false)}>
      {view(true)}<p>小屏可横向滑动查看细节。</p>
    </Dialog>}
  </figure>
}

export function ChemistryReasoning({ activity,number,review=false }: { activity: ChemistryCase;number:string;review?:boolean }) {
  const saved=useStudy().chemReview?.includes(number)
  function save(keep:boolean){
    updateStudy(s=>({chemReview:keep?[...new Set([...(s.chemReview??[]),number])]:(s.chemReview??[]).filter(id=>id!==number)}))
  }
  const [choice, setChoice] = useState<number>()
  const id = useId()
  const correct = choice === activity.answer
  return <section tabIndex={-1} className="chem-reasoning" aria-labelledby={id}>
    <div className="chem-reasoning-heading"><Search size={18} aria-hidden="true"/>想一想，再验证</div>
    <h3 id={id}>{activity.title}</h3>
    <p><FormulaText>{activity.prompt}</FormulaText></p>
    {activity.diagram && <Observation diagram={activity.diagram} title={activity.title}/>}
    <div className="chem-predict" role="group" aria-label="选择你的判断">
      {activity.choices.map((option, i) => <button type="button" key={option} aria-pressed={choice === i}
        onClick={() => {setChoice(i);if(i!==activity.answer&&!saved)save(true)}}><span>{i ? 'B' : 'A'}</span><FormulaText>{option}</FormulaText></button>)}
    </div>
    <div role="status" aria-live="polite">
      {choice !== undefined && <div className="chem-reason" data-correct={correct}>
        <strong>{correct ? <><Check size={17} aria-hidden="true"/>判断正确</> : '再看一条线索'}</strong>
        <p><FormulaText>{correct ? activity.reasoning : activity.misconception}</FormulaText></p>
      </div>}
    </div>
    {choice !== undefined && <>
      <div className="chem-retry-links">
        {saved&&<small>已收进化学回练</small>}
        {correct&&<button className="btn-outline" onClick={()=>save(!saved)}>{saved?'已弄懂，移出回练':'加入化学回练'}</button>}
        {saved&&!review&&<Link to="/chem-review" className="text-link">去错题本回练</Link>}
      </div>
      {!correct && <details><summary>查看完整推理</summary><FormulaText>{activity.reasoning}</FormulaText></details>}
      <details><summary>换个条件再想想</summary><FormulaText>{activity.transfer}</FormulaText></details>
      <button type="button" className="text-link" onClick={event => {
        event.currentTarget.closest('section')?.querySelector<HTMLButtonElement>('.chem-predict button')?.focus()
        setChoice(undefined)
      }}><RotateCcw size={15} aria-hidden="true"/>重新判断</button>
    </>}
  </section>
}
