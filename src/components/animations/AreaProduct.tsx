import { useState } from 'react'
import { Slider } from './Controls'
import { FormulaText } from '../FormulaText'

export function AreaProduct() {
  const [a,setA]=useState(4),[b,setB]=useState(2),[c,setC]=useState(3),[d,setD]=useState(1)
  const [square,setSquare]=useState(true)
  const [selected,select]=useState<number|null>(null)
  const heightParts = square ? [a,b] : [c,d]
  const widthParts = [a,b]
  const unit=Math.min(352/(a+b),185/(heightParts[0]+heightParts[1]))
  const left=250-(a+b)*unit/2,top=148-(heightParts[0]+heightParts[1])*unit/2
  const labels=square?['a²','ab','ab','b²']:['ac','bc','ad','bd']
  const colors=['#a0cfec','#f4c58c','#f5da96','#b9ddb5']
  const cells=heightParts.flatMap((row,i)=>widthParts.map((column,j)=>({
    area:row*column,x:left+(j?a*unit:0),y:top+(i?heightParts[0]*unit:0),width:column*unit,height:row*unit,
  })))
  return <>
    <div className="lab-switch" role="group" aria-label="面积模型">
      <button aria-pressed={square} onClick={()=>{setSquare(true);select(null)}}>完全平方</button>
      <button aria-pressed={!square} onClick={()=>{setSquare(false);select(null)}}>一般乘积</button>
    </div>
    <svg className="lab-canvas" viewBox="0 0 500 275" role="img" aria-label="乘法分配律对应的四块矩形面积">
      {cells.map(({area,x,y,width,height},i)=><g key={i} opacity={selected===null||selected===i?1:.38}>
        <rect x={x} y={y} width={width} height={height} fill={colors[i]} stroke="#345066" strokeWidth={selected===i?3:1.5}/>
        <text className="area-tile-label" x={x+width/2} y={y+height/2} textAnchor="middle" dominantBaseline="central">{area}</text>
      </g>)}
      {widthParts.map((v,i)=><text key={i} x={left+(i?a*unit:0)+v*unit/2} y={top-10} textAnchor="middle">{v}</text>)}
      {heightParts.map((v,i)=><text key={i} x={left-13} y={top+(i?heightParts[0]*unit:0)+v*unit/2+4} textAnchor="middle">{v}</text>)}
    </svg>
    <div className="lab-controls">
      <Slider label="横边第一段 a" min={1} max={8} value={a} change={setA}/><Slider label="横边第二段 b" min={1} max={8} value={b} change={setB}/>
      {!square && <><Slider label="竖边第一段 c" min={1} max={8} value={c} change={setC}/><Slider label="竖边第二段 d" min={1} max={8} value={d} change={setD}/></>}
    </div>
    <div className="lab-switch area-blocks" role="group" aria-label="高亮对应面积块">{cells.map((cell,i)=><button key={i} aria-pressed={selected===i}
      onClick={()=>select(selected===i?null:i)}>第 {i+1} 块 · {labels[i]} = {cell.area}</button>)}</div>
    <div className="lab-result"><FormulaText>{square?'$(a+b)^2=a^2+2ab+b^2$':'$(a+b)(c+d)=ac+ad+bc+bd$'}</FormulaText>
      <p>{'整块 = '+cells.map(cell=>cell.area).join(' + ')+' = '+cells.reduce((sum,cell)=>sum+cell.area,0)+'。'}
      {square?' 两块 ab 面积相同，所以中间项是 2ab。':' 横竖每一段都要配对，展开时才能保留四项。'}</p></div>
  </>
}
