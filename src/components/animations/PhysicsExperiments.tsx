import { useEffect, useId, useRef, useState, type PointerEvent } from 'react'
import { Hand, RotateCcw } from 'lucide-react'
import { Playback, Slider, clamp, fmt, pointerPosition, useTimeline } from './Controls'
import './physicsScenes.css'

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
  const phase = t < 4 ? '第一段匀速' : t < 6 ? '停留' : t < 10 ? '第二段匀速' : '到达终点'
  const traveled=distance(t)
  const onRoad=(n:number)=>40+410*n/64
  const carX=onRoad(traveled)
  const parking=onRoad(distance(4))
  const sky=useId()
  return <div className="science-scene-lab">
    <div className="science-scene-grid motion-grid">
    <svg className="science-scene motion-scene" viewBox="0 0 500 245" role="img" aria-label="小车经过停车点再开向终点，轮子随路程转动">
      <defs><linearGradient id={sky} x2="0" y2="1"><stop stopColor="#a8cec9"/><stop offset="1" stopColor="#e5ebd1"/></linearGradient></defs>
      <rect width="500" height="245" rx="12" fill={'url(#'+sky+')'}/>
      <circle cx="396" cy="48" r="19" fill="#f4d79a" opacity=".76"/>
      <path d="M0 121Q97 46 183 120Q282 51 367 121Q432 86 500 114V168H0Z" fill="#87afa2"/>
      <path d="M0 143Q75 97 148 142Q245 99 313 142Q408 90 500 130V181H0Z" fill="#709683"/>
      <rect x="0" y="163" width="500" height="57" fill="#3d5452"/>
      <path d="M0 167H500M0 215H500" stroke="#d1ded1" strokeWidth="2"/>
      <path d="M0 204H500" stroke="#abbeb1" strokeWidth="2" strokeDasharray="14 10"/>
      {[0,16,32,48,64].map(n=><g key={n}><path d={'M'+onRoad(n)+' 216v10'} stroke="#344c45"/>
        <text x={onRoad(n)} y="239" textAnchor="middle" className="motion-label">{n}{n===64?' m':''}</text></g>)}
      <g transform={'translate('+parking+' 0)'}><path d="M0 126V164" stroke="#385c59" strokeWidth="3"/>
        <rect x="-20" y="105" width="40" height="24" rx="4" fill="#f5efcf" stroke="#52786c"/>
        <text y="121" textAnchor="middle" className="motion-label">停车</text></g>
      <g transform={'translate('+onRoad(distance(10))+' 0)'}><path d="M0 121V164" stroke="#3a5c57" strokeWidth="2"/>
        <path d="M0 121h17v17H0Z" fill="#f7f3d7"/><path d="M0 121h8v8H0Zm8 8h9v9H8Z" fill="#385a55"/></g>
      <g transform={'translate('+carX+' 0)'}>
        <ellipse cx="0" cy="189" rx="33" ry="5" fill="#223c3a" opacity=".7"/>
        <path d="M-30 168l8-6 9-15h27l13 15 8 4v14h-65Z" fill="#ce6748" stroke="#683b31" strokeWidth="1.6"/>
        <path d="M-12 150H0v12h-19Zm15 0h10l11 12H3Z" fill="#c2e0d7" stroke="#593e37" strokeWidth="1.2"/>
        <path d="M-29 169h7m48 0h9" stroke="#fff1b6" strokeWidth="3"/>
        {[-19,22].map(offset=><g key={offset} transform={'translate('+offset+' 181) rotate('+traveled*34+')'}>
          <circle r="8.8" fill="#263738"/><circle r="4.2" fill="#c3d3cd"/><path d="M-3 0H3M0-3V3" stroke="#47615e"/></g>)}
      </g>
    </svg>
    <svg className="science-scene motion-plot" viewBox="0 0 500 245" role="img" aria-label="路程—时间图，点击跳转小车位置">
      <path className="axis" d="M57 29v154H437"/>
      <text x="60" y="22">路程 / m</text>
      {[0,20,40,60].map(n=><g key={n}><text x="49" y={y(n)+4} textAnchor="end">{n}</text>
        <path className="gridline" d={'M57 '+y(n)+'H437'}/></g>)}
      <rect x={x(4)} y={46} width={x(6)-x(4)} height={137} fill={orange} opacity=".09"/>
      <text x={x(5)} y="68" textAnchor="middle">停留</text>
      {[0,4,6,10].map(n=><g key={n}><path className="gridline" d={'M'+x(n)+' 46v137'}/><text x={x(n)} y="205" textAnchor="middle">{n}</text></g>)}
      <polyline points={[0,4,6,10].map(t=>x(t)+','+y(distance(t))).join(' ')} fill="none" stroke={blue} strokeWidth="3"/>
      <path d={'M'+x(t)+' 183V'+y(traveled)} stroke={orange} strokeDasharray="4 4"/><circle cx={x(t)} cy={y(traveled)} r="5" fill={orange}/>
      <text x="415" y="226">时间 / s</text>
      <rect x="57" y="28" width="380" height="156" fill="transparent" className="motion-seek"
        onPointerDown={event=>time.seek(clamp((pointerPosition(event).x-57)/380,0,1))}/>
    </svg>
    </div>
    <Playback time={time} label="运动进度"/>
    <div className="volume-actions science-shortcuts">
      <button type="button" className="btn-outline" onClick={()=>time.seek(.5)}>查看停车时刻</button>
      <button type="button" className="btn-outline" onClick={()=>time.seek(1)}>查看终点</button>
    </div>
    <div className="lab-controls">
      <Slider label="前 4 秒速度" min={1} max={8} value={first} unit="m/s" change={setFirst}/>
      <Slider label="后 4 秒速度" min={1} max={8} value={last} unit="m/s" change={setLast}/>
    </div>
    <div className="lab-readout">
      <div><b>当前阶段</b>{phase} · {fmt(t)} s</div><div><b>已走路程</b>{fmt(distance(t))} m</div>
      <div><b>全程平均速度</b>{fmt(distance(10)/10)} m/s</div>
    </div>
    <p className="problem-lab-note">把后段速度调大，比较两段斜率。全程平均速度的分母仍是 10 s，包含中间停留的 2 s。</p>
  </div>
}

