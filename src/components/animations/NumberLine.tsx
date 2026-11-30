import { useId, useState } from 'react'
import { Slider } from './Controls'

export function NumberLine() {
  const [start, setStart] = useState(-3)
  const [change, setChange] = useState(5)
  const [distanceMode, setDistanceMode] = useState(false)
  const marker=useId()
  const end = distanceMode ? Math.abs(start) : start+change
  const x = (n:number) => 250+21*n
  const target = x(distanceMode ? 0 : end)
  return <>
    <div className="lab-switch" role="group" aria-label="数轴主题">
      <button aria-pressed={!distanceMode} onClick={()=>setDistanceMode(false)}>有理数加法</button>
      <button aria-pressed={distanceMode} onClick={()=>setDistanceMode(true)}>绝对值和相反数</button>
    </div>
    <svg className="lab-canvas" viewBox="0 0 500 190" role="img" aria-label="带起点、终点和有向距离的数轴">
      <defs><marker id={marker} markerWidth="7" markerHeight="7" refX="6" refY="3.5" orient="auto">
        <path d="M0 0l7 3.5L0 7z" fill="var(--blue)"/></marker></defs>
      <path className="axis" d="M27 106H466m-8-4 8 4-8 4"/>
      {Array.from({length:21},(_,i)=>i-10).map(n=><g key={n}><path className="axis" d={'M'+x(n)+' 101v10'}/>
        {(n%2===0 || n===start || (!distanceMode&&n===end)) && <text x={x(n)} y="131" textAnchor="middle">{n}</text>}</g>)}
      {target!==x(start) && <path d={'M'+x(start)+' 79H'+target} fill="none" stroke="var(--blue)" strokeWidth="3" markerEnd={'url(#'+marker+')'}/>}
      {distanceMode && <path d={'M'+x(-start)+' 154H250'} stroke="var(--green)" strokeDasharray="5 4" strokeWidth="2"/>}
      <circle cx={x(start)} cy="106" r="6" fill="var(--orange)"/>
      {distanceMode
        ? <circle cx={x(-start)} cy="106" r="4" fill="var(--green)"/>
        : <circle cx={x(end)} cy="106" r="4" fill="var(--blue)"/>}
      <text x="250" y="47" textAnchor="middle">{distanceMode ? '向原点量距离：'+end+' 格'
        : change===0?'位置不变':(change>0?'向右':'向左')+'移 '+Math.abs(change)+' 格'}</text>
    </svg>
    <div className="lab-controls"><Slider label={distanceMode?'原数':'起点'} value={start} min={-5} max={5} change={setStart}/>
      {!distanceMode && <Slider label="加数" value={change} min={-5} max={5} change={setChange}/>}</div>
    <div className="lab-result"><b>{distanceMode ? '|'+start+'| = '+end+'，相反数为 '+(-start) : start+' + ('+change+') = '+end}</b>
      <p>{distanceMode?'橙点和绿点到 0 等距。原数为 0 时两点重合。':'橙点是起点，蓝点是终点。移动方向由加数符号决定。'}</p></div>
  </>
}
