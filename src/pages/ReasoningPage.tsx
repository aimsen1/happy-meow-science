import { ReasonFigure } from '../components/ReasonFigure'
import { useRef, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { reasoning,reasoningKey,reasoningPath,type Reasoning } from '../data/reasoning'
import { catalog } from '../lib/catalog'
import { useStudy } from '../hooks/useStudy'
import { updateStudy } from '../lib/study'
import { NotFound } from './NotFound'
import './projects.css'
import './reasoning.css'

function shuffled(){
  const order=[0,1,2,3]
  for(let i=3;i>0;i--){
    const k=Math.floor(Math.random()*(i+1))
    const saved=order[k]
    order[k]=order[i]
    order[i]=saved
  }
  return order
}
function Exercise({item,next}:{item:Reasoning;next:Reasoning}){
  const heading=useRef<HTMLHeadingElement>(null)
  const [order,mix]=useState(shuffled)
  const [count,setCount]=useState(0)
  const [wrong,setWrong]=useState<number>()
  const [hint,show]=useState(false)
  const lesson=catalog.find(row=>row.book.subject===item.subject&&row.number===item.number)!
  const lines=[...item.steps,item.distractor]
  const completed=count===3
  const key=reasoningKey(item)
  const passed=useStudy().reasoned?.includes(key)
  function pick(i:number){
    if(i!==count){setWrong(i);show(false);return}
    setWrong(undefined)
    show(false)
    setCount(count+1)
    heading.current?.focus()
    if(count===2&&!passed)updateStudy(s=>({reasoned:[...new Set([...(s.reasoned??[]),key])]}))
  }
  function restart(){
    setCount(0)
    setWrong(undefined)
    show(false)
    mix(shuffled())
    heading.current?.focus()
  }
  return <article className="projects reasoning">
    <Link className="text-link" to={'/reasoning/'+item.subject}>← 返回推理练习</Link>
    <small>{lesson.book.title} · {item.number} {lesson.section.title}{passed?' · 已通过':''}</small>
    <h1>{item.title}</h1>
    <p>{item.question}</p>
    <ReasonFigure item={item}/>
    <div className="reason-box">
      <h2 ref={heading} tabIndex={-1} style={{scrollMarginTop:100}}>已成立的步骤 · {count} / 3</h2>
      <ol>{item.steps.slice(0,count).map(step=><li key={step}>{step}</li>)}</ol>
      {!completed&&<>
        <p>按题意一步步选出成立的推理。有一项不能成立，留到最后辨析。</p>
        <div role="status" className="reason-tip">
          {wrong===3?item.correction:wrong!==undefined?
            '这句话稍后再用。'+item.hints[count]:
            count>0?'这一步成立，继续找下一步。':'从题目给出的条件开始。'}
          {hint&&(wrong===undefined||wrong===3)&&<p>{item.hints[count]}</p>}
        </div>
        <div className="reason-options">{order.filter(i=>i>=count).map(i=>
          <button type="button" key={i} className="btn-outline" data-missed={wrong===i} onClick={()=>pick(i)}>
            {lines[i]}
          </button>)}</div>
      </>}
      {completed&&<div role="status" className="reason-tip">
        <h2>推理完成</h2><p><b>排除的说法　</b>{item.distractor}</p>
        <p><b>错在这里　</b>{item.correction}</p><p><b>回看结论　</b>{item.takeaway}</p>
      </div>}
      {completed&&<section className="reason-extra">
        <h2>换个条件再想想</h2>
        <p>{item.extension[0]}</p>
        <details><summary>对照推理</summary>{item.extension[1]}</details>
      </section>}
      <div className="project-filters">
        {!completed&&(wrong===undefined||wrong===3)&&<button className="text-link" aria-expanded={hint} onClick={()=>show(!hint)}>{hint?'收起提示':'思考提示'}</button>}
        <button className="btn-outline" onClick={restart}>打乱重做</button>
        {completed&&<Link className="btn-fill" to={reasoningPath(next)}>下一题 →</Link>}
      </div>
    </div>
    <Link to={lesson.path} className="text-link">回看课时 · {lesson.section.title}</Link>
  </article>
}

export default function ReasoningPage(){
  const {subject,number}=useParams()
  const solved=useStudy().reasoned??[]
  const [todo,toggle]=useState(false)
  const entries=reasoning.filter(r=>r.subject===subject)
  if(!entries.length)return <NotFound/>
  if(number){
    const index=entries.findIndex(r=>r.number===number)
    return index<0?<NotFound/>:<Exercise item={entries[index]} key={reasoningKey(entries[index])} next={entries[(index+1)%entries.length]}/>
  }
  const visible=entries.filter(r=>!todo||!solved.includes(reasoningKey(r)))
  const math=subject==='math'
  return <section className="projects reasoning">
    <Link className="text-link" to={'/subject/'+subject}>← 返回{math?'数学':subject==='chemistry'?'化学':'物理'}</Link>
    <h1>{math?'数学证明与推理':subject==='chemistry'?'化学证据与推理':'物理实验与推理'}</h1>
    <p>从四句话里依次选出三步推理，留下不成立的一句。已通过 {entries.filter(r=>solved.includes(reasoningKey(r))).length} / {entries.length} 题。</p>
    <div className="project-filters">
      <button className="btn-outline" aria-pressed={todo} onClick={()=>toggle(!todo)}>只看未完成</button>
      {!visible.length&&<p>本组已全部完成，取消筛选可重新练习。</p>}
    </div>
    <div className="project-grid">{visible.map(item=><Link key={item.number} to={reasoningPath(item)}>
      <small>{item.number} · {solved.includes(reasoningKey(item))?'已通过':'开始练习'}</small>
      <h2>{item.title}</h2><p>{item.question}</p>
    </Link>)}</div>
  </section>
}
