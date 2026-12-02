import { useId, useMemo, useRef, type KeyboardEvent, type PointerEvent } from 'react'
import { boardHeight, boardUnit, boardWidth, routeLeads, terminalPoint, type BoardLayout } from './circuitBoard'
import { type Lead, type PartId, type Terminal, partIds, parts } from './circuitWorkbenchModel'
import { pointerPosition } from './Controls'

export function pinName(terminal: Terminal) {
  const [part, side] = terminal.split(':') as [PartId, 'a' | 'b']
  if (part === 'source') return side === 'a' ? '电源正极' : '电源负极'
  return parts[part] + (side === 'a' ? '左端' : '右端')
}

export type WiringTool = 'wire' | 'meter' | 'cut'
const colors = ['#71d9ba', '#f1b871', '#8abef8', '#e5a6dc', '#dbd37c', '#baaefa']
const arrows: Record<string, [number,number]> = { ArrowUp:[0,-1], ArrowDown:[0,1], ArrowLeft:[-1,0], ArrowRight:[1,0] }

function Symbol({ part, closed, power }: { part: PartId; closed: boolean; power: number }) {
  if (part === 'source') return <>
    <path d="M-72 0H-7m14 0H72M-7-14v28M7-9v18" />
    <text x="-24" y="-5">+</text><text x="24" y="-5">−</text>
  </>
  if (part === 'switch') return <>
    <path d="M-72 0h54m36 0h54" /><path d={closed ? 'M-18 0H18' : 'M-18 0L14-15'} />
    <circle cx="-18" r="3" /><circle cx="18" r="3" />
  </>
  if (part === 'lamp') return <>
    <circle r="24" className="bench-lamp-glow" opacity={Math.min(.8, Math.sqrt(power) / 2.8)} />
    <path d="M-72 0h57m30 0h57" /><circle r="15" className={power > 1e-8 ? 'bench-lamp-lit' : undefined} />
    <path d="M-9-9l18 18m-18 0l18-18" />
  </>
  if (part === 'ammeter') return <>
    <path d="M-72 0h56m32 0h56" /><circle r="16" /><text y="5">A</text>
  </>
  return <><path d="M-72 0h46m52 0h46" /><rect x="-26" y="-9" width="52" height="18" rx="2" /></>
}

type Props = {
  layout: BoardLayout; leads: readonly Lead[]; probes: Lead | null
  currents: (number|null)[]; fault: number[]; power: number; closed: boolean
  tool: WiringTool; first: Terminal|null; inspected: PartId; selectedWire: number|null
  onPin: (pin:Terminal)=>void; onLead: (index:number)=>void; onInspect:(part:PartId)=>void
  onMove:(part:PartId,x:number,y:number)=>void
}

function useDragPart(layout:BoardLayout, onMove:Props['onMove']) {
  const drag=useRef<{x:number;y:number}|null>(null)
  function start(part:PartId,event:PointerEvent<SVGGElement>) {
    if (event.button !== 0) return
    const position=pointerPosition(event)
    drag.current={x:position.x/boardUnit-layout[part][0],y:position.y/boardUnit-layout[part][1]}
    event.currentTarget.setPointerCapture(event.pointerId)
  }
  function move(part:PartId,event:PointerEvent<SVGGElement>) {
    if (!drag.current || !event.currentTarget.hasPointerCapture(event.pointerId)) return
    const position=pointerPosition(event)
    onMove(part,position.x/boardUnit-drag.current.x,position.y/boardUnit-drag.current.y)
  }
  return {start,move}
}

