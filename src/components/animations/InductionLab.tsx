import { useEffect, useState } from 'react'
import { fmt, useTimeline } from './Controls'

export function induction(speed:number,field:number,closed:boolean) {
  // Positive current points up the rod. Positive field points into the page.
  const voltage=field*0.5*speed
  const current=closed ? voltage/2 : 0
  return {voltage,current,direction:current>0?'向上':current<0?'向下':'无电流'}
}

export default function InductionLab(){
  const [speed,setSpeed]=useState(1)
  const [field,setField]=useState(0.4)
  const [closed,connect]=useState(true)
  const [right,setRight]=useState(true)
  const [log,save]=useState<string[]>([])
  const time=useTimeline(2000/speed)
  const velocity=time.playing?(right?speed:-speed):0
  const {voltage,current,direction}=induction(velocity,field,closed)
  const x=140+220*time.progress
  const magnet=field>0?'向里':field<0?'向外':'无磁场'
  const movement=velocity===0?'静止':(right?'向右':'向左')+speed+' m/s'
  const row=[movement,magnet,closed?'闭合':'断开',fmt(Math.abs(voltage))+' V',direction+' '+fmt(Math.abs(current))+' A'].join(' · ')
  const [lastMotion,remember]=useState('')
  useEffect(()=>{
    if(velocity!==0) remember(row)
  },[velocity,row])
  function run(toRight:boolean){
    setRight(toRight)
    time.toggle(!toRight)
  }
  return <>
    <div className="lab-switch" role="group" aria-label="匀强磁场">
      <b>磁场</b>
      {[0.4,-0.4,0].map(b=><button key={b} disabled={time.playing} aria-pressed={field===b} onClick={()=>setField(b)}>
        {b>0?'× 向里':b<0?'· 向外':'无磁场'}</button>)}
    </div>
    <svg className="lab-canvas" viewBox="0 0 410 275" role="img" aria-label={'导体棒'+movement+'，'+row}>
      <rect x="119" y="54" width="264" height="143" rx="8" fill="var(--wash)"/>
      {field!==0 && Array.from({length:40},(_,i)=><g key={i} transform={'translate('+(134+i%10*26)+' '+(72+Math.floor(i/10)*35)+')'} opacity=".65">
        <circle r="7" stroke="var(--muted)" fill="none"/>
        {field>0?<path d="M-5 -5L5 5M-5 5L5 -5" stroke="var(--muted)"/>:<circle r="2.4" fill="var(--muted)"/>}
      </g>)}
      <path className="wire" d="M374 95H104M76 95H48V150H374"/>
      <circle cx="48" cy="122" r="26" stroke="var(--ink)" strokeWidth="2" fill="var(--surface)"/>
      <text x="48" y="139" textAnchor="middle">G</text>
      <path d="M48 125V102" stroke="var(--orange)" strokeWidth="3" transform={'rotate('+(current*290)+' 48 125)'}/>
      <text x="9" y="118">−</text><text x="77" y="118">+</text>
      <path d={closed?'M76 95H104':'M76 95L99 72'} stroke="var(--brand)" strokeWidth="4"/>
      {[76,104].map(cx=><circle key={cx} cx={cx} cy="95" r="4" fill="var(--ink)"/>)}
      <text x="75" y="58" textAnchor="middle">{closed?'已闭合':'已断开'}</text>
      <rect x={x-6} y="81" width="12" height="83" rx="4" fill="var(--orange)"/>
      {current!==0&&<path d={'M'+x+' '+(current>0?141:104)+'v'+(current>0?-35:35)+'m-5 '+(current>0?7:-7)+'l5 '+(current>0?-7:7)+' 5 '+(current>0?7:-7)}
        stroke="var(--surface)" strokeWidth="2.5" fill="none"/>}
      <text x={x} y="39" textAnchor="middle" className="label-halo">{velocity===0?'静止':right?'向右 →':'← 向左'}</text>
      <text x="45" y="180" textAnchor="middle">电流表</text>
      <path d="M140 218H360M140 211v14M250 211v14M360 211v14" stroke="var(--muted)" fill="none"/>
      <circle cx={x} cy="218" r="5" fill="var(--orange)"/>
      {[0,1,2].map(n=><text key={n} x={140+110*n} y="244" textAnchor="middle">{n} m</text>)}
      <text x="15" y="264">棒中电流向上为正，向下为负</text>
    </svg>
    <div className="lab-controls">
      {time.playing?<button className="btn-fill" onClick={()=>time.seek(time.progress)}>停住导体棒</button>:<>
        <button className="btn-fill" onClick={()=>run(true)} disabled={time.progress===1}>向右滑动</button>
        <button className="btn-fill" onClick={()=>run(false)} disabled={time.progress===0}>向左滑动</button>
      </>}
      <button className="btn-outline" onClick={()=>connect(!closed)}>{closed?'断开电路':'闭合电路'}</button>
      <button className="btn-outline" onClick={()=>time.seek(0)}>回到左端</button>
    </div>
    <div className="lab-switch" role="group" aria-label="滑动速度">
      <b>速度</b>{[0.5,1,2].map(v=><button key={v} disabled={time.playing} aria-pressed={v===speed} onClick={()=>setSpeed(v)}>{v} m/s</button>)}
    </div>
    <div className="lab-readout">
      <div><b>棒的运动</b>{movement}</div>
      <div><b>感应电动势大小</b>{fmt(Math.abs(voltage))} V</div>
      <div><b>棒中电流</b>{direction} · {fmt(Math.abs(current))} A</div>
    </div>
    <div className="lab-result" aria-live="polite">
      {!velocity?'棒停止，穿过回路的磁场不再变化。试着让它沿导轨移动。':!field?'没有磁场，只移动棒不会产生感应电流。':!closed?'棒在切割磁感线，有感应电动势。回路断开，电流表保持零示数。':'回路闭合，导体棒切割磁感线，电流表偏转。换个方向滑动，比较指针方向。'}
    </div>
    {!time.playing && lastMotion && <div className="lab-result">
      <b>上次停棒前的读数</b><p>{lastMotion}</p>
      <button className="text-link" disabled={log.includes(lastMotion)} onClick={()=>save([lastMotion,...log].slice(0,6))}>
        {log.includes(lastMotion)?'上次读数已记录':'补记上次读数'}
      </button>
    </div>}
    <button className="btn-outline" disabled={log.includes(row)} onClick={()=>save([row,...log].slice(0,6))}>记录当前状态</button>
    {log.length>0&&<div className="lab-result"><b>最近 6 组对照</b><ol>{log.map(line=><li key={line}>{line}</li>)}</ol>
      <button className="text-link" onClick={()=>save([])}>清空对照</button></div>}
    <details className="lab-result"><summary>为什么改变运动方向和磁场方向，指针又转回原来一侧？</summary>
      <p>单独改变其中一个方向，电流方向反转。两个方向都反转，相当于反转两次。请先停棒再切换磁场，这里只模拟棒运动时的感应。</p>
      <p>拓展模型采用匀强磁场，棒长取两轨间距 0.5 m，回路总电阻 2 Ω。棒、运动方向和磁场方向相互垂直时，感应电动势大小为磁感应强度、有效棒长和速率的乘积。有磁场时强度取 0.4 T。忽略接触电阻、自感和指针惯性。</p>
    </details>
  </>
}
