import { useState } from 'react'
import { elements,shells } from '../../data/chemistry/elements'
import { Playback,useTimeline } from './Controls'

function electron(index:number,n:number,r:number){
  const theta=index*2*Math.PI/n - Math.PI/2
  return {x:r*Math.cos(theta),y:r*Math.sin(theta)}
}
function ShellDiagram({x,z,count,transfer=false,chlorine=false,label}:{x:number;z:number;count:number;transfer?:boolean;chlorine?:boolean;label:string}){
  return <g transform={'translate('+x+' 119)'}>
    {shells(count).map((n,j)=>{const r=30+j*19
      return <g key={j}><circle r={r} fill="none" stroke="var(--blue)" strokeOpacity=".48"/>
        {Array.from({length:n},(_,i)=>{if(transfer&&j===2&&(!chlorine||i===7))return null
          const p=electron(i, transfer&&chlorine&&j===2?8:n,r)
          return <circle key={i} cx={p.x} cy={p.y} r="4" fill="var(--blue)"/>})}</g>})}
    <circle r="18" fill="var(--wash)" stroke="var(--green)"/><text y="5" textAnchor="middle">+{z}</text>
    <text y="107" textAnchor="middle">{label}</text></g>
}
export function Atom(){
  const [z,Z]=useState(11),[pair,Pair]=useState(false)
  const time=useTimeline(3600),t=time.progress,done=t===1
  const approach=Math.max(0,(t-.7)/.3)*27,left=136+approach,right=383-approach
  const travel=Math.min(1,t/.7),target=electron(7,8,68)
  const movingX=left+(right+target.x-left)*travel
  const movingY=119-68+(target.y+68)*travel-28*Math.sin(travel*Math.PI)
  return <><div className="lab-switch" role="group" aria-label="原子模型"><button aria-pressed={!pair} onClick={()=>{Pair(false);time.seek(0)}}>元素结构</button>
    <button aria-pressed={pair} onClick={()=>Pair(true)}>Na 与 Cl 形成离子</button></div>
    <svg className="lab-canvas" viewBox="0 0 520 250" role="img" aria-label="原子核、电子层与核外电子">
    {pair?<><ShellDiagram x={left} z={11} count={travel===1?10:11} transfer label={travel===1?'Na⁺ · 10 个电子':'Na · 11 个电子'}/>
      <ShellDiagram x={right} z={17} count={18} transfer chlorine label={travel===1?'Cl⁻ · 18 个电子':'Cl · 接收电子'}/>
      <circle cx={movingX} cy={movingY} r="5" fill="var(--orange)"/>
      <text x="259" y="155" textAnchor="middle">{done?'静电吸引':travel<1?'转移 1 e⁻':'Na⁺　Cl⁻'}</text></>
      : <><ShellDiagram x={220} z={z} count={z} label={elements[z-1][1]+' · '+elements[z-1][0]}/>
      <text x="349" y="89">质子数　{z}</text><text x="349" y="120">电子数　{z}</text><text x="349" y="151">电子层　{shells(z).length}</text></>}</svg>
    {pair?<><Playback time={time}/><p className="lab-result">钠失去一个电子形成 Na⁺，氯得到这个电子形成 Cl⁻。两者按 1∶1 排列在氯化钠晶体中，核电荷数保持不变。</p></>
      : <><label className="element-select">选择元素<select value={z} onChange={e=>Z(Number(e.target.value))}>{elements.map(([symbol,name],i)=><option key={symbol} value={i+1}>{i+1} · {symbol}　{name}</option>)}</select></label>
      <div className="lab-result"><b>各层电子数　{shells(z).join(' · ')}</b><p>从内到外排列，最外层有 {shells(z).at(-1)} 个电子。</p></div></>}
    </>}
