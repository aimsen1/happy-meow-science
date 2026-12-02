import { useCallback, useMemo, useRef, useState } from 'react'
import { Dices } from 'lucide-react'
import { fmt, Slider } from './Controls'
import { DiceStage, type PendingRoll } from './DiceStage'
import { randomDie, type DiceToss, type DieFace } from './diceMotion'
import './diceLab.css'

const maxTrials=2000
const faces=[1,2,3,4,5,6] as const
type Round = { outcomes: DieFace[]; pending: (PendingRoll&{batch:DieFace[]})|null; landed: DiceToss|null }
const emptyRound:Round={outcomes:[],pending:null,landed:null}
const percent=(p:number)=>fmt(p*100)+'%'

function FrequencyPlot({outcomes, favorable}:{outcomes:readonly DieFace[];favorable:number}) {
  const count=outcomes.length
  const range=Math.max(20,Math.ceil(count/20)*20)
  const x=(n:number)=>45+420*n/range
  const y=(p:number)=>154-124*p
  const stride=Math.max(1,Math.floor(count/220))
  let hits=0
  const trace=outcomes.flatMap((face,i)=>{
    if (face<=favorable) hits++
    return (i%stride===0||i===count-1)?[x(i+1)+','+y(hits/(i+1))]:[]
  }).join(' ')
  return <svg className="dice-plot" viewBox="0 0 490 196" role="img" aria-label="累计试验次数与成功频率的折线，含理论概率参考线">
    {[0,.25,.5,.75,1].map(n=><g key={n}>
      <text x="38" y={y(n)+4} textAnchor="end">{percent(n)}</text><path className="gridline" d={'M45 '+y(n)+'H465'}/>
    </g>)}
    <path d="M45 25V154H465" className="axis"/>
    <path d={'M45 '+y(favorable/6)+'H465'} className="dice-probability-line"/>
    {count>0&&<><polyline points={trace} className="dice-frequency-line"/>
      <circle cx={x(count)} cy={y(hits/count)} r="4" className="dice-frequency-dot"/></>}
    {[0,range/2,range].map(n=><text key={n} x={x(n)} y="171" textAnchor="middle">{n}</text>)}
    <text x="253" y="190" textAnchor="middle">累计试验次数</text>
  </svg>
}

export function FrequencyLab() {
  const [favorable,setFavorable]=useState(3)
  const [round,setRound]=useState(emptyRound)
  const serial=useRef(0)
  const {outcomes,pending,landed}=round
  const count=outcomes.length
  const distribution=useMemo(()=>{
    const counts=Array<number>(6).fill(0)
    for (const face of outcomes) counts[face-1]++
    return counts
  },[outcomes])
  const hits=distribution.slice(0,favorable).reduce((sum,n)=>sum+n,0)
  const peak=Math.max(1,...distribution)
  const settle=useCallback((id:number)=>{
    setRound(current=>{
      if (current.pending?.id!==id) return current
      const {face,yaw,turns,drift,batch}=current.pending
      return {outcomes:[...current.outcomes,...batch],pending:null,landed:{face,yaw,turns,drift}}
    })
  },[])

  function toss(size:number) {
    const available=Math.min(maxTrials-count,size)
    if (pending||available<=0) return
    const batch=Array.from({length:available},randomDie)
    const roll={batch,face:batch[batch.length-1],id:++serial.current,
      yaw:(Math.random()-.5)*2.3,turns:2.3+Math.random()*.8,drift:(Math.random()-.5)*22}
    setRound(current=>({...current,pending:roll}))
  }

  return <div className="dice-lab">
    <div className="dice-main">
      <div className="dice-stage-card">
        <DiceStage roll={pending} landed={landed} settle={settle}/>
        <div className="dice-actions volume-actions">
          <button type="button" className="btn-fill" disabled={!!pending||count>=maxTrials} onClick={()=>toss(1)}>
            <Dices size={18} aria-hidden="true"/>掷 1 次
          </button>
          {[20,100].map(n=><button type="button" className="btn-outline" key={n} disabled={!!pending||count>=maxTrials}
            onClick={()=>toss(n)}>掷 {n} 次</button>)}
          <button type="button" className="btn-outline" disabled={count===0&&!pending} onClick={()=>setRound(emptyRound)}>清空记录</button>
        </div>
        <p className="dice-status" role="status">{pending?'骰子滚动中，落定后记录本批 '+pending.batch.length+' 次。'
          :landed?'最后一掷 '+landed.face+' 点 · '+(landed.face<=favorable?'成功':'未成功'):'点击掷骰按钮开始。'}</p>
      </div>
      <div className="dice-controls">
        <Slider label="有利面个数" min={1} max={5} value={favorable} change={value=>{setFavorable(value);setRound(emptyRound)}}/>
        <p className="dice-rule">1 到 {favorable} 点算成功。改变条件会开始新一轮。</p>
        <dl className="dice-metrics">
          <div><dt>理论概率</dt><dd>{favorable}/6 <small>≈ {percent(favorable/6)}</small></dd></div>
          <div><dt>试验频率</dt><dd>{count?percent(hits/count):'—'}<small>{hits} / {count} 次</small></dd></div>
        </dl>
        <p className="lab-note">批量试验演示最后一掷，每次结果都独立抽样。</p>
      </div>
    </div>
    <div className="dice-observations">
      <section className="dice-chart-card" aria-label="频率变化">
        <h3>频率变化</h3>
        <FrequencyPlot outcomes={outcomes} favorable={favorable}/>
        <p className="dice-key"><span><i/>试验频率</span><span><i/>理论概率</span></p>
      </section>
      <section className="dice-chart-card" aria-label="六面频数">
        <h3>六面频数</h3>
        <div className="dice-counts" role="list">
          {faces.map(face=><div key={face} role="listitem" className={face<=favorable?'favorable':undefined}>
            <span>{face} 点</span><span className="dice-bar"><i style={{width:distribution[face-1]/peak*100+'%'}}/></span><b>{distribution[face-1]}</b>
          </div>)}
        </div>
        {count>0&&<p className="dice-recent">最近 {Math.min(6,count)} 掷　{outcomes.slice(-6).join(' · ')}</p>}
      </section>
    </div>
    <p className="problem-lab-note">先掷几次，再比较百次试验。次数较多时，频率常在理论概率附近波动。每轮最多 {maxTrials} 次。</p>
  </div>
}
