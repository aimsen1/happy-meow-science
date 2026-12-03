import { useState } from 'react'
import { Slider, fmt } from './Controls'
import { LabReadings } from './MeasurementLab'
import { FormulaText } from '../FormulaText'

const solids = [
  { name: '金属块甲', mass: 54, volume: 20, color: 'silver' },
  { name: '石块乙', mass: 63, volume: 25, color: 'stone' },
  { name: '金属块丙', mass: 117, volume: 15, color: 'copper' },
] as const
const liquids = [{ name: '清水', density: 1 }, { name: '比水轻的液体', density: .8 }, { name: '盐水模型', density: 1.2 }] as const
const stageNames = {
  solid: ['称干燥样品', '读量筒初值', '浸没后读数'],
  liquid: ['称杯和液体', '倒入并读量筒', '称杯和余液'],
} as const

function Cylinder({ volume, submerged, sampleColor }: { volume: number; submerged: boolean; sampleColor: string }) {
  const mark = (ml: number) => 212 - 1.52*ml
  const level = mark(volume)
  const meniscus = 'M289 '+(level-3)+'Q318 '+(level+3)+' 347 '+(level-3)
  return <g>
    <path className="instrument-glass" d="M282 48h72M286 48v159q0 9 9 9h46q9 0 9-9V48"/>
    <path className="instrument-base" d="M268 220h100v9H268z"/>
    {volume>0&&<><path className="measurement-liquid" d={meniscus+'V207q0 6-6 6h-46q-6 0-6-6z'}/>
    <path className="measurement-surface" d={meniscus}/></>}
    {submerged && <path className={'density-sample '+sampleColor} d="M304 195l4-18 13-6 17 9-3 15-13 7Z"/>}
    {Array.from({length:21},(_,i)=>i*5).map(n=><g key={n}>
      <path className="measurement-scale" d={'M351 '+mark(n)+'h'+(n%20===0?11:6)}/>
      {n%20===0&&<text x="370" y={mark(n)+5}>{n}</text>}
    </g>)}
    <text x="376" y="49">mL</text>
    {volume>0&&<path className="measurement-dash" d={'M318 '+level+'H365'}/>}
    <text className="instrument-label" x="318" y="252">量筒</text>
  </g>
}

