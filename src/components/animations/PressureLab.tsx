import { useState, type PointerEvent } from 'react'
import { clamp, fmt, pointerPosition, Slider } from './Controls'
import { LabLog, LabReadings } from './MeasurementLab'
import { FormulaText } from '../FormulaText'

const liquids = [
  { label: '油的模型', density: 800 },
  { label: '水', density: 1000 },
  { label: '盐水模型', density: 1200 },
] as const
const directions = ['朝上', '侧向', '朝下'] as const
const surface = 66

export function hydrostaticReading(density: number, depthCm: number) {
  const pressure = Math.round(density * 10 * depthCm/100)
  return { pressure, difference: pressure/100 }
}

export function PressureLab() {
  const [liquid, setLiquid] = useState(1)
  const [direction, setDirection] = useState(1)
  const [depth, setDepth] = useState(8)
  const [log, setLog] = useState<string[][]>([])
  const [notice, setNotice] = useState('')
  const { label, density } = liquids[liquid]
  const { pressure, difference } = hydrostaticReading(density, depth)
  const probeY = surface + 6*depth
  const xLeft = 297
  const xRight = 366
  const left = 139 + 4.1*difference/2
  const right = 139 - 4.1*difference/2
  const tube = 'M'+xLeft+' 50V211q0 15 15 15h39q15 0 15-15V47'
  const contents = 'M'+xLeft+' '+left+'V211q0 15 15 15h39q15 0 15-15V'+right

  function drag(event: PointerEvent<SVGRectElement>) {
    setDepth(clamp(Math.round((pointerPosition(event).y-surface)/6), 0, 24))
  }
  function record() {
    const row = [label, depth+' cm', directions[direction], fmt(difference)+' cm', pressure+' Pa']
    if (log.some(item=>item.every((value,i)=>value===row[i]))) {
      setNotice('这一组读数已经记录，可改变一个实验条件再比较。')
      return
    }
    setLog(rows=>[row,...rows].slice(0,8))
    setNotice('已记录'+label+'在 '+depth+' cm 深处的读数。')
  }

  return <div className="measurement-lab">
    <div className="measurement-layout">
      <svg className="measurement-scene" viewBox="0 0 430 273" role="img" aria-label="液槽、可移动的薄膜探头和 U 形管，两柱液面高度差跟随压强">
        <rect className="instrument-bench" x="12" y="237" width="406" height="27" rx="7"/>
        <path className="instrument-glass" d="M43 48v171q0 10 10 10h146q10 0 10-10V48"/>
        <path className={'measurement-liquid liquid-'+liquid} d={'M46 '+surface+'h160V218q0 8-8 8H54q-8 0-8-8Z'}/>
        <path className="measurement-surface" d={'M46 '+surface+'h160'}/>
        {[0,6,12,18,24].map(n=><g key={n}>
          <path className="measurement-scale" d={'M35 '+(surface+6*n)+'h9'}/>
          <text className="scale-label" x="30" y={surface+6*n+5} textAnchor="end">{n}</text>
        </g>)}
        <text className="scale-label" x="42" y="42">深度 / cm</text>
        <path className="measurement-dash" d={'M46 '+probeY+'H186'}/>
        <path className="instrument-tube" d={'M126 '+probeY+'V41q0-12 13-12h145q13 0 13 13v10'}/>
        <g transform={'translate(126 '+probeY+') rotate('+((direction-1)*90)+')'}>
          <rect className="instrument-tray" x="-15" y="-11" width="27" height="22" rx="6"/>
          <path className="probe-membrane" d="M12-11q7 11 0 22"/>
        </g>
        <path className="u-tube-outer" d={tube}/><path className="u-tube-inner" d={tube}/>
        <path className="u-tube-fluid" d={contents}/>
        <path className="measurement-dash" d={'M280 '+left+'H386M280 '+right+'H386'}/>
        <path className="measurement-difference" d={'M394 '+right+'h7v'+(left-right)+'h-7'}/>
        <text className="instrument-label" x="332" y="257">U 形管压强计</text>
        <text className="instrument-label" x="119" y="257">液槽与探头</text>
        <rect className="measurement-drag" fill="transparent" x="83" y="57" width="86" height="165"
          onPointerDown={event=>{event.currentTarget.setPointerCapture?.(event.pointerId);drag(event)}}
          onPointerMove={event=>{if(event.currentTarget.hasPointerCapture?.(event.pointerId)) drag(event)}}/>
      </svg>
      <div className="measurement-controls">
        <label className="measurement-label">槽内液体 <select value={liquid} onChange={e=>setLiquid(Number(e.target.value))}>
          {liquids.map(({label,density},i)=><option key={label} value={i}>{label}（{density} kg/m³）</option>)}
        </select></label>
        <Slider label="探头深度" value={depth} min={0} max={24} unit="cm" change={setDepth}/>
        <label className="measurement-label">薄膜朝向 <select value={direction} onChange={e=>setDirection(Number(e.target.value))}>
          {directions.map((value,i)=><option value={i} key={value}>{value}</option>)}
        </select></label>
        <div className="volume-actions measurement-toolbar">
          <button className="btn-fill" onClick={record}>记录一组读数</button>
          <button className="btn-outline" disabled={!log.length} onClick={()=>{setLog([]);setNotice('已清空读数。')}}>清空记录</button>
        </div>
        <p className="measurement-status" role="status">{notice}</p>
      </div>
    </div>
    <LabReadings entries={[
      ['探头深度',depth+' cm'], ['两柱液面高度差',fmt(difference)+' cm'], ['液体产生的压强',pressure+' Pa'],
    ]}/>
    <LabLog id="pressure-lab" caption="最近 8 组对照读数" headers={['液体','深度','朝向','高度差','压强']} rows={log}/>
    <p className="problem-lab-note"><FormulaText>{'拖动探头或使用滑块，每次只改一个条件。示意装置用水作为压强计液体，取 $g=10$ N/kg，显示的是液体对同一位置额外产生的压强。'}</FormulaText></p>
  </div>
}
