import { useRef, useState } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import { experimentVideos, type ExperimentVideo } from '../data/chemistry/videos'
import { chemistryResourcePath } from '../data/chemistry/resourceLinks'
import { ChemLessonLink, ChemistryResourceFrame } from './ChemistryResourceFrame'

const clock = (seconds:number) => Math.floor(seconds/60)+':'+String(seconds%60).padStart(2,'0')
const videoBase = import.meta.env.BASE_URL+'chemistry/videos/'

function VideoPlayer({clip}:{clip:ExperimentVideo}) {
  const video=useRef<HTMLVideoElement>(null)
  const pending=useRef<number>()
  const [error,setError]=useState(false)
  const [cue,setCue]=useState<(typeof clip.cues)[number]>()
  function seek(item:(typeof clip.cues)[number]) {
    setCue(item)
    const player=video.current
    if (!player) return
    if (player.readyState===0) {
      pending.current=item[0]
      player.preload='metadata'
      player.load()
    } else {
      player.currentTime=item[0]
    }
  }
  return <article className="book-volume chem-card chem-video-card">
    <h2>{clip.title}</h2>
    <p>{clip.introduction}</p>
    <video ref={video} src={videoBase+clip.id+'.mp4'} poster={videoBase+clip.id+'.jpg'} controls preload="none" playsInline aria-label={clip.title}
      onError={()=>setError(true)} onLoadedMetadata={()=>{
        if (video.current&&pending.current!==undefined) video.current.currentTime=pending.current
        pending.current=undefined
      }}/>
    {error&&<p role="alert">视频加载失败，可<a className="text-link" href={clip.source} target="_blank" rel="noreferrer">打开原始视频</a>。</p>}
    <h3>中文导看</h3>
    <div className="chem-video-cues">{clip.cues.map(item=><button key={item[0]} type="button" className="btn-outline" aria-pressed={cue===item} onClick={()=>seek(item)}>
      <span>{clock(item[0])}</span>{item[1]}
    </button>)}</div>
    {cue&&<p role="status" className="chem-cue-note">{cue[2]}</p>}
    <h3>看完想一想</h3>
    <ol className="chem-video-questions">{clip.questions.map(question=><li key={question}>{question}</li>)}</ol>
    <div className="volume-actions">
      <ChemLessonLink lesson={clip.lesson}/>
      {clip.lab&&<Link className="btn-outline" to={chemistryResourcePath('lab')+'?experiment='+clip.lab}>到虚拟实验台验证</Link>}
      {clip.id==='chromatography'&&<Link className="btn-outline" to="/animations/chromatography-lab">打开纸层析互动动画</Link>}
    </div>
    <p className="chem-reference-note">原作者 {clip.author} · <a className="text-link" href={clip.source} target="_blank" rel="noreferrer">原始视频</a> · <a className="text-link" href={clip.licenseUrl} target="_blank" rel="noreferrer">{clip.license}</a> · 本站转码与缩放</p>
  </article>
}

export function ChemistryVideos() {
  const [params,setParams]=useSearchParams()
  const clip=experimentVideos.find(item=>item.id===params.get('clip'))??experimentVideos[0]
  return <ChemistryResourceFrame resource="videos">
    <div className="chem-video-layout">
      <nav className="chem-video-list" aria-label="实拍实验">
        {experimentVideos.map(item=><button key={item.id} type="button" className="btn-outline" aria-pressed={clip===item} onClick={()=>setParams({clip:item.id})}>
          <strong>{item.title}</strong><small>{clock(item.duration)} · 实拍</small>
        </button>)}
      </nav>
      <VideoPlayer key={clip.id} clip={clip}/>
    </div>
  </ChemistryResourceFrame>
}