export function DensityLab() {
  const [mode, setMode] = useState<'solid' | 'liquid'>('solid')
  const [index, setIndex] = useState(0)
  const [stage, setStage] = useState(0)
  const [initialWater, setInitialWater] = useState(40)
  const [poured, setPoured] = useState(30)
  const [showAnswer, setShowAnswer] = useState(false)
  const sample = solids[index]
  const liquid = liquids[index]
  const isSolid = mode === 'solid'
  const cupMass = 42
  const before = isSolid ? sample.mass : cupMass + 65*liquid.density
  const remainder = cupMass + (65-poured)*liquid.density
  const measuredMass = isSolid ? sample.mass : before - remainder
  const volume = isSolid ? sample.volume : poured
  const water = isSolid ? initialWater + (stage===2 ? volume : 0) : stage===0 ? 0 : poured
  const cupLevel = 128 - 42*(stage===0 ? 65 : 65-poured)/65
  const cupLeft = 88+(cupLevel-62)*9/69
  const cupRight = 162-(cupLevel-62)*8/69
  const screenMass = isSolid ? stage===0 ? before : 0 : stage===0 ? before : stage===2 ? remainder : 0
  const phase = stageNames[mode][stage]
  const shown = isSolid ? [fmt(before)+' g', stage>=1?initialWater+' mL':'待记录', stage===2?water+' mL':'待记录']
    : [fmt(before)+' g', stage>=1?poured+' mL':'待记录', stage===2?fmt(remainder)+' g':'待记录']
  function reset() { setStage(0); setShowAnswer(false) }
  function switchMode(next: 'solid' | 'liquid') {
    setMode(next); setIndex(0); reset()
  }
  return <div className="measurement-lab">
    <div className="volume-actions measurement-toolbar" role="group" aria-label="测量对象类型">
      <button className="btn-outline" aria-pressed={isSolid} onClick={()=>switchMode('solid')}>测不规则固体</button>
      <button className="btn-outline" aria-pressed={!isSolid} onClick={()=>switchMode('liquid')}>测液体</button>
    </div>
    <div className="measurement-layout">
      <svg className="measurement-scene" viewBox="0 0 430 270" role="img" aria-label={'电子天平和量筒，当前步骤为'+phase}>
        <rect className="instrument-bench" x="12" y="231" width="406" height="31" rx="7"/>
        <path className="instrument-base" d="M36 160h177l10 52-10 12H36l-10-12Z"/>
        <rect className="instrument-tray" x="45" y="132" width="158" height="12" rx="4"/>
        <rect className="instrument-tray" x="68" y="144" width="112" height="16" rx="4"/>
        <rect className="instrument-screen" x="59" y="176" width="129" height="29" rx="6"/>
        <text className="instrument-number" x="123" y="196">{fmt(screenMass)} g</text>
        <text className="instrument-label" x="126" y="252">电子天平</text>
        {isSolid && stage<2 && <path className={'density-sample '+sample.color}
          transform={stage===1?'translate(194 -89)':undefined} d="M94 131l10-28 30-10 23 17-8 21Z"/>}
        {!isSolid && <g transform={stage===1?'translate(110 -44) rotate(24 121 128)':undefined}>
          <path className="instrument-glass" d="M85 62h80l-8 69H94Z"/>
          <path className="measurement-liquid" d={'M'+cupLeft+' '+cupLevel+'H'+cupRight+'L153 128H97Z'}/>
        </g>}
        <Cylinder volume={water} submerged={isSolid&&stage===2} sampleColor={sample.color}/>
      </svg>
      <div className="measurement-controls">
        <label className="measurement-label">选择样品 <select value={index} onChange={e=>{setIndex(Number(e.target.value));reset()}}>
          {(isSolid?solids:liquids).map(({name},i)=><option value={i} key={name}>{name}</option>)}
        </select></label>
        {isSolid
          ? <Slider label="量筒起始水量" value={initialWater} min={20} max={65} step={5} unit="mL" change={value=>{setInitialWater(value);reset()}}/>
          : <Slider label="本次倒出的体积" value={poured} min={15} max={55} step={5} unit="mL" change={value=>{setPoured(value);reset()}}/>}
        <ol className="measurement-steps">{stageNames[mode].map((name,i)=><li key={name}>
          <button className={i===stage?'btn-fill':'btn-outline'} aria-current={i===stage?'step':undefined}
            disabled={i>stage+1} onClick={()=>{setStage(i);setShowAnswer(false)}}>{i+1}. {name}</button>
        </li>)}</ol>
        <button type="button" className="btn-outline" onClick={reset}>复位测量</button>
      </div>
    </div>
    <LabReadings entries={stageNames[mode].map((name,i)=>[name,shown[i]])}/>
    {stage===2 && <div className="measurement-task">
      <p>{isSolid?'用两次量筒读数的差求体积，再计算密度。':'倒出前后的质量差，是量筒里这一份液体的质量。试算它的密度。'}</p>
      <button className="btn-outline" aria-expanded={showAnswer} onClick={()=>setShowAnswer(open=>!open)}>{showAnswer?'收起计算':'核对计算'}</button>
      {showAnswer && <p><FormulaText>{'质量为 '+fmt(measuredMass)+' g，体积为 '+volume+' cm³。$\\rho=m/V$，密度约为 '+fmt(measuredMass/volume)+' g/cm³。'}</FormulaText></p>}
    </div>}
    <p className="problem-lab-note">教学模型忽略仪器误差。固体不吸水、没有气泡且完全浸没。液体实验用质量差把留在杯中的液体排除。</p>
  </div>
}
