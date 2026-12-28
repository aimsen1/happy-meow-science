import { useState } from 'react'
import { fmt, Playback, Slider, useTimeline } from './Controls'
import { Investigation } from './Investigation'

export function track(v:number,t:number) {
  return v*t+2*t*t
}

export default function InclineTiming(){
  const [v,V] = useState(0), [end,E] = useState(3)
  const time = useTimeline(4000)
  const t = time.progress*4
  const total = track(v,end), before = track(v,end-1)
  const x = (s:number)=>24+5.7*s
  const y = (s:number)=>28+1.14*s
  const s = track(v,t)
  const label = '第 '+end+' 秒'
  return <Investigation id="incline-timing" title="斜面分段计时记录"
    headers={['初速度','所选时段','段首累计','段末累计','本段平均速度','起点至段末平均速度','前三秒末累计路程（cm）']}
    row={[v+' cm/s',label,before+' cm',total+' cm',total-before+' cm/s',total/end+' cm/s',[1,2,3].map(i=>track(v,i)).join('、')]}
    scene={<>
      <svg className="measurement-scene" viewBox="0 0 420 310" role="img" aria-label={'小球从起点运动 '+fmt(t)+' 秒，经过 '+fmt(s)+' 厘米'}>
        <path d="M24 28 L389 101 H24 Z" className="instrument-base"/>
        <line x1={x(before)} y1={y(before)} x2={x(total)} y2={y(total)} strokeWidth="6" stroke="var(--instrument-hot)"/>
        {[0,1,2,3,4].map(i=><circle key={i} cx={x(track(v,i))} cy={y(track(v,i))} r="3.5" fill="currentColor"/>)}
        <circle cx={x(s)+2} cy={y(s)-10} r="10" fill="var(--instrument-blue)"/>
        <text x="210" y="22">{fmt(t)} s · {fmt(s)} cm</text>
        <text x="12" y="131">时段</text><text x="100" y="131">本秒路程 / cm</text><text x="291" y="131">累计路程 / cm</text>
        {[1,2,3,4].map(i=>{
          const dist=track(v,i)-track(v,i-1)
          return <g key={i} transform={'translate(0 '+(164+38*(i-1))+')'}>
            <text x="12">第 {i} 秒</text>
            <rect x="88" y="-15" width={dist*8} height="17" rx="4" fill={i===end?'var(--instrument-hot)':'var(--instrument-blue)'}/>
            <text x={96+dist*8}>{dist}</text><text className="instrument-label" x="346">{track(v,i)}</text>
          </g>
        })}
      </svg>
      <p>小圆点标出每秒末的位置和起点。彩色粗线标出所选的 1 秒。图中预先列出完整四秒的模拟值。</p>
    </>}
    question="第 3 秒内的平均速度为何不同于前 3 秒的平均速度？"
    answer="从静止出发时，第 3 秒内走了 18－8＝10 cm，用时 1 s。前 3 秒走了 18 cm，用时 3 s。两次分别得到 10 cm/s 和 6 cm/s。若起步时已有速度，每秒还会多走相同的一段，累计路程之比随之改变。">
    <Slider label="初速度" unit="cm/s" value={v} min={0} max={8} change={n=>{V(n);time.seek(0)}}/>
    <Slider label="观察第几秒" unit="秒" value={end} min={1} max={4} change={E}/>
    <Playback time={time} label="回放进度"/>
    <p>{label}内走了 {total}－{before}＝{total-before} cm，前 {end} 秒平均每秒走 {total/end} cm。</p>
    <small>理想匀加速模型，每秒速度增加 4 cm/s。斜面为示意图，数据由模型计算，并非历史实测值。</small>
  </Investigation>
}
