import {useState} from 'react'
import {Playback,Slider,useTimeline} from './Controls'
import {Investigation} from './Investigation'

// Distance in ten million kilometres. Light speed rounded to 300,000 km/s.
export const flightSeconds=(distance:number)=>Math.round(distance*100/3)

export default function LightDelay(){
  const [a,A]=useState(60),[b,B]=useState(69)
  const time=useTimeline(6500)
  const delta=flightSeconds(b)-flightSeconds(a)
  const elapsed=Math.round(time.progress*flightSeconds(Math.max(a,b)))
  const label=delta===0?'准时到达':(delta>0?'晚到 ':'早到 ')+Math.abs(delta)/60+' 分钟'
  return <Investigation id="light-delay" title="两次观测的光行时"
    headers={['基准光程','第二次光程','基准用时','第二次用时','用时差（乙减甲）','相对预报']}
    row={[a*1000+' 万千米',b*1000+' 万千米',flightSeconds(a)+' s',flightSeconds(b)+' s',delta+' s',label]}
    scene={<>
      <svg className="measurement-scene" viewBox="0 0 430 255" role="img" aria-label={'已模拟 '+elapsed+' 秒，第二次信号'+label}>
        <text x="18" y="26">发光点</text><text x="347" y="26">观测者</text>
        {[a,b].map((d,i)=>{
          const length=d*3.9,arrived=elapsed>=flightSeconds(d)
          const x=arrived?length:elapsed*.03*3.9
          return <g key={i} transform={'translate(34 '+(73+i*102)+')'}>
            <line x2={length} stroke="var(--instrument-edge)" strokeDasharray="5 4" strokeWidth="2"/>
            <line x2={x} stroke="var(--instrument-hot)" strokeWidth="4"/>
            <circle r="12" fill="#cd9256"/>
            <circle cx={length} r="14" fill="var(--instrument-blue)"/>
            <circle cx={x} r="6" fill="#ffe16d" stroke="#845a1e"/>
            <text y="-23">{i?'乙':'甲'} · {d*1000} 万千米</text>
            <text y="39">{arrived?'已收到 · '+flightSeconds(d)+' 秒':'还需 '+(flightSeconds(d)-elapsed)+' 秒'}</text>
          </g>
        })}
        <text x="410" textAnchor="end" y="242">模拟时间 {elapsed} 秒</text>
      </svg>
      <p>把两次信号的发出时刻对齐，只比较单程传播时间。黄色光点代表信号，画面按比例加速播放。</p>
    </>}
    question="为什么这里不把时间差除以 2？"
    answer="木卫一的信号只从发光点传到观测者。回声测距才需要把往返路程折成单程。传播时间变长也不能单独说明卫星运行变慢。">
    <Slider label="基准光程" min={60000} max={90000} step={3000} value={a*1000} unit="万千米" change={v=>{A(v/1000);time.seek(0)}}/>
    <Slider label="第二次光程" min={60000} max={90000} step={3000} value={b*1000} unit="万千米" change={v=>{B(v/1000);time.seek(0)}}/>
    <button className="btn-outline" onClick={()=>{A(b);B(a);time.seek(0)}}>交换光程</button>
    <Playback time={time}/>
    <p>光速取每秒 30 万千米。光程差 {1000*(b-a)} 万千米，除以 30 得 {delta} 秒。以甲的传播时间为基准，乙信号{label}。</p>
    <small>设两次观测中光程各自固定。这里用现代近似值和假设距离，不是罗默的原始观测记录。</small>
  </Investigation>
}