export function CircuitBoardView({layout,leads,probes,currents,fault,power,closed,tool,first,inspected,selectedWire,onPin,onLead,onInspect,onMove}:Props) {
  const grid=useId()
  const paths=useMemo(()=>routeLeads(leads,layout),[leads,layout])
  const drag=useDragPart(layout,onMove)

  function partKey(event:KeyboardEvent<SVGGElement>,part:PartId) {
    const delta=arrows[event.key]
    if (delta) {
      event.preventDefault()
      onMove(part,layout[part][0]+delta[0],layout[part][1]+delta[1])
    } else if (event.key==='Enter' || event.key===' ') {
      event.preventDefault()
      onInspect(part)
    }
  }

  return <svg className="lab-canvas circuit-bench bench-canvas" viewBox={'0 0 '+boardWidth*boardUnit+' '+boardHeight*boardUnit}
    role="group" aria-label="电路接线板" data-tool={tool}>
    <defs><pattern id={grid} width="24" height="24" patternUnits="userSpaceOnUse">
      <path d="M24 0H0V24" className="bench-grid-line" />
    </pattern></defs>
    <rect width="100%" height="100%" fill={'url(#'+grid+')'} aria-hidden="true" />
    {paths.map((path,index)=>{
      const [a,b]=leads[index]
      const current=currents[index]
      const marked=fault.includes(index)
      return <g key={a+'/'+b} className="bench-wire" data-fault={marked} data-selected={selectedWire===index}
        role="button" tabIndex={0} aria-label={(tool==='cut'?'拆除':'查看')+pinName(a)+'与'+pinName(b)+'之间的导线'}
        onClick={()=>onLead(index)} onKeyDown={event=>{
          if(event.key==='Enter'||event.key===' '){event.preventDefault();onLead(index)}
        }}>
        <path className="bench-wire-insulation" d={path} />
        <path className="bench-lead" d={path} stroke={colors[index%colors.length]} />
        {current!==null && Math.abs(current)>1e-7 &&
          <path d={path} className={'bench-current'+(current<0?' reverse':'')} aria-hidden="true" />}
        <path className="bench-wire-hit" d={path} aria-hidden="true" />
      </g>
    })}
    {partIds.map(part=>{
      const [x,y]=layout[part]
      return <g className="bench-module" key={part} transform={'translate('+x*boardUnit+' '+y*boardUnit+')'}
        data-part={part} data-selected={part===inspected} role="button" tabIndex={0}
        aria-label={'查看并移动'+parts[part]} aria-pressed={part===inspected} onClick={()=>onInspect(part)}
        onPointerDown={event=>drag.start(part,event)} onPointerMove={event=>drag.move(part,event)}
        onKeyDown={event=>partKey(event,part)}>
        <path className="bench-pin-stem" d="M-72 0h16m112 0h16" />
        <rect className="bench-part-card" x="-56" y="-30" width="112" height="63" rx="10" />
        <path className="bench-grip" d="M-8-24H8m-16 4h16" />
        <g className="bench-symbol"><Symbol part={part} closed={closed} power={power}/></g>
        <text className="bench-caption" y="24">{parts[part]}</text>
      </g>
    })}
    {partIds.flatMap(part=>(['a','b'] as const).map(side=>{
      const terminal:Terminal=part+':'+side as Terminal
      const [x,y]=terminalPoint(terminal,layout)
      const probe=probes?.indexOf(terminal)
      return <g className="bench-terminal" key={terminal} role="button" tabIndex={0}
        data-pin={terminal} aria-label={pinName(terminal)} aria-pressed={first===terminal}
        transform={'translate('+x*boardUnit+' '+y*boardUnit+')'}
        onClick={()=>onPin(terminal)} onKeyDown={event=>{
          if(event.key==='Enter'||event.key===' '){event.preventDefault();onPin(terminal)}
        }}>
        <circle className="bench-terminal-hit" r="23" fill="transparent" />
        <circle className="bench-terminal-ring" r="9" />
        <circle className="bench-terminal-dot" r="3" />
        {probe!==undefined && probe>=0 &&
          <text className={'bench-probe-label probe-'+probe} y="-14" aria-hidden="true">{probe===0?'红':'黑'}</text>}
      </g>
    }))}
  </svg>
}
