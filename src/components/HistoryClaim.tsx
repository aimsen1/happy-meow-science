import { useState } from 'react'
import type { Claim } from '../data/history/claims'
import './historyClaim.css'

export function HistoryClaim({id}:{id:string}){
  const [question,setQuestion]=useState<Claim>()
  const [failed,setFailed]=useState(false)
  async function load(){
    setFailed(false)
    try {
      const {claims}=await import('../data/history/claims')
      setQuestion(claims[id])
      if(!claims[id]) setFailed(true)
    } catch {
      setFailed(true)
    }
  }
  return <details className="history-claim" onToggle={event=>{
    if(event.currentTarget.open && !question) void load()
  }}>
    <summary>证据够不够？判断一句话</summary>
    {question ? <Question question={question}/> : failed
      ? <button type="button" className="text-link" onClick={load}>题目未加载，点此重试</button>
      : <p>正在加载题目…</p>}
  </details>
}

function Question({question:[evidence,conclusion,supported,why]}:{question:Claim}){
  const [choice,setChoice]=useState<boolean>()
  return <>
    <p><small>课堂假设情境，题中数据仅用于推理。</small></p>
    <p><b>已知</b>　{evidence}</p>
    <p><b>待判断</b>　{conclusion}</p>
    <div role="group" aria-label="已知信息支持这句话吗？">
      {[true,false].map(value=><button key={String(value)} type="button"
        className={choice===value?'btn-fill':'btn-outline'} aria-pressed={choice===value}
        onClick={()=>setChoice(value)}>{value?'有证据支持':'证据不足或矛盾'}</button>)}
    </div>
    <div role="status" aria-atomic="true">
      {choice!==undefined && <p>
        <strong>{choice===supported?'判断正确。':'再核对一下。'}{supported?'已知信息支持这句话。':'已知信息不能支持这句话。'}</strong>
        {why}
      </p>}
    </div>
  </>
}
