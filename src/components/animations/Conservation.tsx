import { useState } from 'react'
import { Playback, Slider, useTimeline, clamp } from './Controls'
import { FormulaText } from '../FormulaText'

type Particle={type:'H'|'O';x:number;y:number}
function coords(group:number,groups:number,index:number,t:number):Particle{
  const cy=(group+.5)*198/groups+27
  // Atom identities: O,H,H from the first water molecule, then O,H,H from the second.
  const start=[[182,0],[163,-14],[201,-14],[327,0],[308,14],[346,14]]
  const free=[[146,-10],[189,11],[230,-13],[363,10],[276,12],[319,-11]]
  const end=[[130,0],[243,0],[266,0],[155,0],[360,0],[383,0]]
  const early=t<.5, p=clamp(early?(t-.08)/.38:(t-.52)/.4,0,1)
  const ease=p*p*(3-2*p)
  const [x,y]=(early?start:free)[index], [X,Y]=(early?free:end)[index]
  return {type:index%3===0?'O':'H',x:x+(X-x)*ease,y:cy+y+(Y-y)*ease+Math.sin(Math.PI*ease)*(index%2?8:-8)}
}
export function Conservation(){
  const [groups,G]=useState(1),time=useTimeline(5300),t=time.progress
  const particles=Array.from({length:groups},(_,g)=>Array.from({length:6},(_,i)=>coords(g,groups,i,t)))
  const H=particles.flat().filter(p=>p.type==='H').length,O=particles.flat().length-H
  const phase=t<.12?'水分子':t<.47?'分子拆分':t<.53?'原子分散':t<.92?'原子重新组合':'氢分子与氧分子'
  return <><div className="reaction-stage"><svg className="lab-canvas" viewBox="0 0 520 250" role="img" aria-label="电解水时同一批氢氧原子的重排">
    <text x="18" y="24">通电 · {phase}</text>
    {particles.map((atoms,g)=><g key={g}>{(t<.5?[[0,1],[0,2],[3,4],[3,5]]:[[0,3],[1,2],[4,5]]).map(([a,b])=>
      <line key={a+':'+b} x1={atoms[a].x} y1={atoms[a].y} x2={atoms[b].x} y2={atoms[b].y} stroke="var(--ink)" strokeWidth="4"
        opacity={t<.5?clamp(1-(t-.1)/.18,0,1):clamp((t-.78)/.14,0,1)}/>)}
      {atoms.map((atom,i)=><g key={i} transform={'translate('+atom.x+' '+atom.y+')'}><circle r={atom.type==='O'?13:10} fill={atom.type==='O'?'#e5a186':'#abd4e6'} stroke="#42594e"/>
        <text className="particle-label" textAnchor="middle" y="5">{atom.type}</text></g>)}</g>)}
    </svg><div className="atom-stats"><b>守恒记录</b><table><thead><tr><th>项目</th><th>反应前</th><th>当前</th><th>反应后</th></tr></thead>
      <tbody>{[['H 原子',4*groups,H],['O 原子',2*groups,O],['质量 / u',36*groups,H+16*O]].map(([label,before,now])=><tr key={label}><th>{label}</th><td>{before}</td><td>{now}</td><td>{before}</td></tr>)}</tbody></table>
      <small>按 H ≈ 1 u、O ≈ 16 u 计。</small></div></div>
    <div className="lab-controls"><Slider label="水分子组数" min={1} max={3} value={groups} change={n=>{G(n);time.seek(0)}}/></div><Playback time={time}/>
    <div className="lab-result">通电条件下　<FormulaText>{String.raw`$\ce{2H2O -> 2H2 + O2}$`}</FormulaText>
    <p>{2*groups} 个水分子重排后形成 {2*groups} 个氢分子与 {groups} 个氧分子。分解、重组是原子记账示意。</p></div></>
}
