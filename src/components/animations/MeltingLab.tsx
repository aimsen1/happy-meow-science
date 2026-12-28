import { useState } from 'react'
import { FormulaText } from '../FormulaText'
import { fmt, Playback, Slider, useTimeline } from './Controls'
import { LabLog, LabReadings } from './MeasurementLab'

const duration = 18
const materials = { ice: '冰（晶体）', model: '非晶体模型' } as const
type Material = keyof typeof materials
const x = (minute: number) => 58 + minute*18.5
const y = (temperature: number) => 195 - (temperature+15)*2.65

export function thermalReading(material: Material, minute: number, power: number) {
  const t = minute*power/80
  if (t < 4) return { temperature: -12+3*t, phase: '固态升温', fraction: 0 }
  if (material==='ice') {
    if (t < 8) return { temperature: 0, phase: '固液共存', fraction: (t-4)/4 }
    return { temperature: 2*(t-8), phase: '液态升温', fraction: 1 }
  }
  if (t < 10) return { temperature: t-4, phase: '逐渐软化', fraction: (t-4)/6 }
  return { temperature: 6+2*(t-10), phase: '液态升温', fraction: 1 }
}

function curve(material: Material, power: number, minute: number) {
  const corners = [0,4*80/power,(material==='ice'?8:10)*80/power,minute].filter(t=>t<=minute)
  return corners.map(t=>x(t)+','+y(thermalReading(material,t,power).temperature)).join(' ')
}

export function MeltingLab() {
  const time = useTimeline(12500)
  const [material, setMaterial] = useState<Material>('ice')
  const [power, setPower] = useState(80)
  const [reference, setReference] = useState<{ material: Material; power: number; minute: number }>()
  const [log, setLog] = useState<string[][]>([])
  const minute = time.progress*duration
  const { temperature, phase, fraction } = thermalReading(material,minute,power)
  const liquidTop = 154 - fraction*40
  const thermostat = 146 - (temperature+15)*1.57
  const maxScale = 45

  function record() {
    const row = [materials[material],power+' W',fmt(minute)+' min',fmt(temperature)+' ℃',phase]
    setLog(rows=>[row,...rows.filter(saved=>saved.join('|')!==row.join('|'))].slice(0,8))
  }

  return <div className="measurement-lab">
    <div className="measurement-toolbar volume-actions">
      <button className="btn-outline" aria-pressed={material==='ice'} onClick={()=>{setMaterial('ice'); time.seek(0)}}>冰（晶体）</button>
      <button className="btn-outline" aria-pressed={material==='model'} onClick={()=>{setMaterial('model');time.seek(0)}}>非晶体模型</button>
    </div>
    <div className="measurement-dual-scene">
      <svg className="measurement-scene melting-vessel" viewBox="0 0 290 248" role="img" aria-label={'加热装置和温度计，样品状态为'+phase}>
        <rect className="instrument-bench" x="13" y="218" width="264" height="22" rx="6"/>
        <path className="instrument-glass" d="M61 54v104q0 8 8 8h104q8 0 8-8V54m-124 0h128"/>
        {fraction>0&&<path className="measurement-liquid" d={'M65 '+liquidTop+'h112V158q0 4-4 4H69q-4 0-4-4Z'}/>}
        {[0,1,2].map(i=><rect key={i} className="melting-fragment" x={77+i*31} y="127"
          width={27*(1-fraction)} height={28*(1-fraction)} rx={material==='ice'?4:10} opacity={1-fraction*.4}/>)}
        <path className="instrument-tube" d="M122 35v111"/>
        <circle className="probe-tip" cx="122" cy="150" r="5"/>
        <path className="measurement-dash" d="M131 38h47l15 16"/>
        <path className="instrument-base" d="M68 173h104l14 35H54Z"/>
        <path className="heater-coil" d="M73 182h95l-6 8H82l6 8h69" style={{opacity:time.playing?.95:.36}}/>
        <path className="instrument-glass" d="M198 44q12-16 24 0v104q12 10 9 21a19 19 0 1 1-33-17Z"/>
        <path className="thermometer-column" d={'M210 162V'+thermostat}/><circle className="thermometer-bulb" cx="210" cy="166" r="10"/>
        {[0,20,40].map(value=><g key={value}><path className="measurement-scale" d={'M224 '+(146-(value+15)*1.57)+'h8'}/>
          <text className="scale-label" x="237" y={151-(value+15)*1.57}>{value}</text></g>)}
        <text className="instrument-label" x="215" y="207">{fmt(temperature)} ℃</text>
        <text className="instrument-label" x="122" y="232">恒定功率加热</text>
      </svg>
      <svg className="measurement-scene melting-chart" viewBox="0 0 430 248" role="img" aria-label="温度随加热时间的变化图，当前曲线实线，对照曲线虚线">
        <path className="measurement-scale" d="M58 30v165h341"/>
        <text x="61" y="22">温度 / ℃</text>
        {[-15,0,15,30,maxScale].map(value=><g key={value}>
          <path className={value===0?'measurement-dash':'chart-grid'} d={'M58 '+y(value)+'H391'}/>
          <text x="47" y={y(value)+5} textAnchor="end">{value}</text>
        </g>)}
        {[0,3,6,9,12,15,18].map(value=><g key={value}><path className="chart-grid" d={'M'+x(value)+' 36v159'}/>
          <text x={x(value)} y="213" textAnchor="middle">{value}</text></g>)}
        {reference&&<polyline className="chart-reference" points={curve(reference.material,reference.power,reference.minute)}/>}
        <polyline className="chart-current" points={curve(material,power,minute)}/>
        <path className="measurement-dash" d={'M'+x(minute)+' '+y(temperature)+'V195'}/>
        <circle className="chart-point" cx={x(minute)} cy={y(temperature)} r="5.5"/>
        <text x="311" y="236">加热时间 / min</text>
      </svg>
    </div>
    {reference&&<p className="measurement-reference">虚线对照：{materials[reference.material]} · {reference.power} W</p>}
    <Slider label="加热功率" value={power} min={60} max={120} step={20} unit="W" change={value=>{setPower(value);time.seek(0)}}/>
    <Playback time={time} label="加热进度"/>
    <LabReadings entries={[
      ['加热时间',fmt(minute)+' min'], ['样品温度',fmt(temperature)+' ℃'], ['当前状态',phase],
    ]}/>
    <div className="volume-actions measurement-toolbar">
      <button className="btn-fill" onClick={record}>记录当前温度</button>
      <button className="btn-outline" disabled={minute<=0} onClick={()=>setReference({material,power,minute})}>保存虚线对照</button>
      <button className="btn-outline" disabled={!log.length&&!reference} onClick={()=>{setLog([]);setReference(undefined)}}>清除对照和记录</button>
    </div>
    <LabLog id="melting-lab" caption="最近 8 次温度记录" headers={['样品','功率','时间','温度','状态']} rows={log}/>
    <p className="problem-lab-note"><FormulaText>{'晶体模型中，温度在 $0\\,{}^\\circ\\mathrm C$ 附近保持不变时，冰仍在吸热并减少。保存完整曲线，再换另一个样品使用相同功率，比较软化阶段的图像。曲线和功率为教学模型。'}</FormulaText></p>
  </div>
}
