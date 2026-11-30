import { useState } from 'react'
import { Playback, Slider, fmt, useTimeline } from './Controls'

const blue = 'var(--blue)'
const orange = 'var(--orange)'
const green = 'var(--green)'

function force(x: number, start: number, end: number, color: string) {
  const n = end < start ? 8 : -8
  return <path d={'M'+x+' '+start+'V'+end+'m-5 '+n+' 5 '+(-n)+' 5 '+n} fill="none" stroke={color} strokeWidth="3"/>
}

export function MotionLab() {
  const [first, setFirst] = useState(3)
  const [last, setLast] = useState(6)
  const time = useTimeline(6000)
  const t = time.progress * 10
  const distance = (t: number) => first * Math.min(t, 4) + last * Math.max(0, t - 6)
  const x = (t: number) => 57 + 38 * t
  const y = (distance: number) => 183 - 1.6 * distance
  const car = 57 + 380 * distance(t) / 64
  const phase = t < 4 ? '第一段匀速' : t < 6 ? '停留' : t < 10 ? '第二段匀速' : '到达终点'
  return <>
    <div className="lab-controls">
      <Slider label="前 4 秒速度" min={1} max={8} value={first} unit="m/s" change={setFirst}/>
      <Slider label="后 4 秒速度" min={1} max={8} value={last} unit="m/s" change={setLast}/>
    </div>
    <Playback time={time} label="运动进度"/>
    <svg className="lab-canvas" viewBox="0 0 500 246" role="img" aria-label="小车位置与路程—时间图同步">
      <path className="axis" d="M57 53H437M57 21V53M437 44v9M57 69v114H437"/>
      <rect x={car-13} y="32" width="26" height="13" rx="3" fill={orange}/><circle cx={car-7} cy="49" r="4" fill="var(--ink)"/><circle cx={car+7} cy="49" r="4" fill="var(--ink)"/>
      <text x="58" y="19">小车位置</text><text x="435" y="69" textAnchor="end">64 m</text>
      <text x="49" y="84" textAnchor="end">路程</text>
      {[0,4,6,10].map(n=><g key={n}><path className="gridline" d={'M'+x(n)+' 79v104'}/><text x={x(n)} y="205" textAnchor="middle">{n}</text></g>)}
      <polyline points={[0,4,6,10].map(t=>x(t)+','+y(distance(t))).join(' ')} fill="none" stroke={blue} strokeWidth="3"/>
      <path d={'M'+x(t)+' 183V'+y(distance(t))} stroke={orange} strokeDasharray="4 4"/><circle cx={x(t)} cy={y(distance(t))} r="5" fill={orange}/>
      <text x="420" y="226">时间 / s</text>
    </svg>
    <div className="lab-readout">
      <div><b>当前阶段</b>{phase} · {fmt(t)} s</div><div><b>已走路程</b>{fmt(distance(t))} m</div>
      <div><b>全程平均速度</b>{fmt(distance(10)/10)} m/s</div>
    </div>
    <p className="problem-lab-note">把后段速度调大，比较两段斜率。全程平均速度的分母仍是 10 s，包含中间停留的 2 s。</p>
  </>
}

function trace(y: number, amplitude: number, frequency: number) {
  return Array.from({length:241},(_,i)=> (45+410*i/240)+','+(y-amplitude*Math.sin(2*Math.PI*frequency*.01*i/240))).join(' ')
}
export function SoundLab() {
  const [frequency, setFrequency] = useState(400)
  const [amplitude, setAmplitude] = useState(1.5)
  return <>
    <div className="lab-controls">
      <Slider label="待比较振动的频率" min={100} max={700} step={50} value={frequency} unit="Hz" change={setFrequency}/>
      <Slider label="待比较振动的振幅" min={0.5} max={2} step={0.1} value={amplitude} unit="相对单位" change={setAmplitude}/>
    </div>
    <svg className="lab-canvas" viewBox="0 0 500 258" role="img" aria-label="相同时间刻度下的参考振动和可调振动">
      {Array.from({length:6},(_,i)=><g key={i}><path className="gridline" d={'M'+(45+82*i)+' 44v176'}/><text x={45+82*i} y="240" textAnchor="middle">{2*i}</text></g>)}
      <path className="axis" d="M45 78H455M45 176H455"/><polyline points={trace(78,21,300)} fill="none" stroke={blue} strokeWidth="2.5"/>
      <polyline points={trace(176,21*amplitude,frequency)} fill="none" stroke={orange} strokeWidth="2.5"/>
      <text x="47" y="32">参考 · 300 Hz</text><text x="47" y="131">待比较 · {frequency} Hz</text><text x="462" y="240">ms</text>
    </svg>
    <div className="lab-readout">
      <div><b>待比较周期</b>{fmt(1000/frequency)} ms</div><div><b>10 毫秒内的周期数</b>{fmt(frequency/100)}</div>
      <div><b>相对参考振幅</b>{fmt(amplitude)} 倍</div>
    </div>
    <p className="problem-lab-note">先只调频率，比较同一段时间的周期数。再只调振幅，观察波峰离中线的距离。</p>
  </>
}

