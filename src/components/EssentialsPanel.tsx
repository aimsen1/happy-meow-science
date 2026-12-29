import type { ChapterCheck } from '../data/chapterChecks'
import { Link } from 'react-router-dom'
import { useState } from 'react'
import type { Essentials } from '../data/essentials'
import { FormulaText } from './FormulaText'
import './essentials.css'

export function EssentialsPanel({items,check,prompt,title='本节必记',path}:{items:Essentials;check?:ChapterCheck;prompt?:string;title?:string;path?:string}) {
  const [covered,setCovered]=useState(false)
  const [shown,setShown]=useState<number[]>([])
  return <section className="essentials" aria-label={title}>
    <div className="essentials-head">
      <h3>{path?<Link to={path}>{title}</Link>:title}</h3>
      <button type="button" aria-pressed={covered} onClick={()=>{setCovered(!covered);setShown([])}}>
        {covered?'显示全部':'遮住内容背一遍'}
      </button>
    </div>
    <dl>{items.map(([label,text],index)=>{
      const open=!covered||shown.includes(index)
      const practice=covered && label==='例' && prompt
      return <div key={label} className={label==='例'?'essentials-example':''}>
        <dt>{practice?'试一题':label}</dt>
        <dd>
          {practice && <p className="example-prompt">{practice}</p>}
          <span hidden={!open}><FormulaText>{text}</FormulaText></span>
          {covered && <button type="button" aria-expanded={open} aria-label={(open?'遮住':'查看')+(practice?'例题解答':label)}
            onClick={()=>setShown(open?shown.filter(i=>i!==index):[...shown,index])}>{open?'再遮住':practice?'查看例题解答':'查看内容'}</button>}
        </dd>
      </div>
    })}</dl>
    {check && !covered && <QuickCheck item={check}/>}
  </section>
}

function QuickCheck({item:[,claim,correct,reason]}:{item:ChapterCheck}) {
  const [choice,select]=useState<boolean>()
  return <div className="quick-check" role="group" aria-label="易错判断">
    <p><strong>想一想，这句话对吗？</strong></p>
    <p>{claim}</p>
    <div className="flex gap-3">
      {[true,false].map(value=><button key={String(value)} type="button" aria-pressed={choice===value}
        onClick={()=>select(value)}>{value?'正确':'错误'}</button>)}
      {choice!==undefined && <button type="button" onClick={()=>select(undefined)}>再答一次</button>}
    </div>
    <p role="status">{choice!==undefined && <>
      <strong>{choice===correct?'答对了。':correct?'这句话正确。':'这句话有误。'}</strong>{reason}
    </>}</p>
  </div>
}
