import { useState } from 'react'
import type { Essentials } from '../data/essentials'
import { FormulaText } from './FormulaText'
import './essentials.css'

export function EssentialsPanel({items}:{items:Essentials}) {
  const [covered,setCovered]=useState(false)
  const [shown,setShown]=useState<number[]>([])
  return <section className="essentials" aria-label="本节必记">
    <div className="essentials-head">
      <h3>本节必记</h3>
      <button type="button" aria-pressed={covered} onClick={()=>{setCovered(!covered);setShown([])}}>
        {covered?'显示全部':'遮住内容背一遍'}
      </button>
    </div>
    <dl>{items.map(([label,text],index)=>{
      const open=!covered||shown.includes(index)
      return <div key={label} className={label==='例'?'essentials-example':''}>
        <dt>{label}</dt>
        <dd>
          {open && <FormulaText>{text}</FormulaText>}
          {covered && <button type="button" aria-expanded={open} aria-label={(open?'遮住':'查看')+label}
            onClick={()=>setShown(open?shown.filter(i=>i!==index):[...shown,index])}>{open?'再遮住':'查看内容'}</button>}
        </dd>
      </div>
    })}</dl>
  </section>
}
