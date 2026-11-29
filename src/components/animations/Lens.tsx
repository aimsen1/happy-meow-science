import { useId, useRef, useState } from 'react'
import { clamp, fmt, pointerPosition, Slider } from './Controls'

export function lensResult(u:number,f:number){
  const v=u===f?null:f*u/(u-f)
  if(v===null)return {v,m:null,zone:'u = f',rule:'出射光平行，无有限距离的像',example:'焦平面上的点光源可产生平行光。'}
  const m=-v/u
  if(u<f)return {v,m,zone:'u < f',rule:'正立、放大的虚像',example:'放大镜观察近处文字。'}
  if(u===2*f)return {v,m,zone:'u = 2f',rule:'倒立、等大的实像',example:'物和光屏分别位于透镜两侧的二倍焦距处。'}
  if(u>2*f)return {v,m,zone:'u > 2f',rule:'倒立、缩小的实像',example:'照相机把较远的物体成像在感光元件上。'}
  return {v,m,zone:'f < u < 2f',rule:'倒立、放大的实像',example:'投影仪把物体的像投到远处的屏幕上。'}
}
export function Lens(){
  const [u,U]=useState(30),[f,F]=useState(10)
  const {v,m,zone,rule,example}=lensResult(u,f)
  const id=useId(), drag=useRef({x:0,u,scale:1})
  const left=Math.max(u,2*f,v!==null?-v:0),right=Math.max(2*f,v??0)
  const scale=455/(left+right), origin=32+left*scale
  const x=(cm:number)=>origin+cm*scale
  const axis=123,H=Math.min(43,76/Math.max(1,Math.abs(m??1))), tip=axis-H
  const end=511, height=m===null?-H:m*H, imageY=axis-height
  const ray=(at:number,slope:number)=>'M'+x(-u)+' '+tip+'L'+origin+' '+at+'L'+end+' '+(at+slope*(end-origin))
  return <><svg className="lab-canvas" viewBox="0 0 520 255" role="img" aria-label="凸透镜三条光线和蜡烛成像">
    <defs><clipPath id={id}><rect x="5" y="5" width="507" height="235"/></clipPath></defs>
    <path className="axis" d={'M4 '+axis+'H515'}/><path d={'M'+origin+' 23q-16 97 0 199q16-98 0-199Z'} fill="#79c6d1" fillOpacity=".45" stroke="var(--blue)"/>
    {[-2,-1,1,2].map(n=><g key={n}><circle cx={x(n*f)} cy={axis} r="2.5" fill="var(--ink)"/><text x={x(n*f)} y={axis+17} textAnchor="middle">{Math.abs(n)===2?'2F':'F'}</text></g>)}
    <g fill="none" strokeWidth="2" clipPath={'url(#'+id+')'}>
      <path stroke="var(--orange)" d={ray(tip,H/(f*scale))}/><path stroke="var(--blue)" d={ray(axis,H/(u*scale))}/>
      <path stroke="var(--green)" d={ray(imageY,m===null?H/(f*scale):0)}/>
      {v!==null&&v<0&&[tip,axis,imageY].map((at,i)=><path key={i} stroke={['var(--orange)','var(--blue)','var(--green)'][i]} strokeDasharray="4 4" d={'M'+origin+' '+at+'L'+x(v)+' '+imageY}/>)}
    </g>
    {v!==null&&<g stroke="var(--green)" strokeWidth="3" strokeDasharray={v<0?'4 3':undefined}><path d={'M'+x(v)+' '+axis+'V'+imageY}/>
      <path d={'m'+(x(v)-4)+' '+(imageY+(height>0?7:-7))+'L'+x(v)+' '+imageY+'l4 '+(height>0?7:-7)} fill="none"/></g>}
    <g className="candle" onPointerDown={e=>{drag.current={x:pointerPosition(e).x,u,scale};e.currentTarget.setPointerCapture(e.pointerId)}}
      onPointerMove={e=>{if(e.currentTarget.hasPointerCapture(e.pointerId))U(clamp(Math.round(drag.current.u-(pointerPosition(e).x-drag.current.x)/drag.current.scale),3,50))}}>
      <rect x={x(-u)-12} y={tip-8} width="24" height={H+17} fill="transparent"/>
      <rect x={x(-u)-3} y={tip+Math.min(H/2,9)} width="6" height={Math.max(1,H-Math.min(H/2,9))} fill="var(--orange)"/>
      <circle cx={x(-u)} cy={tip} r="4" fill="var(--orange)"/></g>
    <text x="15" y="244">橙：平行入射　蓝：通过光心　绿：{v===null?'同向出射':'平行出射'}</text></svg>
    <div className="lab-controls"><Slider label="物距 u" value={u} min={3} max={50} unit="cm" change={U}/><Slider label="焦距 f" value={f} min={5} max={15} unit="cm" change={F}/></div>
    <div className="lab-result"><b>{zone} · {rule}</b><p>{v===null?'像距趋于无穷大。':'像距 v = '+fmt(v)+' cm，像与物的高度比为 '+fmt(Math.abs(m!))+'。'} {example}</p></div></>
}
