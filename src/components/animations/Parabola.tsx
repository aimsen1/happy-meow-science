import { useId, useState } from 'react'
import { Slider, fmt } from './Controls'
import { FormulaText } from '../FormulaText'

export function intersections(a:number, h:number, k:number, m:number) {
  if (a === 0) return k === m ? 'all' : []
  const square = (m-k)/a
  if (square < 0) return []
  if (square === 0) return [h]
  const offset = Math.sqrt(square)
  return [h-offset, h+offset]
}

const examples = [
  {name:'从原点出发', a:1, h:0, k:0, m:0},
  {name:'找两个零点', a:1, h:1, k:-4, m:0},
  {name:'开口向下', a:-1, h:-2, k:2, m:1},
]

export function Parabola(){
  const [a,A]=useState(1), [h,H]=useState(0), [k,K]=useState(0)
  const [m,M]=useState(0)
  const roots=intersections(a,h,k,m)
  const id=useId()
  const x=(n:number)=>260+23*n, y=(n:number)=>141-23*n
  // Symmetric endpoints 17 units from the vertex cover the viewport for every h.
  const rise=a*17**2
  const curve = `M${x(h-17)} ${y(k+rise)} Q${x(h)} ${y(k-rise)} ${x(h+17)} ${y(k+rise)}`
  const terms = (values:[number,string][])=>values.filter(([v])=>v!==0).map(([v,s],i)=>
    (v<0?'-':i?'+':'')+(Math.abs(v)===1&&s?'':fmt(Math.abs(v)))+s).join('') || '0'
  const shifted=h===0?'x':'(x'+(h<0?'+':'-')+fmt(Math.abs(h))+')'
  const expression=terms([[a,shifted+'^2'],[k,'']])
  const result = roots==='all' ? '两条直线重合，任意实数都是解。'
    : roots.length===0 ? '没有交点，方程没有实数解。'
    : roots.length===1 ? `水平线与抛物线相切，两个相等的实数根都是 ${h}。`
    : '两个交点，对应两个不同的实数根。'+roots.map(r=>
        'x '+(Number(fmt(r))===r?'=':'≈')+' '+fmt(r)).join('，')+'。'
  return <>
    <div className="lab-switch">{examples.map(item=>
      <button key={item.name} onClick={()=>{A(item.a); H(item.h); K(item.k); M(item.m)}}>{item.name}</button>
    )}</div>
    <svg className="lab-canvas" viewBox="0 0 520 280" role="img" aria-label={`函数图像与水平线 y = ${m}。${result}`}>
    <defs><clipPath id={id}><rect width="520" height="280"/></clipPath></defs>
    {Array.from({length:21},(_,i)=>i-10).map(i=><g key={i}><path className="gridline" d={'M'+x(i)+' 0V280'}/>{i!==0&&i%2===0&&<text x={x(i)} y="159" textAnchor="middle">{i}</text>}</g>)}
    {Array.from({length:11},(_,i)=>i-5).map(i=><g key={i}><path className="gridline" d={'M0 '+y(i)+'H520'}/>{i!==0&&i%2===0&&<text x="252" y={y(i)+4} textAnchor="end">{i}</text>}</g>)}
    <path className="axis" d="M0 141H518m-7 -4 7 4-7 4M260 280V2m-4 7 4-7 4 7"/><text x="500" y="134">x</text><text x="269" y="16">y</text>
    {a!==0&&<path stroke="var(--orange)" strokeDasharray="5 5" d={'M'+x(h)+' 0V280'}/>}
    <path d={`M0 ${y(m)}H520`} stroke="var(--green)" strokeWidth="2.5" strokeDasharray="7 4"/>
    <path clipPath={'url(#'+id+')'} stroke="var(--blue)" fill="none" strokeWidth="3" d={curve}/>
    {a!==0&&<g><circle cx={x(h)} cy={y(k)} r="5" fill="var(--orange)"/><text className="label-halo" x={x(h)+9} y={y(k)-9}>({h}, {k})</text></g>}
    {roots!=='all' && roots.map(r=><circle key={r} cx={x(r)} cy={y(m)} r="6" stroke="var(--green)" strokeWidth="3" fill="var(--bg)"/>)}
    <text className="label-halo" x="8" y={y(m)-8}>y = {m}</text>
    </svg>
    <div className="lab-controls"><Slider label="系数 a" value={a} min={-3} max={3} step={0.25} change={A}/><Slider label="水平平移 h" value={h} min={-5} max={5} change={H}/><Slider label="竖直平移 k" value={k} min={-4} max={4} change={K}/>
      <Slider label="水平线 m" value={m} min={-4} max={4} change={M}/>
    </div>
    <div className="lab-result" aria-live="polite">
      <b>读交点的横坐标</b>　<FormulaText>{'$'+expression+'='+m+'$'}</FormulaText>
      <p>{result}</p>
      <p>{a===0 ? '此时 a = 0，函数值始终等于 '+k+'，只需比较它和 m 是否相等。'
        : `顶点处的${a>0?'最小':'最大'}值是 ${k}。水平线在顶点${m===k?'所在的高度':m>k?'上方':'下方'}。${m===0?'此时水平线就是 x 轴，交点的横坐标就是函数的零点。':''}`}</p>
    </div>
    <div className="lab-readout"><div><b>顶点式</b><FormulaText>{'$y='+expression+'$'}</FormulaText></div>
    <div><b>一般式</b><FormulaText>{'$y='+terms([[a,'x^2'],[-2*a*h,'x'],[a*h*h+k,'']])+'$'}</FormulaText></div>
    <div><b>图像特征</b>{a===0?'水平直线，此时为常函数':(a>0?'开口向上':'开口向下')+'，对称轴 x = '+h}</div></div>
    <details className="lab-result">
      <summary>试一试　选“开口向下”，把 m 从 1 调到 2，再调到 3。交点会怎样变化？</summary>
      <p>图像最高点是 (−2, 2)。当 m = 1 时，两个交点的横坐标为 −3 和 −1。升到 2 时，两点在顶点合为一点。升到 3 时，水平线高于整条抛物线，交点消失。</p>
      <p>再把 h 调到 1，最高点只向右移动。最高值仍是 2，所以交点个数没有变化。</p>
    </details>
  </>
}
