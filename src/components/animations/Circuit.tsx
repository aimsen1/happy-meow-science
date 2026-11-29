import { useState } from 'react'
import { fmt, Slider } from './Controls'

export function circuitResult(parallel:boolean,u:number,r:number){
  const lampR=10
  const lampI=parallel?u/lampR:u/(lampR+r), resistorI=parallel?u/r:lampI
  return {lampI,resistorI,total:parallel?lampI+resistorI:lampI,lampU:lampI*lampR,power:lampI**2*lampR}
}
function Wire({d,current}:{d:string;current:number}){
  return <g fill="none"><path className="wire" d={d}/>{current>0&&<path className="flow" d={d} style={{animationDuration:(1/Math.sqrt(current+0.1))+'s'}}/>}</g>
}
function Gauge({x,label,value,max,unit}:{x:number;label:string;value:number;max:number;unit:string}){
  const angle=Math.PI*(1-value/max)
  return <g transform={'translate('+x+' 246)'}>
    <path d="M-39 0a39 39 0 0 1 78 0" className="axis"/>
    {[0,.25,.5,.75,1].map(n=>{const t=Math.PI*(1-n);return <line key={n} x1={35*Math.cos(t)} y1={-35*Math.sin(t)} x2={40*Math.cos(t)} y2={-40*Math.sin(t)} stroke="var(--muted)"/>})}
    <line x1="0" y1="0" x2={32*Math.cos(angle)} y2={-32*Math.sin(angle)} stroke="var(--orange)" strokeWidth="2.6"/><circle r="3" fill="var(--ink)"/>
    <text x="-48" y="4">0</text><text x="43" y="4">{max}</text><text textAnchor="middle" y="22">{label} {fmt(value)} {unit}</text></g>
}
export function Circuit(){
  const [parallel,P]=useState(false),[u,U]=useState(6),[r,R]=useState(10)
  const {lampI,resistorI,total,lampU,power}=circuitResult(parallel,u,r)
  const lampX=parallel?268:340, lampY=parallel?73:94, resX=parallel?268:197,resY=parallel?135:94
  return <><div className="lab-switch" role="group" aria-label="连接方式">{['串联','并联'].map((s,i)=><button key={s} aria-pressed={parallel===!!i} onClick={()=>P(!!i)}>{s}</button>)}</div>
    <svg className="lab-canvas" viewBox="0 0 520 280" role="img" aria-label="常规电流从电源正极流向负极，电流表测干路，电压表测灯泡">
      <Wire d={'M60 103V'+(parallel?73:94)+'H'+(parallel?145:resX-26)} current={total}/>
      <Wire d={'M'+(parallel?398:lampX+17)+' '+lampY+'H455V176H124'} current={total}/>
      <Wire d="M92 176H60V119" current={total}/>
      <path d="M44 105h32m-26 11h20" stroke="var(--ink)" strokeWidth="3"/><text x="31" y="106">+</text><text x="34" y="125">−</text>
      <path d="M60 103v2m0 11v3" className="wire"/><text x="70" y="122">{u} V</text>
      {parallel?<><Wire d={'M145 73H'+(lampX-17)} current={lampI}/><Wire d={'M'+(lampX+17)+' 73H398'} current={lampI}/>
        <Wire d="M145 73V135H242" current={resistorI}/><Wire d="M294 135H398V73" current={resistorI}/></>
        : <Wire d={'M'+(resX+26)+' 94H'+(lampX-17)} current={total}/>}
      <path d={'M'+(lampX-25)+' '+lampY+'V29H'+(lampX-13)+'m26 0H'+(lampX+25)+'V'+lampY} fill="none" className="wire"/>
      <circle cx={lampX} cy="29" r="13" fill="var(--surface)" stroke="var(--ink)"/><text x={lampX} y="34" textAnchor="middle">V</text>
      <circle cx="108" cy="176" r="16" fill="var(--surface)" stroke="var(--ink)"/><text x="108" y="181" textAnchor="middle">A</text>
      <rect x={resX-26} y={resY-7} width="52" height="14" fill="var(--surface)" stroke="var(--ink)" strokeWidth="2"/>
      <path d={'M'+(resX-15)+' '+(resY+17)+'l29-34m-8 2 8-2-1 8'} fill="none" stroke="var(--ink)" strokeWidth="2"/>
      <text x={resX+35} y={resY+20}>{r} Ω</text>
      <circle cx={lampX} cy={lampY} r={20+10*Math.sqrt(power/14.4)} fill="#ffbc26" opacity={.6*Math.sqrt(power/14.4)}/>
      <circle cx={lampX} cy={lampY} r="17" fill={power?'#f5dd9a':'var(--surface)'} stroke="var(--ink)" strokeWidth="2"/>
      <path d={'M'+(lampX-11)+' '+(lampY-11)+'l22 22m-22 0 22-22'} stroke="var(--ink)" strokeWidth="2"/>
      <text x={lampX} y={lampY+34} textAnchor="middle">灯 10 Ω</text>
      {total>0&&<path d={'M101 '+(lampY-5)+'l8 5-8 5Z'} fill="var(--green)"/>}
      <Gauge x={159} label="干路电流" value={total} max={8} unit="A"/><Gauge x={366} label="灯端电压" value={lampU} max={12} unit="V"/>
    </svg><div className="lab-controls"><Slider label="电源电压 U" value={u} min={0} max={12} step={.5} unit="V" change={U}/>
    <Slider label="变阻器 R" value={r} min={2} max={40} unit="Ω" change={R}/></div>
    <div className="lab-readout"><div><b>灯泡电流</b>{fmt(lampI)} A</div><div><b>变阻器电流</b>{fmt(resistorI)} A</div><div><b>灯泡功率</b>{fmt(power)} W</div></div>
    <p className="lab-note">理想电源与电表，灯丝电阻取定值。亮度随灯泡实际功率增大而增加。</p></>
}
