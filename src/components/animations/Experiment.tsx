import { Suspense, useEffect, useRef, useState } from 'react'
import { AfterExperiment, PhysicsChallenge } from '../PhysicsChallenge'
import { Maximize, Minimize } from 'lucide-react'
import { registry,type AnimationId } from './registry'
import { animationTopics } from '../../data/animationTopics'

export function Experiment({id}:{id:AnimationId}){
  const frame=useRef<HTMLElement>(null)
  const [native,setNative]=useState(false),[expanded,setExpanded]=useState(false)
  const full=native||expanded
  const {Component}=registry[id]
  useEffect(()=>{
    const change=()=>setNative(document.fullscreenElement===frame.current)
    const key=(e:KeyboardEvent)=>{if(e.key==='Escape')setExpanded(false)}
    document.addEventListener('fullscreenchange',change)
    window.addEventListener('keydown',key)
    return ()=>{document.removeEventListener('fullscreenchange',change);window.removeEventListener('keydown',key)}
  },[])
  async function toggle(){
    if(native){await document.exitFullscreen();return}
    if(expanded){setExpanded(false);return}
    if(!frame.current?.requestFullscreen){setExpanded(true);return}
    try {await frame.current.requestFullscreen()}catch{setExpanded(true)}
  }
  return <section className={'experiment'+(expanded?' expanded':'')} data-experiment={id} ref={frame}>
    <div className="experiment-title"><h2>{animationTopics[id]}</h2><button className="btn-outline" onClick={toggle}>{full?<Minimize size={16}/>:<Maximize size={16}/>}
      {full?'退出全屏':'全屏演示'}</button></div>
    {registry[id].subject!=='chemistry'&&<PhysicsChallenge id={id} key={id}/>}
    <Suspense fallback={<p>正在加载实验…</p>}><Component/></Suspense>
    <AfterExperiment key={'after-'+id} id={id}/>
  </section>
}
