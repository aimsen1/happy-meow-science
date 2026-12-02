import { type Dispatch, type PointerEvent, type SetStateAction } from 'react'
import { ArrowLeftRight, Compass } from 'lucide-react'
import { BenchRecords } from './BenchRecords'
import { clamp, fmt, pointerPosition, Slider } from './Controls'
import { interfaceAngles, media, type Medium } from './opticsWorkbenchModel'

export type AngleSetup={ angle:number; from:Medium; to:Medium; guides:boolean }
export const defaultAngleSetup:AngleSetup={angle:35,from:'air',to:'water',guides:true}
const cx=320, cy=177
const radians=Math.PI/180
const degrees=(angle:number)=>fmt(angle)+'°'

function point(angle:number,length:number,lower=false):[number,number] {
  return [cx+length*Math.sin(angle*radians),cy+(lower?1:-1)*length*Math.cos(angle*radians)]
}

function angleArc(angle:number,radius:number,lower=false) {
  return 'M'+cx+' '+(cy+(lower?1:-1)*radius)+'A'+radius+' '+radius+' 0 0 '+Number(lower?angle<0:angle>0)+' '+point(angle,radius,lower).join(' ')
}

function beam(end:[number,number],incoming=false) {
  const tip:[number,number]=[cx+(end[0]-cx)*.72,cy+(end[1]-cy)*.72]
  const heading=Math.atan2(end[1]-cy,end[0]-cx)+(incoming?Math.PI:0)
  const edge=(side:number)=>[tip[0]-10*Math.cos(heading)+side*4.5*Math.sin(heading),
    tip[1]-10*Math.sin(heading)-side*4.5*Math.cos(heading)].join(' ')
  return 'M'+cx+' '+cy+'L'+end.join(' ')+'M'+edge(-1)+'L'+tip.join(' ')+'L'+edge(1)
}

