import { useMemo, useRef, useState } from 'react'
import { ChevronLeft, ChevronRight, RotateCcw } from 'lucide-react'
import { cubeNets, faceLabels } from '../../data/math/cubeNets'
import { add, corners, faceRelations, foldFrames, hingesFor, scale, viewPoint } from './cubeGeometry'
import { clamp, Slider, useTimeline } from './Controls'
import './cubeNet.css'

const colors = ['#f4bf8b','#a1d9c4','#9bd1ef','#f1d78c','#c5b7ed','#efaec0']
const pairName = ([a,b]:[number,number]) => faceLabels[a] + ' 与 ' + faceLabels[b]
const radians = Math.PI / 180

export function CubeNet() {
  const [layout, setLayout] = useState(0)
  const [selected, setSelected] = useState<number | null>(null)
  const [reveal, setReveal] = useState(false)
  const [view, setView] = useState({ yaw:0, pitch:0 })
  const pointer = useRef<{ x:number; y:number; yaw:number; pitch:number } | null>(null)
  const time = useTimeline(5000)
  const progress = time.progress
  const net = cubeNets[layout]
  const hinges = useMemo(() => hingesFor(net), [net])
  const relations = useMemo(() => faceRelations(foldFrames(net, hinges, 1)), [net, hinges])
  const count = hinges.length
  const completed = Math.min(count, Math.floor(progress*count+1e-9))
  const hinge = hinges[Math.min(completed,count-1)]
  const angle = Math.round(clamp(progress*count-completed,0,1)*90)
  const yaw = (view.yaw + 29 * progress) * radians
  const pitch = (view.pitch - 25 * progress) * radians
  const frames = foldFrames(net, hinges, progress)
  const projected = frames.map((frame, face) => ({
    face, points:corners(frame).map(point => viewPoint(point,yaw,pitch)),
    center:viewPoint(frame.center,yaw,pitch), normal:viewPoint(frame.normal,yaw,pitch),
  }))
  const points = projected.flatMap(p=>p.points)
  const minX=Math.min(...points.map(p=>p[0])),maxX=Math.max(...points.map(p=>p[0]))
  const minY=Math.min(...points.map(p=>p[1])),maxY=Math.max(...points.map(p=>p[1]))
  const pixels=Math.min(116,430/(maxX-minX),216/(maxY-minY))
  const point = ([x,y]:readonly number[]) => [250+(x-(minX+maxX)/2)*pixels,134+(y-(minY+maxY)/2)*pixels]
  const sorted = [...projected].sort((a,b)=>a.center[2]-b.center[2])
  const opposite = relations.opposite.find(pair=>selected!==null && pair.includes(selected))?.find(face=>face!==selected)
  const valid = relations.overlapping.length===0
  const marked = reveal ? (valid ? [opposite] : relations.overlapping.flat()) : []
  const flat = progress===0, closed = progress===1
  const parent = frames[hinge.parent]
  const hingeCenter = add(parent.center,add(scale(parent.right,hinge.dx/2),scale(parent.down,hinge.dy/2)))
  const axis = hinge.dx ? parent.down : parent.right
  const hingePoints = [-.5,.5].map(offset=>point(viewPoint(add(hingeCenter,scale(axis,offset)),yaw,pitch)).join(',')).join(' ')

  function changePattern(next: number) {
    setLayout(next)
    time.seek(0)
    setView({ yaw:0,pitch:0 })
    setSelected(null)
    setReveal(false)
  }
  function step(direction: -1 | 1){
    const offset=progress*count
    const destination=direction===1?Math.floor(offset+1e-9)+1:Math.ceil(offset-1e-9)-1
    time.seek(clamp(destination/count,0,1))
  }

  return <div className="cube-lab">
    <label className="element-select cube-pattern">纸片形状<select value={layout} onChange={event=>changePattern(Number(event.target.value))}>
      {cubeNets.map((item,index)=><option key={item.name} value={index}>{item.name}</option>)}
    </select></label>
    <svg className="lab-canvas cube-stage" viewBox="0 0 500 270" role="img" aria-label="六张正方形纸片沿公共棱逐面折叠，可拖动旋转视角"
      onPointerDown={event=>{
        if(event.button!==0)return
        pointer.current={ x:event.clientX,y:event.clientY,...view }
        event.currentTarget.setPointerCapture(event.pointerId)
      }}
      onPointerMove={event=>{
        const start=pointer.current
        if(!start)return
        setView({yaw:start.yaw+(event.clientX-start.x)*.85,pitch:clamp(start.pitch-(event.clientY-start.y)*.85,-65,65)})
      }}
      onLostPointerCapture={()=>{pointer.current=null}}
      onPointerCancel={()=>{pointer.current=null}}>
      {sorted.map(({face,points,center,normal})=>{
        const [x,y]=point(center)
        const emphasized=face===selected || marked.includes(face)
        return <g key={face} data-face={faceLabels[face]}>
          <polygon points={points.map(p=>point(p).join(',')).join(' ')} fill={colors[face]} stroke={emphasized?'var(--cube-highlight)':'#3e5064'} strokeWidth={emphasized?4:1.8}/>
          {Math.abs(normal[2])>.24 && <text className="cube-face-letter" x={x} y={y} textAnchor="middle" dominantBaseline="central">{faceLabels[face]}</text>}
        </g>
      })}
      {!closed && <polyline points={hingePoints} className="cube-hinge"/>}
      {(selected!==null || marked.length>0) && sorted.filter(p=>p.face===selected||marked.includes(p.face)).map(({face,points})=>
        <polygon key={face} points={points.map(p=>point(p).join(',')).join(' ')} className="cube-xray"/>)}
    </svg>
    <div className="cube-view"><span>拖动模型旋转视角</span><div className="volume-actions">
      <button className="btn-outline" aria-label="向左旋转视角" onClick={()=>setView(v=>({...v,yaw:v.yaw-45}))}><ChevronLeft size={15}/></button>
      <button className="btn-outline" aria-label="向右旋转视角" onClick={()=>setView(v=>({...v,yaw:v.yaw+45}))}><ChevronRight size={15}/></button>
      <button className="btn-outline" onClick={()=>setView({yaw:0,pitch:0})}>复位视角</button>
    </div></div>
    <p className="cube-step">{closed ? '五处折痕均已转到 90°' : '底面 '+faceLabels[net.base]+' 固定 · '+faceLabels[hinge.face]+' 面绕与 '+faceLabels[hinge.parent]+' 面的公共棱转动 · '+angle+'°'}</p>
    <div className="volume-actions cube-transport">
      {time.playing ? <button className="btn-fill" onClick={()=>time.toggle()}>暂停</button>
        : <><button className="btn-fill" onClick={()=>time.toggle()}>播放折叠</button><button className="btn-outline" onClick={()=>time.toggle(true)}>播放展开</button></>}
      <button className="btn-outline" disabled={flat} onClick={()=>step(-1)}>上一步</button>
      <button className="btn-outline" disabled={closed} onClick={()=>step(1)}>下一步</button>
      <button className="btn-outline" onClick={()=>time.seek(0)}><RotateCcw size={15}/>回到平面</button>
    </div>
    <Slider label="折叠进度" value={Math.round(progress*100)} min={0} max={100} unit="%" change={v=>time.seek(v/100)}/>
    <div className="cube-inquiry">
      <p>{valid ? '先选一个面，猜折好后哪一面与它相对，再查看答案。' : '猜一猜哪些纸片会折到同一个位置，再用动画检验。'}</p>
      {valid && <div className="cube-faces" role="group" aria-label="选择要观察的面">{faceLabels.map((letter,index)=>
        <button key={letter} aria-pressed={selected===index} onClick={()=>{setSelected(index);setReveal(false)}}><span style={{background:colors[index]}}/>{letter}</button>)}</div>}
      <button className="btn-outline" disabled={valid&&selected===null} aria-pressed={reveal} onClick={()=>setReveal(!reveal)}>
        {reveal?'收起结果':valid?'核对相对面':'查看重叠面'}
      </button>
      <div aria-live="polite" className="cube-feedback">
        {reveal && (valid ? '相对面是 '+pairName([selected!,opposite!])+'。它们不共边。'
          : relations.overlapping.map(pairName).join('，')+' 会占用同一面，另有位置空缺。')}
      </div>
    </div>
  </div>
}
