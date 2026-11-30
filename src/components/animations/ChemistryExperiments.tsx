import { useState } from 'react'
import { fmt, Playback, Slider, useTimeline } from './Controls'

const samples = [
  { title:'食醋', pH:3 }, { title:'柠檬汁', pH:2 }, { title:'清水（模型）', pH:7 }, { title:'小苏打水', pH:8 },
]
const indicatorColors = [
  { max:3, hex:'#be3c69', label:'玫红' }, { max:5, hex:'#a44c9e', label:'紫红' },
  { max:7, hex:'#6f5ab3', label:'紫色' }, { max:9, hex:'#427aaa', label:'蓝色' },
  { max:11, hex:'#318668', label:'蓝绿色' }, { max:14, hex:'#a38d38', label:'黄绿色' },
]
export function IndicatorLab() {
  const [pH,setPH] = useState(7)
  const swatch = indicatorColors.find(item=>pH<=item.max)!
  const property = pH===7?'中性':pH<7?'酸性':'碱性'
  return <>
    <div className="lab-controls">
      <Slider label="模拟溶液 pH" min={1} max={14} value={pH} change={setPH}/>
    </div>
    <div className="volume-actions">{samples.map(sample=><button type="button" key={sample.title} className="btn-outline" onClick={()=>setPH(sample.pH)}>{sample.title}</button>)}</div>
    <svg className="lab-canvas" viewBox="0 0 500 235" role="img" aria-label="紫甘蓝指示剂模拟比色">
      <path d="M177 47v125q0 17 17 17h112q17 0 17-17V47" fill="none" stroke="var(--ink)" strokeWidth="3"/>
      <path d="M178 93h144v79q0 16-16 16H194q-16 0-16-16Z" fill={swatch.hex}/>
      <text x="250" y="32" textAnchor="middle">试样 + 紫甘蓝指示剂</text>
      <text x="250" y="217" textAnchor="middle">{property} · {swatch.label}</text>
      <path d="M198 70v104" stroke="white" strokeWidth="4" opacity=".6"/>
    </svg>
    <div className="lab-readout"><div><b>示意 pH</b>{pH}</div><div><b>溶液酸碱性</b>{property}</div><div><b>指示剂近似颜色</b>{swatch.label}</div></div>
    <p className="problem-lab-note">用 pH 7 的试样作参照。示例都是模型值，配方、浓度和光线会影响真实样品的颜色。</p>
  </>
}

const dyes = {
  rose:{color:'#b44472',travel:.71,name:'玫红'}, blue:{color:'#3e81bc',travel:.42,name:'蓝色'},
  gold:{color:'#be8d2c',travel:.87,name:'黄色'}, teal:{color:'#258c78',travel:.25,name:'青绿'},
} as const
type Dye = keyof typeof dyes
const known: { name: string; dyes: Dye[] }[] = [
  {name:'墨水甲',dyes:['rose','blue','gold']}, {name:'墨水乙',dyes:['rose','teal','gold']},
  {name:'墨水丙',dyes:['blue','teal']},
]
export function ChromatographyLab() {
  const time = useTimeline(5000)
  const [sample,setSample] = useState(1)
  const distance = 126*time.progress
  const lanes = [...known,{name:'未知样品',dyes:known[sample].dyes}]
  return <>
    <div className="lab-controls">
      <label className="lab-slider"><span>选择未知样品</span><select aria-label="选择未知样品" value={sample} onChange={e=>{setSample(Number(e.target.value));time.seek(0)}}>
        {known.map((item,i)=><option key={item.name} value={i}>{'样品 '+(i+1)}</option>)}
      </select></label>
      <Playback time={time} label="展开进度"/>
    </div>
    <svg className="lab-canvas" viewBox="0 0 500 274" role="img" aria-label="三种已知墨水和一种未知样品的纸层析轨迹">
      <rect x="55" y="23" width="382" height="202" fill="var(--surface)" stroke="var(--muted)" rx="5"/>
      <path className="axis" d="M56 194h380"/>
      <path d={'M56 '+(194-distance)+'h380'} stroke="var(--green)" strokeDasharray="6 5"/>
      {lanes.map((lane,i)=>{
        const x=108+90*i
        return <g key={lane.name}>
          <text x={x} y="247" textAnchor="middle">{lane.name}</text>
          {time.progress<.05?<circle cx={x} cy="194" r="8" fill="#253445"/>:lane.dyes.map(key=>{
            const dye=dyes[key]
            return <g key={key}><ellipse cx={x} cy={194-distance*dye.travel} rx="13" ry="5.5" fill={dye.color}/>
              {time.progress>=.8 && <text className="label-halo" x={x+17} y={198-distance*dye.travel}>{dye.name}</text>}</g>
          })}
        </g>
      })}
      <text x="433" y="216" textAnchor="end">起始线</text>
    </svg>
    <div className="lab-readout"><div><b>溶剂前沿移动距离（模型）</b>{fmt(distance/14)} cm</div>
      <div><b>观察任务</b>找出色带位置与未知样品相同的一列</div></div>
    <details className="guided-example"><summary>核对样品</summary>
      <p>{'模型中该样品对应'+known[sample].name+'。比较各条色带的位置与数量，两项都吻合。真实样品仍可能有同迁移成分。'}</p></details>
  </>
}

export function DilutionLab() {
  const [solute,setSolute] = useState(12)
  const [water,setWater] = useState(48)
  const [added,setAdded] = useState(0)
  const initial = solute + water
  const total = initial + added
  const percent = 100*solute/total
  const scale = .65
  function glass(x: number, water: number) {
    return <g>
      <path d={'M'+x+' 55v156h126V55'} fill="none" stroke="var(--ink)" strokeWidth="3"/>
      <rect x={x+1} y={210-(water+solute)*scale} width="124" height={(water+solute)*scale} fill="var(--blue)" opacity=".26"/>
      <rect x={x+1} y={210-solute*scale} width="124" height={solute*scale} fill="var(--orange)"/>
    </g>
  }
  return <>
    <div className="lab-controls">
      <Slider label="初始溶质" min={2} max={15} value={solute} unit="g" change={setSolute}/>
      <Slider label="初始用水" min={48} max={100} value={water} unit="g" change={setWater}/>
      <Slider label="加水量" min={0} max={100} value={added} unit="g" change={setAdded}/>
    </div>
    <svg className="lab-canvas" viewBox="0 0 500 258" role="img" aria-label="用两个总质量柱对比稀释前后溶质量相同">
      {glass(63,water)}{glass(311,water+added)}
      <text x="125" y="238" textAnchor="middle">稀释前</text><text x="377" y="238" textAnchor="middle">稀释后</text>
      <text x="250" y="128" textAnchor="middle">+ {added} g 水</text>
      <path d="M205 150h90m-10-5 10 5-10 5" fill="none" stroke="var(--ink)" strokeWidth="2"/>
    </svg>
    <div className="lab-readout"><div><b>两杯的溶质质量</b>{solute} g</div><div><b>稀释前</b>{initial} g · {fmt(100*solute/initial)}%</div>
      <div><b>稀释后</b>{total} g · {fmt(percent)}%</div></div>
    <p className="problem-lab-note">橙色区间表示溶质的质量账，表示已均匀溶解在溶液里的盐量。试把默认的 20% 盐水调到 10%。</p>
  </>
}
