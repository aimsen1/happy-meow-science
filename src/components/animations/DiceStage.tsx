import { useEffect, useId, useState } from 'react'
import { dieFrame, type DiceToss } from './diceMotion'

export type PendingRoll = DiceToss & { id: number }
const startingDie: DiceToss = { face:1, yaw:-.3, turns:0, drift:-3 }

export function DiceStage({ roll, landed, settle }: {
  roll:PendingRoll|null; landed:DiceToss|null; settle:(id:number)=>void
}) {
  const [frame,setFrame]=useState({id:0,progress:0})
  const paint=useId()
  const shadow=useId()
  useEffect(()=>{
    if (!roll) return
    if (window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) {
      settle(roll.id)
      return
    }
    const since=performance.now()
    let request:number
    function next(now:number) {
      const progress=Math.max(0,Math.min(1,(now-since)/1150))
      if (progress===1) settle(roll!.id)
      else {
        setFrame({id:roll!.id,progress})
        request=requestAnimationFrame(next)
      }
    }
    request=requestAnimationFrame(next)
    return ()=>cancelAnimationFrame(request)
  },[roll,settle])
  const progress=roll?(frame.id===roll.id?frame.progress:0):1
  const shape=dieFrame(roll??landed??startingDie,progress)
  return <svg className="dice-tray" viewBox="0 0 440 225" role="img"
    aria-label={roll?'骰子正在翻滚':landed?'骰子落定，朝上是 '+landed.face+' 点':'等待掷骰'}>
    <defs>
      <linearGradient id={paint} x2="1" y2="1"><stop stopColor="#224d42"/><stop offset="1" stopColor="#18372f"/></linearGradient>
      <radialGradient id={shadow}><stop stopColor="#050e0a"/><stop offset="1" stopColor="#050e0a" stopOpacity="0"/></radialGradient>
    </defs>
    <rect width="440" height="225" rx="14" fill={'url(#'+paint+')'}/>
    <path d="M25 20h390l13 159q2 22-20 30H32Q10 201 12 179Z" fill="none" stroke="#85b9a1" strokeOpacity=".32" strokeWidth="2"/>
    <path d="M38 190h364" stroke="#a6cbb6" strokeOpacity=".16" strokeDasharray="3 5"/>
    <ellipse cx={shape.shadow[0]} cy={shape.shadow[1]} rx={42+shape.lift*.14} ry={16+shape.lift*.08}
      fill={'url(#'+shadow+')'} opacity={.52-shape.lift*.003}/>
    {shape.sides.map(side=><g key={side.face} data-top={!roll&&side.top?side.face:undefined}>
      <polygon points={side.panel} fill={'rgb('+side.tone+' '+(side.tone-4)+' '+(side.tone-12)+')'}
        stroke="#c6c6ae" strokeWidth="1.8" strokeLinejoin="round"/>
      {side.dots.map((points,index)=><polygon key={index} points={points} fill={side.face===1?'#ac5548':'#364139'}/>)}
    </g>)}
  </svg>
}
