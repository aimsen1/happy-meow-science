import { useState } from 'react'
import { fmt,Slider } from './Controls'

const maxTrials=2000
export function FrequencyLab() {
  const [faces,setFaces]=useState(3)
  const [trials,setTrials]=useState<number[]>([])
  const probability=faces/6
  const count=trials.length
  const hits=trials.at(-1) ?? 0
  const rate=count?hits/count:null
  const x=(n:number)=>42+425*n/Math.max(40,count)
  const y=(p:number)=>168-138*p
  const stride=Math.max(1,Math.floor(count/240))
  const trace=trials.flatMap((total,i)=>(i%stride===0||i===count-1)?[x(i+1)+','+y(total/(i+1))]:[]).join(' ')
  function toss(batch:number) {
    const dice = Array.from({ length: batch }, () => Math.floor(Math.random()*6)+1)
    setTrials(current=>{
      const next=current.slice()
      let total=next.at(-1)??0
      const size=Math.min(maxTrials-next.length,batch)
      for(let i=0;i<size;i++){
        if(dice[i]<=faces)total++
        next.push(total)
      }
      return next
    })
  }
  return <>
    <Slider label="有利面个数" min={1} max={5} value={faces} change={value=>{setFaces(value);setTrials([])}}/>
    <p className="problem-lab-note">{'掷一枚公平六面骰，点数不超过 '+faces+' 就算成功。更改条件会清空本轮记录。'}</p>
    <div className="volume-actions probability-history">
      {[1,20,100].map(n=><button key={n} className="btn-outline" disabled={count>=maxTrials} onClick={()=>toss(n)}>掷 {n} 次</button>)}
      <button className="btn-outline" onClick={()=>setTrials([])}>清空记录</button>
    </div>
    <svg className="lab-canvas probability-history" viewBox="0 0 500 220" role="img" aria-label="累计试验次数与成功频率的折线，含理论概率参考线">
      <path d="M41 26V168H474" className="axis"/>
      {[0,.25,.5,.75,1].map(n=><g key={n}><text x="36" y={y(n)+4} textAnchor="end">{n}</text><path className="gridline" d={'M42 '+y(n)+'H467'}/></g>)}
      <path d={'M42 '+y(probability)+'H467'} stroke="var(--orange)" strokeWidth="2" strokeDasharray="6 4"/>
      {count>0 && <><polyline points={trace} fill="none" stroke="var(--blue)" strokeWidth="2.5"/>
        <circle cx={x(count)} cy={y(rate!)} r="4" fill="var(--blue)"/></>}
      <text x="42" y="190">0</text><text x="467" y="190" textAnchor="end">{Math.max(40,count)}</text>
      <text x="254" y="210" textAnchor="middle">累计试验次数</text>
    </svg>
    <div className="lab-readout"><div><b>理论概率 · 橙色虚线</b>{faces}/6 ≈ {fmt(probability*100)}%</div>
      <div><b>试验频率 · 蓝线</b>{rate===null?'请先掷骰子':hits+' / '+count+' = '+fmt(rate*100)+'%'}</div></div>
    <p className="problem-lab-note">重复几轮各掷一百次，比较蓝线。试验次数增加，频率常在理论概率附近波动，具体一轮的结果仍然随机。每轮最多 {maxTrials} 次。</p>
  </>
}
