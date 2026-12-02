import { useEffect, useRef, useState } from 'react'
import { Volume2, VolumeX } from 'lucide-react'
import { fmt, Slider } from './Controls'
import './physicsScenes.css'

type Voice='reference'|'compare'
function waveform(baseline:number, height:number, hz:number) {
  return Array.from({length:241},(_,i)=>(51+455*i/240)+','+
    (baseline-height*Math.sin(2*Math.PI*hz*.01*i/240))).join(' ')
}

export function SoundLab() {
  const [frequency,setFrequency]=useState(400)
  const [amplitude,setAmplitude]=useState(1.5)
  const [sample,setSample]=useState<Voice|null>(null)
  const [feedback,setFeedback]=useState('')
  const audio=useRef<AudioContext|null>(null)
  const source=useRef<{oscillator:OscillatorNode;gain:GainNode}|null>(null)
  const request=useRef(0)

  function stop() {
    const current=source.current
    if (!current) return
    current.oscillator.onended=null
    current.oscillator.stop()
    current.oscillator.disconnect()
    current.gain.disconnect()
    source.current=null
  }

  useEffect(()=>()=>{request.current++;stop();void audio.current?.close().catch(()=>{})},[])

  async function play(voice:Voice) {
    const id=++request.current
    stop()
    setSample(null)
    setFeedback('')
    if (voice===sample) return
    const Context=window.AudioContext ?? (window as Window&{webkitAudioContext?:typeof AudioContext}).webkitAudioContext
    if (!Context) {setFeedback('此浏览器无法播放实验音。仍可在波形上比较周期和振幅。');return}
    try {
      const context=audio.current??(audio.current=new Context())
      if (context.state!=='running') await context.resume()
      if (id!==request.current) return
      const oscillator=context.createOscillator()
      const gain=context.createGain()
      const now=context.currentTime
      oscillator.type='sine'
      oscillator.frequency.value=voice==='reference'?300:frequency
      const volume=.034*(voice==='reference'?1:amplitude)
      gain.gain.setValueAtTime(0,now)
      gain.gain.linearRampToValueAtTime(volume,now+.035)
      gain.gain.setValueAtTime(volume,now+.68)
      gain.gain.linearRampToValueAtTime(0,now+.8)
      oscillator.connect(gain).connect(context.destination)
      oscillator.onended=()=>{
        oscillator.disconnect()
        gain.disconnect()
        if (source.current?.oscillator===oscillator) {source.current=null;setSample(null)}
      }
      oscillator.start(now)
      oscillator.stop(now+.81)
      source.current={oscillator,gain}
      setSample(voice)
    } catch {
      if (id===request.current) setFeedback('试听未能启动。可再次点击，或继续观察波形。')
    }
  }

  return <div className="science-scene-lab">
    <div className="science-scene-grid sound-grid">
      <section className="science-instrument" aria-label="波形观察">
        <svg className="science-scene sound-scope" viewBox="0 0 557 274" role="img"
          aria-label="相同时间刻度下的参考振动和可调振动">
          <rect width="557" height="274" rx="12" fill="#172c2d"/>
          {Array.from({length:11},(_,i)=><g key={i}>
            <path className="scope-grid" d={'M'+(51+45.5*i)+' 25v207'}/>
            {i%2===0&&<text x={51+45.5*i} y="255" textAnchor="middle">{i}</text>}
          </g>)}
          {[42,64,109,137,160,207,230].map(y=><path key={y} className="scope-grid" d={'M51 '+y+'H506'}/>)}
          <path d="M51 83H506M51 182H506" stroke="#698887" strokeWidth="1"/>
          <polyline points={waveform(83,19,300)} className={'scope-wave reference'+(sample==='reference'?' active':'')}/>
          <polyline points={waveform(182,19*amplitude,frequency)} className={'scope-wave compare'+(sample==='compare'?' active':'')}/>
          {sample&&<path d={sample==='reference'?'M51 31v87':'M51 132v96'} className="scope-sweep"/>}
          <text x="52" y="23">参考 · 300 Hz</text><text x="52" y="128">待比较 · {frequency} Hz</text>
          <text x="524" y="255">ms</text>
        </svg>
        <div className="lab-readout science-live">
          <div><b>待比较周期</b>{fmt(1000/frequency)} ms</div><div><b>10 毫秒内的周期数</b>{fmt(frequency/100)}</div>
          <div><b>相对参考振幅</b>{fmt(amplitude)} 倍</div>
        </div>
      </section>
      <div className="science-instrument sound-controls">
        <div className="sound-speaker" data-playing={!!sample} aria-hidden="true">
          <div className="sound-driver"/><span/><span/><span/>
        </div>
        <div className="volume-actions sound-buttons">
          {([['reference','试听参考音'],['compare','试听待比较音']] as const).map(([id,label])=><button type="button"
            key={id} className={sample===id?'btn-fill':'btn-outline'} aria-pressed={sample===id} onClick={()=>void play(id)}>
            {sample===id?<VolumeX size={16} aria-hidden="true"/>:<Volume2 size={16} aria-hidden="true"/>}{label}
          </button>)}
        </div>
        <div className="lab-controls">
          <Slider label="待比较振动的频率" min={100} max={700} step={50} value={frequency} unit="Hz" change={setFrequency}/>
          <Slider label="待比较振动的振幅" min={.5} max={2} step={.1} value={amplitude} unit="相对单位" change={setAmplitude}/>
        </div>
        <p className="problem-lab-note" role="status">{feedback||'先只改频率，听音调差别。再保持频率不变，比较振幅与响度。'}</p>
      </div>
    </div>
    <p className="lab-note">试听使用短正弦波。扬声器的振动动画已放慢，示波器的横轴以毫秒计。</p>
  </div>
}
