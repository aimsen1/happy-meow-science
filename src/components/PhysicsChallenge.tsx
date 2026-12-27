import { useState } from 'react'
import { Link } from 'react-router-dom'
import { puzzles } from '../data/math/puzzles'
import { challenges } from '../data/physics/challenges'
import type { AnimationId } from './animations/registry'
import './physicsNotebook.css'

export function PhysicsChallenge({id}:{id:AnimationId}){
  const math=puzzles[id]
  const item=math??challenges[id]
  const [choice,setChoice]=useState<number>()
  if(!item) return null
  return <section className="physics-task">
    <small>趣味{math?'数学':'物理'} · 先预测，再用下方实验验证</small>
    <h3>{item.title}</h3>
    <p>{item.question}</p>
    <div className="phys-links" role="group" aria-label={item.question}>
      {item.options.map((label,i)=><button type="button" key={label} aria-pressed={choice===i}
        className={choice===i?'btn-fill':'btn-outline'} onClick={()=>setChoice(i)}>{label}</button>)}
    </div>
    <p><b>对照任务　</b>{item.task}</p>
    {choice!==undefined&&<p role="status"><b>{choice===item.correct?'预测正确。':'再看看两次的条件。'}</b>{item.reason}</p>}
    <Link className="text-link" to={math?'/subject/math/fun':'/subject/physics/fun'}>换个趣味问题</Link>
  </section>
}
