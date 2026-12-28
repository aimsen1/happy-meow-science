import { useState } from 'react'
import { Slider } from './Controls'
import { Investigation } from './Investigation'

export function construction(d:number,a:number,b:number) {
  const sum = a+b, gap = Math.abs(a-b)
  const x = (a*a-b*b+d*d)/(2*d)
  const y = Math.sqrt(Math.max(0,a*a-x*x))
  const count = d>sum || d<gap ? 0 : d===sum || d===gap ? 1 : 2
  const result = d>sum ? '外离' : d<gap ? '内含' : d===sum ? '外切' : d===gap ? '内切'
    : a===b && b===d ? '等边三角形' : a===b || b===d || a===d ? '等腰（非等边）' : '不等边三角形'
  return {x,y,count,result}
}

export default function CompassGeometry(){
  const [d,D] = useState(6), [a,A] = useState(4), [b,B] = useState(4)
  const {x,y,count,result} = construction(d,a,b)
  const left = Math.min(-a,d-b), right = Math.max(a,d+b)
  const k = Math.min(366/(right-left),120/Math.max(a,b))
  const ax = 210-(left+right)*k/2, bx = ax+d*k, cx = ax+x*k
  const h = y*k
  return <Investigation id="compass-geometry" title="双圆作图记录"
    headers={['底边 AB','A 圆半径','B 圆半径','交点数','作图结果']}
    row={[d,a,b,count,result].map(String)}
    scene={<>
      <svg className="measurement-scene" viewBox="0 0 420 294" role="img" aria-label={count+' 个交点，'+result}>
        <g transform="translate(0 147)">
          <circle className="measurement-surface" cx={ax} r={a*k}/>
          <circle className="measurement-difference" cx={bx} r={b*k}/>
          {count===2 && <>
            <path className="measurement-dash" d={`M${ax} 0 L${cx} ${h} L${bx} 0 M${cx} ${h} V${-h}`}/>
            <polygon points={`${ax},0 ${cx},${-h} ${bx},0`} stroke="currentColor" strokeWidth="2" fill="var(--instrument-blue)" fillOpacity=".19"/>
            <text className="instrument-label" x={cx} y={-h-8}>C</text>
            <circle cx={cx} cy={h} r="4" fill="currentColor"/>
          </>}
          <path stroke="currentColor" strokeWidth="3" d={`M${ax} 0 H${bx}`}/>
          {count>0 && <circle cx={cx} cy={-h} r="4" fill="currentColor"/>}
          {[ax,bx].map((v,i)=><g key={i}><circle cx={v} r="4" fill="currentColor"/><text x={v} y="21" className="instrument-label">{i?'B':'A'}</text></g>)}
        </g>
      </svg>
      <p>两半径之差的绝对值为 {Math.abs(a-b)}，和为 {a+b}。{count===2 ? 'AB 长严格介于两者之间。上下两个交点给出的三角形关于 AB 对称。' : count===1 ? '唯一的交点落在直线 AB 上，三点共线。' : '两圆没有公共点，找不到满足两条边长的顶点。'}</p>
    </>}
    question="两个圆一样大就能作出等边三角形吗？"
    answer="先试 AB＝6、两半径都为 4，得到 AC＝BC＝4。再让两个圆都以 AB 长为半径。此时 B 和 C 同在以 A 为圆心的圆上，AC＝AB。同理 BC＝BA，所以三边相等。">
    <Slider label="底边 AB" value={d} min={2} max={10} change={D}/>
    <Slider label="以 A 为圆心的半径" value={a} min={1} max={10} change={A}/>
    <Slider label="以 B 为圆心的半径" value={b} min={1} max={10} change={B}/>
    <div className="volume-actions measurement-toolbar">
      <button className="btn-outline" onClick={()=>{A(d);B(d)}}>都取 AB 长</button>
      <button className="btn-outline" onClick={()=>{A(1);B(d-1)}}>刚好外切</button>
    </div>
  </Investigation>
}
