import { useId, useRef, type Dispatch, type PointerEvent, type SetStateAction } from 'react'
import { Crosshair, Focus, ScanLine } from 'lucide-react'
import { BenchRecords } from './BenchRecords'
import { clamp, fmt, pointerPosition, Slider } from './Controls'
import { objectHeight, screenHalfHeight, traceBench, type BenchPositions } from './opticsWorkbenchModel'

type Item = keyof BenchPositions
export type OpticalSetup = {
  positions: BenchPositions; lens: 'convex'|'concave'; focal: number; height:number; raysVisible:boolean; guideVisible:boolean
}
export const defaultOpticalSetup: OpticalSetup = {
  positions: { object:10, lens:40, screen:70 }, lens:'convex', focal:15, height:objectHeight, raysVisible:true, guideVisible:true,
}
const examples: [string, BenchPositions, OpticalSetup['lens']][] = [
  ['等大实像',defaultOpticalSetup.positions,'convex'],
  ['缩小实像',{object:4,lens:49,screen:71.5},'convex'],
  ['放大实像',{object:20,lens:40,screen:100},'convex'],
  ['放大虚像',{object:30,lens:40,screen:75},'convex'],
  ['凹透镜成像',defaultOpticalSetup.positions,'concave'],
]
const itemNames:Record<Item,string>={object:'物体',lens:'透镜',screen:'光屏'}
const items = Object.keys(itemNames) as Item[]
const colors = ['#f8be72','#8dcbff','#79dfcb']
const scale=5.4
const ax=147
const xAt=(cm:number)=>35+cm*scale
const yAt=(height:number)=>ax-height*scale

function limits(item:Item,{object,lens,screen}:BenchPositions) {
  if (item==='object') return [0,Number((lens-4).toFixed(1))] as const
  if (item==='lens') return [Number((object+4).toFixed(1)),Number((screen-4).toFixed(1))] as const
  return [Number((lens+4).toFixed(1)),120] as const
}

function arrow(x:number,base:number,tip:number) {
  const direction=tip<base?1:-1
  return 'M'+x+' '+base+'V'+tip+'M'+(x-6)+' '+(tip+direction*9)+'L'+x+' '+tip+'l6 '+direction*9
}

function ScreenPreview({real, span, hits, imageHeight}: {real: boolean; span:number; hits:number; imageHeight:number}) {
  const blurId=useId()
  const target=44-clamp(imageHeight,-18,18)*1.9
  return <svg className="optics-screen-preview" viewBox="0 0 148 88" role="img" aria-label={real&&hits?'光屏上实像的清晰度示意':'光屏上的光斑示意'}>
    <defs><filter id={blurId} x="-50%" y="-50%" width="200%" height="200%">
      <feGaussianBlur stdDeviation={clamp(span*1.3,.05,8)}/>
    </filter></defs>
    <rect x="1" y="1" width="146" height="86" rx="7" className="screen-preview-frame"/>
    <path d="M10 44H138M74 8V80" className="screen-preview-cross"/>
    {hits>0&&(real
      ? <path d={arrow(74,44,target)} className="screen-preview-image" filter={'url(#'+blurId+')'}/>
      : <ellipse cx="74" cy="44" rx={8+clamp(span,0,24)} ry={5+clamp(span/4,0,12)} className="screen-preview-spot"/>)}
  </svg>
}

