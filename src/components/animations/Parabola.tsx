import { useId, useState } from 'react'
import { Slider, fmt } from './Controls'
import { FormulaText } from '../FormulaText'

export function Parabola(){
  const [a,A]=useState(1), [h,H]=useState(0), [k,K]=useState(0)
  const id=useId()
  const x=(n:number)=>260+25*n, y=(n:number)=>141-23*n
  const curve=Array.from({length:211},(_,i)=>{const t=i/10-10.5;return (i?'L':'M')+x(t)+' '+y(a*(t-h)**2+k)}).join(' ')
  const terms = (values:[number,string][])=>values.filter(([v])=>v!==0).map(([v,s],i)=>
    (v<0?'-':i?'+':'')+(Math.abs(v)===1&&s?'':fmt(Math.abs(v)))+s).join('') || '0'
  const shifted=h===0?'x':'(x'+(h<0?'+':'-')+fmt(Math.abs(h))+')'
  return <><svg className="lab-canvas" viewBox="0 0 520 280" role="img" aria-label="抛物线、顶点和对称轴">
    <defs><clipPath id={id}><rect width="520" height="280"/></clipPath></defs>
    {Array.from({length:21},(_,i)=>i-10).map(i=><g key={i}><path className="gridline" d={'M'+x(i)+' 0V280'}/>{i!==0&&i%2===0&&<text x={x(i)} y="159" textAnchor="middle">{i}</text>}</g>)}
    {Array.from({length:13},(_,i)=>i-6).map(i=><g key={i}><path className="gridline" d={'M0 '+y(i)+'H520'}/>{i!==0&&i%2===0&&<text x="252" y={y(i)+4} textAnchor="end">{i}</text>}</g>)}
    <path className="axis" d="M0 141H518m-7 -4 7 4-7 4M260 280V2m-4 7 4-7 4 7"/><text x="500" y="134">x</text><text x="269" y="16">y</text>
    {a!==0&&<path stroke="var(--orange)" strokeDasharray="5 5" d={'M'+x(h)+' 0V280'}/>}
    <path clipPath={'url(#'+id+')'} stroke="var(--blue)" fill="none" strokeWidth="3" d={curve}/>
    {a!==0&&<g><circle cx={x(h)} cy={y(k)} r="5" fill="var(--orange)"/><text className="label-halo" x={x(h)+9} y={y(k)-9}>({h}, {k})</text></g>}</svg>
    <div className="lab-controls"><Slider label="系数 a" value={a} min={-3} max={3} step={0.25} change={A}/><Slider label="水平平移 h" value={h} min={-5} max={5} change={H}/><Slider label="竖直平移 k" value={k} min={-4} max={4} change={K}/></div>
    <div className="lab-readout"><div><b>顶点式</b><FormulaText>{'$y='+terms([[a,shifted+'^2'],[k,'']])+'$'}</FormulaText></div>
    <div><b>一般式</b><FormulaText>{'$y='+terms([[a,'x^2'],[-2*a*h,'x'],[a*h*h+k,'']])+'$'}</FormulaText></div>
    <div><b>图像特征</b>{a===0?'水平直线，此时为常函数':(a>0?'开口向上':'开口向下')+'，对称轴 x = '+h}</div></div></>
}
