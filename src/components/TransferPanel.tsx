import { useState } from 'react'
import { Link } from 'react-router-dom'
import { catalog } from '../lib/catalog'
import { transferPaths } from '../data/transferPaths'
import type { Transfer, TransferTask } from '../data/transfer'
import './transfer.css'

export function readNumber(raw:string,unit:string){
  let s=raw.normalize('NFKC').trim().replace(/^−/,'-')
  if(unit==='%') s=s.replace(/%$/,'').trim()
  if(!/^[+-]?(?:\d+(?:\.\d*)?|\.\d+)$/.test(s)) return null
  const value=Number(s)
  return Number.isFinite(value)?value:null
}

function Task({task,here,idea}:{task:TransferTask;here:boolean;idea:string}){
  const [raw,write]=useState('')
  const [checked,check]=useState(false)
  const [reveal,show]=useState(false)
  const row=catalog.find(r=>r.path===task.path)!
  const label={math:'数学',physics:'物理',chemistry:'化学'}[row.book.subject]
  const value=readNumber(raw,task.unit)
  const right=checked && value===task.answer
  return <section className="transfer-task">
    <h4>{label} · {row.section.title}{here?'（本课）':''}</h4>
    <p>{task.prompt}</p>
    <form onSubmit={event=>{event.preventDefault();check(true)}}>
      <label><input aria-label={label+'答案'} autoComplete="off" maxLength={24}
        placeholder="只填数字" value={raw} onChange={event=>{write(event.target.value);check(false);show(false)}}/>
        {task.unit}</label>
      <button className="btn-outline" type="submit">核对</button>
    </form>
    <div role="status">{checked && (value===null?'请填写数字，可带负号和小数点。':right?'答对了。':
      value===task.trap?'再想一步。'+task.hint:'再检查一下。'+idea)}</div>
    {right||reveal ? <p><b>解题过程</b>　{task.why}</p> :
      <button type="button" className="text-link" onClick={()=>show(true)}>看解题过程</button>}
    {!here && <Link className="text-link" to={task.path}>去学《{row.section.title}》</Link>}
  </section>
}

export function TransferPanel({path}:{path:string}){
  const [group,setGroup]=useState<Transfer>()
  const [failed,setFailed]=useState(false)
  if(!transferPaths.has(path)) return null
  async function load(){
    setFailed(false)
    try {
      const {transfers}=await import('../data/transfer')
      const result=transfers.find(g=>g.tasks.some(t=>t.path===path))
      if(result) setGroup(result)
      else setFailed(true)
    } catch { setFailed(true) }
  }
  return <details className="transfer-panel" onToggle={e=>{
    if(e.currentTarget.open&&!group) void load()
  }}>
    <summary>换个学科试一试 · 一种方法，三道题</summary>
    {group ? <>
      <h3>{group.title}</h3>
      <p>{group.idea}</p>
      <div className="transfer-tasks">
        {[...group.tasks].sort((a,b)=>Number(b.path===path)-Number(a.path===path)).map(task=>
          <Task key={task.path} task={task} here={task.path===path} idea={group.idea}/>)}
      </div>
    </> : failed ? <button type="button" className="text-link" onClick={load}>题目未加载，点此重试</button> : <p>正在加载题目…</p>}
  </details>
}