export function OpticalRail({ setup,setSetup,records,setRecords }: {
  setup:OpticalSetup;setSetup:Dispatch<SetStateAction<OpticalSetup>>;
  records:string[][];setRecords:Dispatch<SetStateAction<string[][]>>;
}) {
  const clip=useId()
  const drag=useRef<{pointer:number;item:Item;offset:number}|null>(null)
  const {positions,lens,focal,height,raysVisible,guideVisible}=setup
  const {u,v,screenDistance,image,magnification,rays,span,hits}=traceBench(positions,lens==='convex'?focal:-focal,height)
  const lensX=xAt(positions.lens)
  const screenX=xAt(positions.screen)
  const lensPath=lens==='convex'
    ? 'M'+lensX+' 37Q'+(lensX-25)+' 147 '+lensX+' 257Q'+(lensX+25)+' 147 '+lensX+' 37Z'
    : 'M'+(lensX-11)+' 37h22q-19 110 0 220h-22q19-110 0-220Z'
  const imageOnRail=image&&image.x>=0&&image.x<=120&&Math.abs(image.height)<=21
  const focus=image?.real&&span<=.65&&hits===rays.length
  const focusTarget=image?.real&&image.x>=positions.lens+4&&image.x<=120&&Math.abs(image.height)<=screenHalfHeight ? image.x : null
  const focusOffset=focusTarget===null?null:focusTarget-positions.screen
  const size=magnification===null||Math.abs(Math.abs(magnification)-1)<1e-8?'等大':Math.abs(magnification)>1?'放大':'缩小'
  const kind=image?(image.real?'倒立':'正立')+size+(image.real?'实像':'虚像'):'出射光平行，无有限距离的像'
  const screenStatus=focus?'光屏接近清晰成像位置':!image?'平行光没有在光屏上会聚'
    : !image.real?'虚像无法用光屏承接':!hits?'示踪光线未落在屏面上':'光屏尚未对焦'
  const suggestion=focusTarget===null?(image?.real?'实像的位置超出光屏可达范围。':'')
    : !focus&&focusOffset!==null?'光屏向'+(focusOffset>0?'右':'左')+'移动约 '+fmt(Math.abs(focusOffset))+' cm。':''

  function move(item:Item,value:number) {
    setSetup(current=>{
      const [min,max]=limits(item,current.positions)
      const next=clamp(Math.round(value*10)/10,min,max)
      return next===current.positions[item]?current:{...current,positions:{...current.positions,[item]:next}}
    })
  }

  function dragStart(item:Item,event:PointerEvent<SVGGElement>) {
    if(event.button!==0) return
    drag.current={pointer:event.pointerId,item,offset:pointerPosition(event).x-xAt(positions[item])}
    event.currentTarget.setPointerCapture(event.pointerId)
  }

  function dragMove(item:Item,event:PointerEvent<SVGGElement>) {
    const active=drag.current
    if (active?.item===item&&active.pointer===event.pointerId&&event.currentTarget.hasPointerCapture(event.pointerId)) {
      move(item,(pointerPosition(event).x-active.offset-35)/scale)
    }
  }

  function applyExample(index:number) {
    const [,positions,lens]=examples[index]
    setSetup(current=>({...current,positions,lens,focal:15,height:objectHeight}))
  }

  return <>
    <div className="bench-toolbar bench-scenarios bench-optical-examples" role="group" aria-label="光具座示例">
      {examples.map(([name],index)=><button key={name} type="button" className="btn-outline"
        onClick={()=>applyExample(index)}>{name}</button>)}
      <label>成像示例<select value="" onChange={event=>applyExample(Number(event.target.value))}>
        <option value="" disabled>选择一个示例</option>
        {examples.map(([name],index)=><option key={name} value={index}>{name}</option>)}
      </select></label>
    </div>
    <div className="bench-layout">
      <section className="bench-station" aria-label="光具座和光屏">
        <div className="bench-station-head">
          <div className="lab-switch bench-mode" role="group" aria-label="显示图层">
            <button type="button" aria-pressed={raysVisible} onClick={()=>setSetup(current=>({...current,raysVisible:!current.raysVisible}))}>
              <ScanLine size={15} aria-hidden="true"/>示踪光线
            </button>
            <button type="button" aria-pressed={guideVisible} onClick={()=>setSetup(current=>({...current,guideVisible:!current.guideVisible}))}>
              <Crosshair size={15} aria-hidden="true"/>焦点与理论像
            </button>
          </div>
          <button type="button" className="btn-outline" disabled={focusTarget===null} onClick={()=>move('screen',focusTarget!)}>
            <Focus size={15} aria-hidden="true"/>自动对焦
          </button>
        </div>
        <p className="bench-instructions">拖动标尺上的物体、透镜或光屏。微调位置时可用滑块或方向键。</p>
        <svg className="lab-canvas optics-bench bench-canvas" viewBox="0 0 720 312" role="img" aria-label="光具座上的物体、透镜、光屏和光路">
          <defs><clipPath id={clip}><rect x="15" y="19" width="690" height="249"/></clipPath></defs>
          <path className="bench-axis" d={'M21 '+ax+'H698'}/>
          <g clipPath={'url(#'+clip+')'}>
            {guideVisible&&[-2,-1,1,2].map(n=>{
              const tick=positions.lens+n*focal
              if(tick<0||tick>120) return null
              return <g key={n} className="optics-focal-mark">
                <path d={'M'+xAt(tick)+' 53V246'}/>
                <circle cx={xAt(tick)} cy={ax} r="3"/>
                <text x={xAt(tick)+(Math.abs(tick-positions.screen)<2?12:0)} y={ax+23}
                  textAnchor={Math.abs(tick-positions.screen)<2?'start':'middle'}>{Math.abs(n)===2?'2F':'F'}</text>
              </g>
            })}
            <path d={lensPath} className="bench-lens"/>
            {raysVisible&&rays.map((ray,i)=>{
              const end=Math.abs(ray.screenHeight)<=screenHalfHeight?positions.screen:120
              return <g stroke={colors[i]} className="bench-ray" key={i}>
                <path d={'M'+xAt(positions.object)+' '+yAt(height)+'L'+lensX+' '+yAt(ray.height)
                  +'L'+xAt(end)+' '+yAt(ray.height+(end-positions.lens)*ray.slope)}/>
                {guideVisible&&image&&!image.real&&<path className="optics-virtual-line"
                  d={'M'+lensX+' '+yAt(ray.height)+'L'+xAt(image.x)+' '+yAt(image.height)}/>}
              </g>
            })}
            {guideVisible&&imageOnRail&&<path className="bench-image" strokeDasharray={!image.real||image.x>positions.screen+.25?'5 4':undefined}
              d={arrow(xAt(image.x),ax,yAt(image.height))}/>}
            <rect x={screenX-4} y={yAt(screenHalfHeight)} width="8" height={2*screenHalfHeight*scale} className={'bench-screen'+(focus?' focused':'')}/>
            {raysVisible&&rays.map((ray,i)=>Math.abs(ray.screenHeight)<=screenHalfHeight&&
              <circle cx={screenX} cy={yAt(ray.screenHeight)} r="4" fill={colors[i]} key={i}/>)}
            <path className="bench-object" d={arrow(xAt(positions.object),ax,yAt(height))}/>
          </g>
          <rect x="25" y="264" width="668" height="19" rx="4" className="optics-rail"/>
          {Array.from({length:25},(_,i)=>i*5).map(n=><g key={n}>
            <path className="bench-axis" d={'M'+xAt(n)+' 267v'+(n%10===0?13:6)}/>
            {n%10===0&&<text className={n%20===0?'optics-tick-number':'optics-minor-number'} x={xAt(n)} y="304" textAnchor="middle">{n}</text>}
          </g>)}
          {items.map(item=>{
            const x=xAt(positions[item])
            const labelY=item==='lens'?27:item==='screen'?257:yAt(height)-10
            return <g key={item} className="bench-drag" data-optical-item={item}
              onPointerDown={event=>dragStart(item,event)} onPointerMove={event=>dragMove(item,event)}
              onLostPointerCapture={()=>{drag.current=null}}>
              <rect x={x-17} y={item==='object'?yAt(height)-13:35} width="34" height={item==='object'?height*scale+30:228} fill="transparent"/>
              <text x={x} y={labelY} textAnchor="middle" className="optics-object-label">{itemNames[item]}</text>
              <path d={'M'+(x-7)+' 265L'+x+' 252l7 13Z'} className="optics-position-handle"/>
            </g>
          })}
        </svg>
        <div className="bench-legend">
          <span><i className="legend-ray"/>实际光路　<i className="legend-probe"/>反向延长线</span>
          <span>标尺单位 cm</span>
        </div>
        <p className={'bench-feedback'+(focus?' bench-positive':'')}><strong>{screenStatus}</strong>　{suggestion}</p>
      </section>
      <aside className="bench-console" aria-label="成像读数和调节">
        <div className="bench-console-block">
          <h3><ScanLine size={17} aria-hidden="true"/>光屏预览</h3>
          <ScreenPreview real={Boolean(image?.real)} hits={hits} span={span} imageHeight={image?.height??0}/>
          <p className="bench-image-type">{kind}</p>
          <div className="bench-measurements">
            <div><b>物距</b><strong>{fmt(u)} cm</strong></div>
            <div><b>理论像距</b><strong>{v===null?'无穷远':fmt(v)+' cm'}</strong></div>
            <div><b>屏到透镜</b><strong>{fmt(screenDistance)} cm</strong></div>
            <div><b>大小比</b><strong>{magnification===null?'—':fmt(Math.abs(magnification))+'×'}</strong></div>
          </div>
        </div>
        <div className="bench-console-block bench-inspector">
          <label>透镜类型<select value={lens} onChange={event=>setSetup(current=>({...current,lens:event.target.value as OpticalSetup['lens']}))}>
            <option value="convex">凸透镜</option><option value="concave">凹透镜</option>
          </select></label>
          <div className="bench-control-stack">
            {items.map(item=>{
              const [min,max]=limits(item,positions)
              return <Slider key={item} label={itemNames[item]+'位置'} value={positions[item]} min={min} max={max} step={.1}
                unit="cm" change={value=>move(item,value)}/>
            })}
            <Slider label="焦距大小" value={focal} min={5} max={28} unit="cm" change={value=>setSetup(current=>({...current,focal:value}))}/>
            <Slider label="物体高度" value={height} min={3} max={10} unit="cm" change={value=>setSetup(current=>({...current,height:value}))}/>
          </div>
        </div>
      </aside>
    </div>
    <BenchRecords headers={['透镜','焦距','物距','理论像距','屏到透镜','成像判断']} rows={records}
      onRecord={()=>setRecords(rows=>[...rows,[lens==='convex'?'凸透镜':'凹透镜',focal+' cm',fmt(u)+' cm',
        v===null?'无穷远':fmt(v)+' cm',fmt(screenDistance)+' cm',screenStatus]])} onClear={()=>setRecords([])}/>
    <p className="lab-note">使用薄透镜近似。光屏预览用示踪光线在屏上的分散程度表现离焦。</p>
  </>
}
