import { useId, useState } from 'react'
import { fmt, Slider } from './Controls'

function signed(n:number){ return n>=0?' + '+n:' − '+(-n) }
export function LinearGraphs() {
  const [k1,setK1]=useState(2),[b1,setB1]=useState(1),[k2,setK2]=useState(-1),[b2,setB2]=useState(4)
  const clip=useId()
  const equalSlope=k1===k2
  const crossX=equalSlope?null:(b2-b1)/(k1-k2)
  const crossY=crossX===null?null:k1*crossX+b1
  const x=(n:number)=>250+30*n,y=(n:number)=>132-19*n
  const inside=crossX!==null&&crossY!==null&&Math.abs(crossX)<=7.5&&Math.abs(crossY)<=6.4
  const lines=[{k:k1,b:b1,color:'var(--blue)'},{k:k2,b:b2,color:'var(--orange)'}]
  return <>
    <svg className="lab-canvas" viewBox="0 0 500 265" role="img" aria-label="两条可调直线，对应斜率、截距和交点">
      <defs><clipPath id={clip}><rect x="14" y="12" width="472" height="240"/></clipPath></defs>
      {Array.from({length:15},(_,i)=>i-7).map(i=><path key={'x'+i} className="gridline" d={'M'+x(i)+' 12V252'}/>)}
      {Array.from({length:13},(_,i)=>i-6).map(i=><path key={'y'+i} className="gridline" d={'M14 '+y(i)+'H486'}/>)}
      <path className="axis" d="M14 132H486m-7-4 7 4-7 4M250 252V12m-4 7 4-7 4 7"/>
      {[-6,-4,-2,2,4,6].map(i=><text key={i} x={x(i)} y="149" textAnchor="middle">{i}</text>)}
      <text x="474" y="123">x</text><text x="259" y="24">y</text>
      <g clipPath={'url(#'+clip+')'}>
        {lines.map(({k,b,color},i)=><g key={i}><line x1={x(-8)} y1={y(-8*k+b)} x2={x(8)} y2={y(8*k+b)} stroke={color} strokeWidth={i?2.5:3.5} strokeDasharray={i?'6 4':undefined}/>
          <circle cx={x(0)} cy={y(b)} r={i?3:5} fill={color}/></g>)}
        {inside && <><path d={'M'+x(crossX)+' '+y(0)+'V'+y(crossY)+'H'+x(0)} fill="none" stroke="var(--green)" strokeDasharray="4 4"/>
          <circle cx={x(crossX)} cy={y(crossY)} r="5" fill="var(--green)"/></>}
      </g>
    </svg>
    <div className="lab-controls">
      <Slider label="蓝线斜率" min={-4} max={4} value={k1} change={setK1}/><Slider label="蓝线截距" min={-5} max={5} value={b1} change={setB1}/>
      <Slider label="橙线斜率" min={-4} max={4} value={k2} change={setK2}/><Slider label="橙线截距" min={-5} max={5} value={b2} change={setB2}/>
    </div>
    <div className="lab-readout"><div><b>蓝线</b>{'y = '+k1+'x'+signed(b1)}</div><div><b>橙色虚线</b>{'y = '+k2+'x'+signed(b2)}</div></div>
    <div className="lab-result">{equalSlope
      ? <b>{b1===b2?'两线重合；每个横坐标都给出同一个函数值。':'两线平行；斜率相同而截距不同，方程组无解。'}</b>
      : <><b>{'唯一交点 ('+fmt(crossX!)+', '+fmt(crossY!)+')'+(inside?'':'，位于当前窗口外')}</b>
        <p>交点处两个函数值相等。若要比较两线的高低，可用函数值作差，判断交点左右两侧的符号。</p></>}
    </div>
  </>
}
