import { useState } from 'react'
import { Link,useSearchParams } from 'react-router-dom'
import { useStudy } from '../hooks/useStudy'
import { conceptPaths,matchingPaths } from '../lib/conceptPaths'
import { activities } from '../data/pathActivities'
import { historyEventPath } from '../data/history'
import { subjects } from '../data/subjects'
import { animationTopics } from '../data/animationTopics'
import { FormulaText } from '../components/FormulaText'
import './conceptPaths.css'

type Path=typeof conceptPaths[number]
const subjectName=(id:string)=>subjects.find(s=>s.id===id)?.name

function PathCard({item,done,back}:{item:Path;done:Set<string>;back:string}){
  const [answer,choose]=useState<boolean>()
  const a=activities[item.id]
  const count=item.paths.filter(p=>done.has(p)).length
  return <article className="book-volume path-card">
    <small>{subjectName(item.subject)} · {item.keywords}</small>
    <h2>{item.title}</h2>
    <p>{a.definition}</p>
    <div className="path-progress"><progress max={item.steps.length} value={count} aria-label={item.title+'完成进度'}/>已学完 {count} / {item.steps.length} 节</div>
    <ol>{item.steps.map(({path,section,book},i)=><li key={path}>
      <Link to={path} className="text-link">{i+1} · {section.title}</Link>
      <small>{book.title}{done.has(path)?' · 已学完':''}</small>
    </li>)}</ol>
    <div className="path-question">
      <h3>判断这句话</h3>
      <p>{a.claim}</p>
      <div role="group" aria-label={a.claim}>
        {[true,false].map(value=><button type="button" aria-pressed={answer===value}
          className={answer===value?'btn-fill':'btn-outline'} key={String(value)}
          onClick={()=>choose(value)}>{value?'成立':'不成立'}</button>)}
      </div>
      <div role="status">{answer!==undefined&&<p><b>{answer===a.supported?'判断正确。':'再想一想。'}</b>{a.why}</p>}</div>
    </div>
    <h3>换个条件再想一想</h3>
    <p>{a.goal}</p>
    <details><summary>查看推理</summary><p>{a.solution}</p></details>
    <Link className="text-link" to={'/animations/'+item.lab}>实验 · {animationTopics[item.lab]}</Link>
    <Link className="text-link" to={historyEventPath(item.subject,item.story)}>学科史 · <FormulaText>{item.storyEvent.title}</FormulaText></Link>
    <Link className="text-link" to={back}>{back.startsWith('/paths?topic=')?'单独查看这条路径':'返回路径列表'}</Link>
  </article>
}

export default function ConceptPaths(){
  const [params,set]=useSearchParams()
  const subject=params.get('subject')??'',grade=params.get('grade')??'',q=params.get('q')??''
  const focus=params.get('topic')
  const {completed}=useStudy()
  const done=new Set(completed)
  const results=focus?conceptPaths.filter(item=>item.id===focus):matchingPaths(subject,grade,q)
  const filters=new URLSearchParams(params)
  filters.delete('topic')
  function update(name:string,value:string){
    const next=new URLSearchParams(filters)
    if(value) next.set(name,value)
    else next.delete(name)
    set(next,{replace:true})
  }
  return <div className="concept-paths">
    <h1>概念学习路径</h1>
    <p>按顺序复习三个课时，再用判断题、实验和学科史检验理解。进度来自教材页的“标记本节已学完”。</p>
    {!focus && <div className="path-filters">
      <label>学科<select value={subject} onChange={e=>update('subject',e.target.value)}>
        <option value="">全部学科</option>{subjects.map(s=><option value={s.id} key={s.id}>{s.name}</option>)}
      </select></label>
      <label>包含的年级<select value={grade} onChange={e=>update('grade',e.target.value)}>
        <option value="">全部年级</option><option value="7">七年级</option><option value="8">八年级</option><option value="9">九年级</option>
      </select></label>
      <label>关键词<input type="search" placeholder="概念、课时、实验或人物" value={q} onChange={e=>update('q',e.target.value)}/></label>
      <button type="button" className="btn-outline" onClick={()=>set({})}>清除筛选</button>
    </div>}
    {!results.length ? <p>没有匹配的路径。<Link className="text-link" to="/paths">查看全部路径</Link></p> :
      <><p aria-live="polite">{focus?<Link className="text-link" to="/paths">查看全部路径</Link>:'找到 '+results.length+' 条路径'}</p>
      <div className="path-grid">
      {results.map(item=><PathCard key={item.id} item={item} done={done}
        back={focus?'/paths'+(filters.size?'?'+filters:''):'/paths?topic='+item.id+(filters.size?'&'+filters:'')}/>)}
      </div></>}
  </div>
}
