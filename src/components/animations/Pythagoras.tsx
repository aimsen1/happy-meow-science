import { useState } from 'react'
import { clamp, fmt, Playback, pointerPosition, Slider, useTimeline } from './Controls'

export function Pythagoras(){
  const [a,A]=useState(3),[b,B]=useState(4)
  const time=useTimeline(), t=time.progress
  const unit=188/(a+b), u=a*unit, v=b*unit, size=188
  // Each congruent triangle keeps its orientation and translates rigidly inside the square.
  const pieces=[[0,u,0,0,0],[size,0,size,0,90],[u,size,size,size,180],[u,u,0,size,270]]
  return <><svg className="lab-canvas" viewBox="0 0 520 255" role="img" aria-label="拖动直角边和四个全等三角形面积割补">
    <g transform="translate(28 26)"><rect width={size} height={size} fill="var(--wash)" stroke="var(--ink)"/>
      {pieces.map(([x,y,X,Y,r],i)=><polygon key={i} points={'0,0 '+u+',0 0,'+v} transform={'translate('+(x+(X-x)*t)+' '+(y+(Y-y)*t)+') rotate('+r+')'}
        fill={['#85bbba','#f0c183','#8cb2d7','#b5c899'][i]} stroke="var(--surface)" strokeWidth="1.5"/>)}
      {t===0&&<g textAnchor="middle"><text x={u/2} y={u/2+5}>a²</text><text x={u+v/2} y={u+v/2+5}>b²</text></g>}
      {t===1&&<text x={size/2} y={size/2+5} textAnchor="middle">c²</text>}
    </g>
    <text x="120" y="239" textAnchor="middle">{t===0?'留白面积 a² + b²':t===1?'留白面积 c²':'移动四块全等三角形'}</text>
    <g><path d={'M290 181h'+a*20+'L290 '+(181-b*20)+'Z'} fill="var(--wash)" stroke="var(--blue)" strokeWidth="2"/>
    <path d="M290 171h10v10" className="axis"/><text x={290+a*10} y="204">a</text><text x="270" y={181-b*10}>b</text>
    <text x={296+a*10} y={171-b*10}>c</text>
    {(['a','b'] as const).map(key=><circle key={key} className="drag-dot" cx={key==='a'?290+a*20:290} cy={key==='a'?181:181-b*20} r="9"
      onPointerDown={e=>e.currentTarget.setPointerCapture(e.pointerId)} onPointerMove={e=>{
        if(!e.currentTarget.hasPointerCapture(e.pointerId))return
        const p=pointerPosition(e)
        if(key==='a')A(clamp(Math.round((p.x-290)/20),1,8))
        else B(clamp(Math.round((181-p.y)/20),1,8))
      }}/>)}</g><text x="376" y="239" textAnchor="middle">拖动两个圆点改变直角边</text></svg>
    <div className="lab-controls"><Slider label="直角边 a" value={a} min={1} max={8} change={A}/><Slider label="直角边 b" value={b} min={1} max={8} change={B}/></div>
    <Playback time={time}/><div className="lab-result"><b>{a}² + {b}² = {a*a+b*b} = c²</b>　c ≈ {fmt(Math.hypot(a,b))}。外框面积与四块三角形的总面积恒定，所以两次留白面积相等。</div></>
}
