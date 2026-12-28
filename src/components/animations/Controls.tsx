import { useEffect, useRef, useState, type PointerEvent } from 'react'
import { Play, Pause, RotateCcw } from 'lucide-react'

export const clamp = (n: number, low: number, high: number) => Math.max(low, Math.min(high, n))
export const fmt = (n: number) => Number(n.toFixed(2)).toString()
export function Slider({ label, value, min, max, step=1, unit='', change, digits=2 }: {
  label:string; value:number; min:number; max:number; step?:number; unit?:string; digits?:number; change:(v:number)=>void
}) {
  return <label className="lab-slider"><span>{label}<b>{Number(value.toFixed(digits))} {unit}</b></span><input type="range" aria-label={label}
    min={min} max={max} step={step} value={value} onChange={e=>change(Number(e.target.value))}/></label>
}
export function useTimeline(duration=4000) {
  const [progress,setProgress]=useState(0)
  const [playing,setPlaying]=useState(false)
  const start=useRef(0)
  const direction=useRef(1)
  useEffect(()=>{
    if(!playing) return
    let frame:number
    const since=performance.now()
    function tick(now:number) {
      const value=clamp(start.current+direction.current*(now-since)/duration,0,1)
      setProgress(value)
      if(value===(direction.current>0?1:0)) setPlaying(false)
      else frame=requestAnimationFrame(tick)
    }
    frame=requestAnimationFrame(tick)
    return ()=>cancelAnimationFrame(frame)
  },[playing,duration])
  function seek(value:number){setPlaying(false);setProgress(value)}
  function toggle(reverse=false){
    if(playing){setPlaying(false);return}
    direction.current=reverse?-1:1
    start.current=reverse?(progress<=0?1:progress):(progress>=1?0:progress)
    setPlaying(true)
  }
  return {progress,playing,seek,toggle}
}
export function Playback({time,label='演示进度',step=1}:{time:ReturnType<typeof useTimeline>;label?:string;step?:number}) {
  return <div className="playback"><button className="btn-fill" onClick={()=>time.toggle()}>{time.playing?<Pause size={16}/>:<Play size={16}/>}
    {time.playing?'暂停':time.progress>=1?'重新播放':'播放演示'}</button><button className="btn-outline" onClick={()=>time.seek(0)}><RotateCcw size={15}/>复位</button>
    <Slider label={label} value={Math.round(time.progress*100/step)*step} min={0} max={100} step={step} unit="%" change={v=>time.seek(v/100)}/></div>
}
export function pointerPosition(e:PointerEvent<SVGElement>) {
  const svg=e.currentTarget.ownerSVGElement!
  return new DOMPoint(e.clientX,e.clientY).matrixTransform(svg.getScreenCTM()!.inverse())
}