export function buoyancyForces(object: number, liquid: number, immersion: number) {
  return { weight: object/100, buoyancy: liquid/100*Math.min(immersion,100)/100 }
}
export function BuoyancyLab() {
  const [object, setObject] = useState(600)
  const [liquid, setLiquid] = useState(1000)
  const [immersion, setImmersion] = useState(40)
  const [running,setRunning]=useState(false)
  const [released,setReleased]=useState(false)
  const [ripples,setRipples]=useState(0)
  const releaseDepth=useRef(40)
  const dragOffset=useRef(0)
  const water=useId(), block=useId(), submerged=useId()
  const { weight, buoyancy } = buoyancyForces(object, liquid, immersion)
  const delta = buoyancy - weight
  const top = 36 + .86 * immersion
  const center = top+43
  const tendency=Math.abs(delta)<1e-9?'受力平衡':delta>0?'上升':'下沉'
  const observation=running?'正在自由运动':!released?'手持状态'
    : immersion>=139.9&&object>liquid?'沉到容器底，底部提供支持力':object===liquid?'在液体中悬浮':'在液面漂浮'

  useEffect(()=>{
    if (!running) return
    const target=object>liquid?140:object===liquid?Math.max(100,releaseDepth.current):100*object/liquid
    if (window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) {
      setImmersion(target);setRunning(false);return
    }
    let depth=releaseDepth.current
    let velocity=0
    let elapsed=0
    let last=performance.now()
    let frame:number
    function tick(now:number) {
      const dt=Math.min(.032,(now-last)/1000)
      last=now
      elapsed+=dt
      const ratio=liquid/object*Math.min(depth,100)/100
      velocity+=(125*(1-ratio)-2.55*velocity)*dt
      depth=clamp(depth+velocity*dt,0,140)
      if (depth===0||depth===140) velocity=0
      const settled=depth>=140&&object>liquid ||
        Math.abs(velocity)<.55&&(Math.abs(depth-target)<.35||object===liquid&&depth>=100)
      if (settled||elapsed>6) {
        setImmersion(object===liquid?Math.max(100,depth):target)
        setRipples(0);setRunning(false);return
      }
      setImmersion(depth)
      setRipples(elapsed*5)
      frame=requestAnimationFrame(tick)
    }
    frame=requestAnimationFrame(tick)
    return ()=>cancelAnimationFrame(frame)
  },[running,object,liquid])

  function hold(depth:number) {
    setRunning(false);setReleased(false);setRipples(0);setImmersion(depth)
  }
  function drag(event:PointerEvent<SVGGElement>) {
    if (event.currentTarget.hasPointerCapture(event.pointerId)) {
      hold(clamp(Math.round((pointerPosition(event).y-dragOffset.current-36)/.86),0,140))
    }
  }
  return <div className="science-scene-lab">
    <div className="science-scene-grid buoyancy-grid">
    <svg className="science-scene tank-scene" viewBox="0 0 500 286" role="img" aria-label="水槽、可拖动浮块和竖直受力箭头">
      <defs>
        <linearGradient id={water} x2="0" y2="1"><stop stopColor="#8dd1db"/><stop offset="1" stopColor="#4c899e"/></linearGradient>
        <linearGradient id={block} x2="1" y2="1"><stop stopColor="#e8c686"/><stop offset="1" stopColor="#bd854c"/></linearGradient>
        <clipPath id={submerged}><rect x="62" y="122" width="373" height="123"/></clipPath>
      </defs>
      <rect x="62" y="55" width="373" height="188" rx="8" className="tank-glass"/>
      <rect x="64" y="122" width="369" height="121" rx="2" fill={'url(#'+water+')'} opacity=".54"/>
      <path d={'M64 122Q124 '+(122+Math.sin(ripples)*3)+' 186 122T313 122T433 122'} fill="none" stroke="#5091a8" strokeWidth="2"/>
      <path d="M63 57V233q0 11 11 11H422q12 0 12-11V57" fill="none" stroke="#668a8d" strokeWidth="3"/>
      <path d="M55 245h388l-9 11H65Z" fill="#688483"/>
      {[77,91,105,119,133,147,161,175,189,203,217,231].map((y,i)=><path key={y} d={'M74 '+y+'h'+(i%3===0?11:6)} stroke="#708f91"/>)}
      <text x="92" y="113">液面</text>
      <g className="science-grab" data-science-part="float" onPointerDown={event=>{
        if (event.button!==0) return
        dragOffset.current=pointerPosition(event).y-top
        hold(Math.round(immersion))
        event.currentTarget.setPointerCapture(event.pointerId)
      }} onPointerMove={drag}>
        <rect x="200" y={top-4} width="100" height="94" fill="transparent"/>
        <rect x="207" y={top} width="86" height="86" rx="6" fill={'url(#'+block+')'} stroke="#826b49" strokeWidth="2"/>
        <path d={'M219 '+(top+18)+'q21-8 59 1m-60 15q20-8 59 0m-62 22q28-6 66 0'} stroke="#a87846" strokeOpacity=".57" fill="none"/>
        <rect x="207" y={top} width="86" height="86" rx="6" clipPath={'url(#'+submerged+')'} fill="#4b9aaf" opacity=".27"/>
      </g>
      {buoyancy>0&&force(228,center,center-buoyancy*2.65,green)}{force(273,center,center+weight*2.65,orange)}
      <text x="326" y="77" fill={green}>浮力 ↑</text><text x="326" y="101" fill={orange}>重力 ↓</text>
      <text x="248" y="279" textAnchor="middle">{Math.round(immersion)}% 块高浸入深度</text>
    </svg>
    <div className="science-instrument">
      <div className="volume-actions">
        <button type="button" className="btn-fill" disabled={running} onClick={()=>{
          releaseDepth.current=immersion;setReleased(true);setRunning(true)
        }}><Hand size={16} aria-hidden="true"/>松手观察</button>
        <button type="button" className="btn-outline" onClick={()=>hold(40)}><RotateCcw size={15} aria-hidden="true"/>复位</button>
      </div>
      <p className="science-state" role="status">{observation}</p>
      <div className="lab-controls">
        <Slider label="物体密度" min={300} max={1500} step={50} value={object} unit="kg/m³" change={value=>{hold(Math.round(immersion));setObject(value)}}/>
        <Slider label="液体密度" min={600} max={1400} step={50} value={liquid} unit="kg/m³" change={value=>{hold(Math.round(immersion));setLiquid(value)}}/>
        <Slider label="浸入深度（相对块高）" min={0} max={140} value={Math.round(immersion)} unit="%" change={hold}/>
      </div>
    </div>
    </div>
    <div className="lab-readout science-live">
      <div><b>排开液体体积</b>{fmt(Math.min(immersion,100)*10)} cm³</div>
      <div><b>浮力与重力</b>{fmt(buoyancy)} N / {fmt(weight)} N</div>
      <div><b>仅比较浮力与重力</b>{tendency}</div>
    </div>
    <p className="problem-lab-note">拖动方块后点「松手观察」。模型取体积 1000 cm³、g = 10 N/kg，运动放慢并计入液体阻力。</p>
  </div>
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
  const [angle,setAngle]=useState(0)
  const previous=useRef(0)
  const beam=useId()
  useEffect(()=>{
    if (window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) {
      previous.current=tilt;setAngle(tilt);return
    }
    const start=previous.current
    const since=performance.now()
    let frame:number
    function turn(now:number) {
      const t=Math.min(1,(now-since)/420)
      const next=tilt+(start-tilt)*(1-t)**3
      previous.current=next;setAngle(next)
      if(t<1)frame=requestAnimationFrame(turn)
    }
    frame=requestAnimationFrame(turn)
    return ()=>cancelAnimationFrame(frame)
  },[tilt])
  function reposition(event:PointerEvent<SVGGElement>,side:-1|1) {
    if(!event.currentTarget.hasPointerCapture(event.pointerId))return
    const next=clamp(Math.round((pointerPosition(event).x-250)*side/39),1,4)
    if (side===-1) setLeft(next)
    else setRight(next)
  }
  return <div className="science-scene-lab">
    <svg className="science-scene lever-scene" viewBox="0 0 500 247" role="img" aria-label="可拖动挂钩的杠杆，左右砝码始终竖直下垂">
      <defs><linearGradient id={beam} x2="0" y2="1"><stop stopColor="#a8b7ac"/><stop offset="1" stopColor="#6f8980"/></linearGradient></defs>
      <path d="M226 163l24-53 25 53Z" fill="#8ea69b" stroke="#526b66" strokeWidth="2"/>
      <rect x="202" y="161" width="96" height="10" rx="3" fill="#597570"/>
      <path d="M80 97H420" stroke="var(--muted)" strokeDasharray="5 5"/>
      <g transform={'rotate('+angle+' 250 97)'}>
        <rect x="69" y="90" width="362" height="14" rx="6" fill={'url(#'+beam+')'} stroke="#57736a" strokeWidth="2"/>
        {[-4,-3,-2,-1,0,1,2,3,4].map(n=><circle key={n} cx={250+n*39} cy="97" r={n===0?5:3.4} fill="#405d55" stroke="#bacbc1"/>)}
      </g>
      {([-1,1] as const).map(side=>{
        const radius=(side===-1?left:right)*39*side
        const rad=angle*Math.PI/180
        const x=250+radius*Math.cos(rad)
        const y=97+radius*Math.sin(rad)
        const load=side===-1?6:effort
        const color=side===-1?'#3e7399':'#aa624b'
        return <g key={side} className="science-grab" data-science-part={side===-1?'left-weight':'right-weight'} transform={'translate('+x+' '+y+')'}
          onPointerDown={event=>{if(event.button===0)event.currentTarget.setPointerCapture(event.pointerId)}} onPointerMove={event=>reposition(event,side)}>
          <rect x="-27" y="-11" width="54" height="83" fill="transparent"/>
          <circle r="4.5" fill="#f5edd5"/><path d="M0 5v24" stroke="#56736a" strokeWidth="2"/>
          <path d="M-13 24h26l6 30h-38Z" fill={color} stroke="#4b6059"/>
          <text y="45" textAnchor="middle" className="lever-weight-label">{load} N</text>
        </g>
      })}
      <text x="250" y="188" textAnchor="middle">支点</text>
      <text x="250" y="224" textAnchor="middle">拖动左、右砝码，改变挂点到支点的距离</text>
    </svg>
    <div className="lab-controls">
      <Slider label="左侧阻力臂" min={1} max={4} value={left} unit="格" change={setLeft}/>
      <Slider label="右侧动力臂" min={1} max={4} value={right} unit="格" change={setRight}/>
      <Slider label="右端下压力" min={1} max={24} value={effort} unit="N" change={setEffort}/>
    </div>
    <div className="lab-readout">
      <div><b>左侧力矩</b>{torques.load} N·格</div><div><b>右侧力矩</b>{torques.effort} N·格</div>
      <div><b>转动趋势</b>{balance?'平衡':tilt<0?'左端下沉':'右端下沉'}</div>
    </div>
    <p className="problem-lab-note">左侧始终挂 6 N。把右侧施力点移远，再找一组平衡数值。实线倾斜只示意转动趋势。</p>
  </div>
}