export function OpticalInterface({mirror,setup,setSetup,records,setRecords}: {
  mirror:boolean;setup:AngleSetup;setSetup:Dispatch<SetStateAction<AngleSetup>>;
  records:string[][];setRecords:Dispatch<SetStateAction<string[][]>>;
}) {
  const {angle,from,to,guides}=setup
  const {reflection,refraction,critical,totalReflection}=interfaceAngles(angle,from,to)
  const source=point(-angle,137)
  const reflected=point(reflection,137)
  const refracted=refraction===null?null:point(refraction,135,true)
  const judgement=mirror?'反射角等于入射角'
    : totalReflection?'发生全反射，折射光消失'
    : critical!==null&&Math.abs(angle-critical)<.05?'接近临界角，折射光接近界面'
    : refraction===angle || Math.abs(refraction!-angle)<1e-8?'此时传播方向不偏折'
    : refraction!<angle?'折射光向法线偏折':'折射光远离法线'

  function updateAngle(value:number) {
    const next=clamp(Math.round(value*10)/10,0,89)
    setSetup(current=>next===current.angle?current:{...current,angle:next})
  }

  function drag(event:PointerEvent<SVGGElement>) {
    if (!event.currentTarget.hasPointerCapture(event.pointerId)) return
    const position=pointerPosition(event)
    updateAngle(Math.atan2(Math.max(0,cx-position.x),Math.max(2,cy-position.y))/radians)
  }

  const columns=mirror?['入射角','反射角']:['入射介质','另一侧介质','入射角','反射角','折射角','临界角']
  const row=mirror?[degrees(angle),degrees(reflection)]:[media[from].label,media[to].label,
    degrees(angle),degrees(reflection),refraction===null?'—':degrees(refraction),critical===null?'—':degrees(critical)]
  return <>
    <div className="bench-layout">
      <section className="bench-station" aria-label={mirror?'反射示意':'折射示意'}>
        <div className="bench-station-head">
          <div className="lab-switch bench-mode">
            <button type="button" aria-pressed={guides} onClick={()=>setSetup(current=>({...current,guides:!current.guides}))}>
              <Compass size={15} aria-hidden="true"/>量角辅助
            </button>
          </div>
          {!mirror&&<button className="btn-outline" type="button"
            onClick={()=>setSetup(current=>({...current,from:'glass',to:'air',angle:50}))}>全反射示例</button>}
        </div>
        <p className="bench-instructions">拖动橙色光源改变入射角。量角器以虚线法线为 0°。</p>
        <svg className="lab-canvas optics-bench bench-canvas" viewBox="0 0 640 341" role="img"
          aria-label={mirror?'平面镜的入射线、反射线和法线':'折射界面的光线和量角器'}>
          <rect x="0" y={cy} width="640" height={341-cy} className={mirror?'bench-mirror-plane':'bench-medium'}/>
          <path className="bench-boundary" d={'M21 '+cy+'H619'}/>
          <path className="bench-axis" strokeDasharray="6 6" d={'M'+cx+' 22V324'}/>
          <text x={cx+10} y="28" className="optics-object-label">法线</text>
          <text x="24" y="46" className="optics-medium-label">{mirror?'入射侧':media[from].label}</text>
          <text x="24" y={cy+43} className="optics-medium-label">{mirror?'平面镜':media[to].label}</text>
          {guides&&<g className="optics-angle-grid">
            <path d={'M'+(cx-151)+' '+cy+'a151 151 0 0 1 302 0'}/>
            {Array.from({length:19},(_,i)=>i*10-90).map(n=>{
              const start=point(n,n%30===0?139:145)
              const end=point(n,151)
              const label=point(n,165)
              return <g key={n}><line x1={start[0]} y1={start[1]} x2={end[0]} y2={end[1]}/>
                {n%30===0&&n!==0&&<text x={label[0]} y={label[1]-3} textAnchor="middle">{Math.abs(n)}°</text>}</g>
            })}
            {angle>=3&&<><path d={angleArc(-angle,44)} className="bench-ray incoming"/>
              <path d={angleArc(reflection,44)} className="bench-ray reflected"/></>}
            {!mirror&&refraction!==null&&refraction>=3&&<path d={angleArc(refraction,39,true)} className="bench-ray refracted"/>}
          </g>}
          <path d={beam(source,true)} className="bench-ray incoming"/>
          <path d={beam(reflected)} className={'bench-ray reflected'+(!mirror&&!totalReflection?' weak':'')}/>
          {!mirror&&refracted&&<path d={beam(refracted)} className="bench-ray refracted"/>}
          <circle cx={cx} cy={cy} r="5" className="optics-hit"/>
          <g className="bench-drag" data-optical-item="laser"
            onPointerDown={event=>{if(event.button===0)event.currentTarget.setPointerCapture(event.pointerId)}} onPointerMove={drag}>
            <circle cx={source[0]} cy={source[1]} r="25" fill="transparent"/>
            <circle cx={source[0]} cy={source[1]} r="14" className="laser-halo"/>
            <circle cx={source[0]} cy={source[1]} r="7" className="bench-light"/>
          </g>
        </svg>
        <div className="bench-legend"><span><i className="legend-incoming"/>入射　<i className="legend-reflected"/>反射
          {!mirror&&<>{'　'}<i className="legend-refracted"/>折射</>}</span></div>
        <p className={'bench-feedback'+(totalReflection&&!mirror?' bench-positive':'')}><strong>{judgement}</strong></p>
      </section>
      <aside className="bench-console" aria-label="角度读数与介质设置">
        <div className="bench-console-block">
          <h3><Compass size={17} aria-hidden="true"/>角度读数</h3>
          <div className="bench-measurements">
            <div><b>入射角</b><strong>{degrees(angle)}</strong></div>
            <div><b>反射角</b><strong>{degrees(reflection)}</strong></div>
            {!mirror&&<><div><b>折射角</b><strong>{refraction===null?'—':degrees(refraction)}</strong></div>
              <div><b>临界角</b><strong>{critical===null?'—':degrees(critical)}</strong></div></>}
          </div>
        </div>
        <div className="bench-console-block bench-inspector">
          {!mirror&&<div className="bench-control-stack">
            <label>入射介质<select value={from} onChange={event=>setSetup(current=>({...current,from:event.target.value as Medium}))}>
              {Object.entries(media).map(([id,{label,n}])=><option key={id} value={id}>{label} · {n}</option>)}
            </select></label>
            <label>另一侧介质<select value={to} onChange={event=>setSetup(current=>({...current,to:event.target.value as Medium}))}>
              {Object.entries(media).map(([id,{label,n}])=><option key={id} value={id}>{label} · {n}</option>)}
            </select></label>
            <button type="button" className="btn-outline" onClick={()=>setSetup(current=>({...current,from:current.to,to:current.from}))}>
              <ArrowLeftRight size={15} aria-hidden="true"/>交换介质
            </button>
          </div>}
          <div className="bench-control-stack">
            <Slider label="入射角" min={0} max={89} step={.1} value={angle} unit="°" change={updateAngle}/>
          </div>
        </div>
      </aside>
    </div>
    <BenchRecords headers={columns} rows={records} onRecord={()=>setRecords(rows=>[...rows,row])} onClear={()=>setRecords([])}/>
  </>
}
