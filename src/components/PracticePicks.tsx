import { LineChart, Triangle, Lightbulb, ArrowRight, FlaskConical } from 'lucide-react'
import { Link } from 'react-router-dom'
import { graphPath,graphs } from '../data/graphs'
import { reasoning,reasoningKey,reasoningPath } from '../data/reasoning'
import type { Study } from '../lib/study'
import './practicePicks.css'

export function practicePicks(study:Study){
  const steps=study.graphSteps??[],solved=study.reasoned??[]
  const left=graphs.map(g=>({
    g,missing:['predict','measure','transfer'].filter(step=>!steps.includes(g.id+'/'+step))
  })).filter(row=>row.missing.length).sort((a,b)=>a.missing.length-b.missing.length)[0]
  const graph={
    Icon:LineChart,
    description:left?({predict:'先做预测',measure:'动手找点',transfer:'换个条件再算'}[left.missing[0]]):'全组已通过',
    title:'数理读图探究',count:steps.length,total:graphs.length*3,path:'/graphs',
    href:left?graphPath(left.g.id)+'?step='+left.missing[0]:'/graphs',
    task:left?left.g.title:'已完成，回看全部',
  }
  const cards=['math','physics','chemistry'].map(subject=>{
    const items=reasoning.filter(r=>r.subject===subject)
    const remaining=items.filter(item=>!solved.includes(reasoningKey(item)))
    const path='/reasoning/'+subject
    return {
      Icon:subject==='math'?Triangle:subject==='chemistry'?FlaskConical:Lightbulb,
      description:remaining.length?'选出三步依据':'全组已通过',
      title:subject==='math'?'数学推理':subject==='chemistry'?'化学推理':'物理推理',count:items.length-remaining.length,total:items.length,path,
      href:remaining.length?reasoningPath(remaining[0]):path,
      task:remaining[0]?.title??'已完成，回看全部',
    }
  })
  return [graph,...cards]
}

export function PracticePicks({study}:{study:Study}){
  return <section className="practice-picks" aria-label="读图与推理">
    <h2>读图与推理</h2>
    <div className="pick-list">
      {practicePicks(study).map(card=><article key={card.path}>
        <div><h3><card.Icon size={20} aria-hidden="true"/>{card.title}</h3><span>{card.count} / {card.total}</span></div>
        <progress value={card.count} max={card.total} aria-label={card.title+'进度'}/>
        <Link to={card.href} className="text-link">{card.task}<ArrowRight size={17} aria-hidden="true"/></Link>
        <div className="pick-foot"><span>{card.description}</span>
          {card.count<card.total&&<Link to={card.path} aria-label={card.title+'选其他题'} className="pick-all">选其他题</Link>}
        </div>
      </article>)}
    </div>
  </section>
}
