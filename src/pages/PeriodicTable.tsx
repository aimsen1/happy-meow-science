import { useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import { Dialog } from '../components/Dialog'
import { elementFamilies, periodicElements, periodOf, pubChemElement, type PeriodicElement } from '../data/chemistry/periodic'
import { elementPhotos } from '../data/chemistry/elementPhotos'
import { ChemLessonLink, ChemistryResourceFrame, matchesChem } from './ChemistryResourceFrame'

function ShellDiagram({ element }: {element:PeriodicElement}) {
  const [number,symbol,,,,,,,,shells]=element
  const distance=(index:number)=>23+index*8
  return <figure>
    <svg className="chem-atom" viewBox="0 0 252 183" role="img" aria-label={symbol+' 的原子分层示意图。电子数依次为 '+shells.join('、')}>
      <circle cx="126" cy="83" r="14" fill="var(--chem-tint)" stroke="var(--chem-accent)"/>
      <text x="126" y="88">{symbol}</text>
      {shells.map((amount,j)=><g key={j}>
        <circle cx="126" cy="83" r={distance(j)} fill="none" stroke="var(--border)"/>
        {Array.from({length:amount},(_,i)=>{
          const angle=i*Math.PI*2/amount+j*.73-.6
          return <circle key={i} cx={126+distance(j)*Math.cos(angle)} cy={83+distance(j)*Math.sin(angle)}
            r="2.2" fill="var(--chem-accent)"/>
        })}
      </g>)}
      <text x="126" y="174">{number} 个质子</text>
    </svg>
    <figcaption>中性原子分层模型：{shells.join('、')} 个电子。超重元素的电子排布含理论模型。</figcaption>
  </figure>
}

function ElementDetails({ entry, choose, close }: {
  entry:PeriodicElement; choose:(n:number)=>void; close:()=>void
}) {
  const [n,symbol,name,english,family,state,weight,column,row, ,property,use]=entry
  const photo=elementPhotos[n]
  return <Dialog title={name+' '+symbol+' · '+n} close={close}>
    <div className="chem-element-nav">
      <button className="btn-outline" disabled={n===1} onClick={()=>choose(n-1)}>上一个元素</button>
      <button className="btn-outline" disabled={n===118} onClick={()=>choose(n+1)}>下一个元素</button>
    </div>
    <div className="chem-element-detail">
      <div>
        <dl className="chem-props">
          <dt>英文名</dt><dd>{english}</dd>
          <dt>所属类别与位置</dt><dd>{family} · 第 {periodOf(row)} 周期{row<=7?' · 第 '+column+' 族':''}</dd>
          <dt>参考室温物态</dt><dd>{state}</dd>
          <dt>标准原子量参考</dt><dd>{weight??'未列标准原子量'}</dd>
          <dt>特性</dt><dd>{property}</dd><dt>用途与研究</dt><dd>{use}</dd>
        </dl>
        <p><a className="text-link" target="_blank" rel="noreferrer" href={pubChemElement(n)}>PubChem 元素资料</a></p>
      </div>
      <div>
        {photo&&<figure>
          <img src={import.meta.env.BASE_URL+'chemistry/elements/'+photo[0]} alt={name+'样品。'+photo[1]}/>
          <figcaption>{photo[1]} <a className="text-link" target="_blank" rel="noreferrer" href={photo[5]}>{photo[2]} · 原图</a> ·
            {photo[4]?<a className="text-link" target="_blank" rel="noreferrer" href={photo[4]}>{photo[3]}</a>:photo[3]} · 缩略图</figcaption>
        </figure>}
        <ShellDiagram element={entry}/>
      </div>
    </div>
  </Dialog>
}

export function PeriodicTable() {
  const [params,setParams]=useSearchParams()
  const [view,setView]=useState<'grid'|'list'>('grid')
  const q=params.get('q')??'', family=params.get('family')??''
  const current=periodicElements[Number(params.get('element'))-1]
  const rows=periodicElements.filter(([n,symbol,name,english,group])=>
    (!family||group===family)&&matchesChem(q,String(n),symbol,name,english,group))
  const useList=view==='list'||!!q
  const matches=new Set(rows.map(e=>e[0]))
  function update(key:string,value:string,replace=true) {
    const next=new URLSearchParams(params)
    if(value) next.set(key,value)
    else next.delete(key)
    setParams(next,{replace})
  }
  const choose=(number:number)=>update('element',String(number),false)
  function cell(entry:PeriodicElement, position:boolean) {
    const [n,symbol,name,,group,,,column,row]=entry
    const hidden=position&&!matches.has(n)
    return <button type="button" key={n} className={'chem-cell chem-family chem-family-'+elementFamilies.indexOf(group)}
      aria-label={n+' '+symbol+' '+name} aria-hidden={hidden?true:undefined} tabIndex={hidden?-1:undefined}
      style={position?{gridColumn:column+1,gridRow:row+1}:undefined} onClick={()=>choose(n)}>
      <small>{n}</small><b>{symbol}</b><span>{name}</span>
    </button>
  }
  return <ChemistryResourceFrame resource="periodic">
    <div className="practice-filters">
      <label>元素名称、符号或原子序数<input type="search" value={q} onChange={e=>update('q',e.target.value)} placeholder="如 铁、Fe、26"/></label>
      <label>元素类别<select value={family} onChange={e=>update('family',e.target.value)}>
        <option value="">全部类别</option>{elementFamilies.map(item=><option key={item}>{item}</option>)}
      </select></label>
      <small aria-live="polite">{rows.length} / 118 个元素</small>
    </div>
    <div className="chem-lab-tabs" aria-label="元素浏览方式" role="group">
      <button className="btn-outline" aria-pressed={!useList} onClick={()=>{setView('grid');if(q)update('q','')}}>周期表</button>
      <button className="btn-outline" aria-pressed={useList} onClick={()=>setView('list')}>列表</button>
    </div>
    {useList?<div className="chem-element-list">{rows.map(entry=>cell(entry,false))}</div>
      :<div className="chem-element-scroll" role="region" aria-label="元素周期表，可横向滚动" tabIndex={0}>
        <div className="chem-periodic">
          {Array.from({length:18},(_,i)=><span key={i} className="chem-period-label" style={{gridColumn:i+2,gridRow:1}}>{i+1}</span>)}
          {[1,2,3,4,5,6,7,9,10].map(row=><span key={row} className="chem-period-label" style={{gridColumn:1,gridRow:row+1}}>
            {row===9?'镧系':row===10?'锕系':row}
          </span>)}
          {([[7,'57–71'],[8,'89–103']] as const).map(([row,label])=><span key={row} className="chem-period-label chem-periodic-gap" style={{gridColumn:4,gridRow:row}}>{label}</span>)}
          {periodicElements.map(entry=>cell(entry,true))}
        </div>
      </div>}
    {!rows.length&&<p className="module-empty">没有匹配的元素。</p>}
    <div className="chem-legend">{elementFamilies.map((item,i)=><span key={item} className={'chem-family chem-family-'+i}>{item}</span>)}</div>
    <p className="chem-reference-note">点击格子可看元素详情。窄屏可横滑表格或使用列表；底部两行是第 6、7 周期的镧系和锕系。<br/>
      原子量取参考值，天然样品同位素组成可有差异。分类与数值参考 <a className="text-link" href="https://pubchem.ncbi.nlm.nih.gov/periodic-table/" target="_blank" rel="noreferrer">PubChem</a>。</p>
    <ChemLessonLink lesson={[3,3]} label="学习元素和元素周期表"/>
    {current&&<ElementDetails entry={current} choose={choose} close={()=>update('element','')}/>}
  </ChemistryResourceFrame>
}
