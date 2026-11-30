import { useState } from 'react'
import { fmt,Slider } from './Controls'

export function RightTriangle() {
  const [angle,setAngle]=useState(30),[hyp,setHyp]=useState(10)
  const radians=angle*Math.PI/180
  const rise=hyp*Math.sin(radians),run=hyp*Math.cos(radians)
  const unit=10, originX=98, originY=231
  const cornerX=originX+run*unit,top=originY-rise*unit
  const arcX=originX+37*Math.cos(radians),arcY=originY-37*Math.sin(radians)
  return <>
    <svg className="lab-canvas" viewBox="0 0 440 274" role="img" aria-label="可调角度和斜边长度的直角三角形">
      <path d={'M'+originX+' '+originY+'H'+cornerX+'V'+top+'Z'} fill="var(--wash)" stroke="var(--blue)" strokeWidth="2"/>
      <path d={'M'+(cornerX-12)+' '+originY+'v-12h12'} className="axis"/>
      <path d={'M'+(originX+37)+' '+originY+'A37 37 0 0 0 '+arcX+' '+arcY} fill="none" stroke="var(--orange)" strokeWidth="2"/>
      <text x={originX+43*Math.cos(radians/2)} y={originY-43*Math.sin(radians/2)+4}>{angle}°</text>
      <text x={originX+run*unit/2} y="258" textAnchor="middle">{'邻边 '+fmt(run)}</text>
      <text x={cornerX+12} y={top+rise*unit/2}>{'对边 '+fmt(rise)}</text>
      <text x={originX+run*unit/2-35} y={top+rise*unit/2-16} textAnchor="middle">{'斜边 '+hyp}</text>
    </svg>
    <div className="lab-controls"><Slider label="参考锐角 A" min={15} max={75} value={angle} unit="°" change={setAngle}/>
      <Slider label="斜边长" min={8} max={19} value={hyp} change={setHyp}/></div>
    <div className="lab-readout"><div><b>sin A · 对边 / 斜边</b>{fmt(rise/hyp)}</div><div><b>cos A · 邻边 / 斜边</b>{fmt(run/hyp)}</div>
      <div><b>tan A · 对边 / 邻边</b>{fmt(rise/run)}</div></div>
    <p className="problem-lab-note">固定角度，只改斜边，观察三条边怎样按同一倍数改变，再看三个比值怎样变化。图中读数四舍五入到两位小数。</p>
  </>
}