export function buoyancyForces(object: number, liquid: number, immersion: number) {
  return { weight: object/100, buoyancy: liquid/100*Math.min(immersion,100)/100 }
}
export function BuoyancyLab() {
  const [object, setObject] = useState(600)
  const [liquid, setLiquid] = useState(1000)
  const [immersion, setImmersion] = useState(40)
  const { weight, buoyancy } = buoyancyForces(object, liquid, immersion)
  const delta = buoyancy - weight
  const top = 44 + .86 * immersion
  const center = top+43
  return <>
    <div className="lab-controls">
      <Slider label="物体密度" min={300} max={1500} step={50} value={object} unit="kg/m³" change={setObject}/>
      <Slider label="液体密度" min={600} max={1400} step={50} value={liquid} unit="kg/m³" change={setLiquid}/>
      <Slider label="浸入深度（相对块高）" min={0} max={140} value={immersion} unit="%" change={setImmersion}/>
    </div>
    <svg className="lab-canvas" viewBox="0 0 500 282" role="img" aria-label="浸入的体积变化及浮力和重力示意图">
      <rect x="81" y="130" width="338" height="143" fill={blue} opacity=".15"/>
      <path className="axis" d="M81 53v220h338V53"/><path d="M81 130h338" stroke={blue} strokeDasharray="5 4"/>
      <rect x="207" y={top} width="86" height="86" rx="3" fill={blue} fillOpacity=".22" stroke={blue} strokeWidth="2"/>
      <path d={'M180 '+Math.max(130,top)+'v'+(Math.min(immersion,100)*.86)} stroke={blue} strokeWidth="4"/>
      {buoyancy>0 && force(237,center,center-buoyancy*3.2,green)}{force(263,center,center+weight*3.2,orange)}
      <text x="100" y="119">液面</text><text x="98" y="230">标线：浸入部分</text>
      <text x="321" y="76">竖直向上　浮力</text><text x="321" y="102">竖直向下　重力</text>
    </svg>
    <div className="lab-readout">
      <div><b>排开液体体积</b>{Math.min(immersion,100)*10} cm³</div>
      <div><b>浮力与重力</b>{fmt(buoyancy)} N / {fmt(weight)} N</div>
      <div><b>从该位置松手的初始趋势</b>{Math.abs(delta)<1e-9?'受力平衡':delta>0?'上升':'下沉'}</div>
    </div>
    <p className="problem-lab-note">模型取物体体积 1000 cm³ 和 g = 10 N/kg，忽略空气浮力。把深度调到 100% 以上，观察排开体积是否继续增加。</p>
  </>
}

export function leverTorques(force: number, left: number, right: number) {
  return { load: 6*left, effort: force*right }
}
export function LeverLab() {
  const [left,setLeft] = useState(2)
  const [right,setRight] = useState(3)
  const [effort,setEffort] = useState(4)
  const torques = leverTorques(effort,left,right)
  const balance = torques.load === torques.effort
  const tilt = balance ? 0 : torques.load > torques.effort ? -12 : 12
  return <>
    <div className="lab-controls">
      <Slider label="左侧阻力臂" min={1} max={4} value={left} unit="格" change={setLeft}/>
      <Slider label="右侧动力臂" min={1} max={4} value={right} unit="格" change={setRight}/>
      <Slider label="右端下压力" min={1} max={24} value={effort} unit="N" change={setEffort}/>
    </div>
    <svg className="lab-canvas" viewBox="0 0 500 234" role="img" aria-label="杠杆原水平位置、力的作用线及失衡时的转向">
      <polygon points="250,96 224,155 276,155" fill={blue} opacity=".45"/>
      <path d="M74 96H426" stroke="var(--muted)" strokeDasharray="5 5"/>
      <g transform={'rotate('+tilt+' 250 96)'}>
        <rect x="69" y="91" width="362" height="10" rx="4" fill="var(--ink)"/>
        {[1,2,3,4].map(i=><path key={i} d={'M'+(250-i*38)+' 90v12M'+(250+i*38)+' 90v12'} stroke="var(--muted)"/>)}
      </g>
      {force(250-left*38,101,132,blue)}{force(250+right*38,101,111+effort*3.5,orange)}
      <text x={250-left*38} y="58" textAnchor="middle">阻力</text><text x={250+right*38} y="58" textAnchor="middle">动力</text>
      <text x="250" y="190" textAnchor="middle">支点 · 力和力臂按水平位置计算</text>
    </svg>
    <div className="lab-readout">
      <div><b>左侧力矩</b>{torques.load} N·格</div><div><b>右侧力矩</b>{torques.effort} N·格</div>
      <div><b>转动趋势</b>{balance?'平衡':tilt<0?'左端下沉':'右端下沉'}</div>
    </div>
    <p className="problem-lab-note">左侧始终挂 6 N。把右侧施力点移远，再找一组平衡数值。实线倾斜只示意转动趋势。</p>
  </>
}
