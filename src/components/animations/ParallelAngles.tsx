import {useState} from 'react'
import {Slider} from './Controls'
import {Investigation} from './Investigation'

const names=['同位角','内错角','同旁内角']
export function anglePair(a:number,b:number,mode:number){
  const upper=mode===2?180-a:a
  return {upper,lower:b,sum:upper+b,parallel:mode===2?upper+b===180:upper===b}
}

function Crossing({y,angle,start,end,first}:{y:number;angle:number;start:number;end:number;first:boolean}){
  const ray=(deg:number,r:number)=>[r*Math.cos(deg*Math.PI/180),r*Math.sin(deg*Math.PI/180)].join(',')
  const color=first?'var(--instrument-blue)':'var(--instrument-hot)'
  return <g transform={'translate(195 '+y+')'}>
    <path d={'M'+ray(angle+90,106)+' L'+ray(angle-90,106)} stroke={color} strokeWidth="3"/>
    <path d={`M0 0 L${ray(start,28)} A28 28 0 0 1 ${ray(end,28)} Z`} fill={color} fillOpacity=".25" stroke={color}/>
    <g transform={'translate('+ray((start+end)/2,52)+')'}>
      <rect x="-21" y="-12" width="42" height="24" rx="6" fill="var(--instrument-canvas)"/>
      <text className="instrument-label" y="5">{end-start}°</text>
    </g>
  </g>
}

export default function ParallelAngles(){
  const [a,A]=useState(70),[b,B]=useState(110),[mode,choose]=useState(0)
  const {upper,lower,sum,parallel}=anglePair(a,b,mode)
  return <Investigation id="parallel-angles" title="两条直线的位置关系"
    headers={['上交点右上角','下交点右上角','标角方式','上标角','下标角','两角之和','两直线']}
    row={[a+'°',b+'°',names[mode],upper+'°',lower+'°',sum+'°',parallel?'平行':'相交']}
    scene={<>
      <svg className="measurement-scene" viewBox="0 0 390 320" role="img" aria-label={names[mode]+'分别为 '+upper+' 度、'+lower+' 度'}>
        <path d="M195 8 V312" stroke="currentColor" strokeWidth="2"/>
        <Crossing y={76} angle={a} first start={[-90,90,a-90][mode]} end={[a-90,a+90,90][mode]}/>
        <Crossing y={244} angle={b} first={false} start={-90} end={b-90}/>
        <text className="instrument-label" x="51" y="80">直线 a</text>
        <text className="instrument-label" x="51" y="248">直线 b</text>
        <text className="instrument-label" x="307" y="165">{names[mode]}</text>
      </svg>
      <p>竖直线是截线。滑块控制两个交点的右上角，切换标角只改变观察位置。图中只显示直线的一部分。</p>
    </>}
    question="为什么一对角互补还不够？"
    answer="要看这对角的位置。同旁内角互补可以判定平行。同位角若为 70° 和 110°，虽然互补，却不相等，所以两直线不平行。">
    <div className="volume-actions">{names.map((name,i)=><button className="btn-outline" key={name} aria-pressed={mode===i} onClick={()=>choose(i)}>{name}</button>)}</div>
    <Slider label="上交点右上角" value={a} min={55} max={125} unit="°" change={A}/>
    <Slider label="下交点右上角" value={b} min={55} max={125} unit="°" change={B}/>
    <button className="btn-outline" onClick={()=>B(a)}>调成平行</button>
    <p role="status">{names[mode]}{mode===2?'之和为 '+sum+'°':parallel?'相等':'不相等'}，所以两直线{parallel?'平行':'不平行'}。</p>
  </Investigation>
}
