import { lazy, Suspense, useState } from 'react'
import { FormulaText } from './FormulaText'
import { workshops, type Workshop as Model } from '../data/workshops'
import './workshop.css'

const WorkshopFigure = lazy(()=>import('./WorkshopFigure'))
const format = (n:number) => Number(n.toFixed(2)).toString()

export function Workshop({ story }: { story:string }) {
  const [started,start] = useState(false)
  const task = workshops[story]
  if (!task) return null
  return <details className="workshop" key={story} onToggle={e=>{if(e.currentTarget.open) start(true)}}>
    <summary><span>动手拓展</span>{task.title}</summary>
    {started && <Bench story={story} task={task}/>}
  </details>
}

function Bench({ task,story }: { task:Model;story:string }) {
  const [min,max,start] = task.range
  const [x,setX] = useState(start)
  const [log,record] = useState<number[]>([])
  const [answer,choose] = useState<number>()
  const values = task.model(x)
  const scale = Array.from({length:max-min+1},(_,i)=>task.model(i+min)).flat()
  const low = Math.min(0,...scale)
  const high = Math.max(...scale)
  const position = (n:number) => (n-low)*100/(high-low)+'%'
  const row = (n:number) => task.model(n).map(v=>format(v)).join(' / ')
  return <div className="bench">
    <p className="bench-note">现代教学模型 · 数值为题设，读数最多保留两位小数</p>
    <p><FormulaText>{task.setup}</FormulaText></p>
    <strong>试一试　{task.goal}</strong>
    <label>{task.variable} <b>{x}</b>
      <input type="range" aria-label={task.variable} min={min} max={max} value={x} onChange={e=>setX(Number(e.target.value))}/>
    </label>
    <Suspense fallback={<p>加载探究图…</p>}><WorkshopFigure story={story} x={x}/></Suspense>
    <div className="bench-bars">{values.map((value,i)=><div key={i}>
      <div>{task.outputs[i]} <b>{format(value)} {task.unit}</b></div>
      <div className="bench-track" aria-hidden="true">
        <i style={{left:position(Math.min(0,value)),width:Math.abs(value)*100/(high-low)+'%'}}/>
        <span style={{left:position(0)}}/>
      </div>
    </div>)}</div>
    <div className="bench-tools">
      <button className="btn-outline" disabled={log.includes(x)} onClick={()=>record([x,...log].slice(0,4))}>{log.includes(x)?'这组已记录':'记录这组'}</button>
      <button className="text-link" onClick={()=>{setX(start);record([]);choose(undefined)}}>重置探究</button>
    </div>
    {log.length>0 && <table><caption>最近 4 组{task.unit && '（结果单位为'+task.unit+'）'}</caption>
      <thead><tr>{[task.variable,...task.outputs].map(title=><th key={title} scope="col">{title}</th>)}</tr></thead>
      <tbody>{log.map(n=><tr key={n}><th scope="row">{n}</th>{task.model(n).map((v,i)=><td key={i}>{format(v)}</td>)}</tr>)}</tbody>
    </table>}
    <div role="status">{task.meets(x)?'达到目标！':'继续比较两栏读数。'} 当前为 {row(x)}</div>
    <details><summary>给我一点提示</summary><p><FormulaText>{task.hint}</FormulaText></p></details>
    <details><summary>看推理和适用条件</summary><p><FormulaText>{task.reasoning}</FormulaText></p></details>
    <fieldset><legend>换个条件　{task.transfer}</legend>
      {task.choices.map((text,i)=><button key={text} aria-pressed={answer===i} onClick={()=>choose(i)}>{text}</button>)}
    </fieldset>
    {answer!==undefined && <p role="status"><b>{answer===task.correct?'答对了。':'再想一想。'}</b><FormulaText>{task.feedback[answer]}</FormulaText></p>}
  </div>
}
