import { useState } from 'react'
import { Maximize2 } from 'lucide-react'
import type { LessonPhoto } from '../types/curriculum'
import { Dialog } from './Dialog'

export function PhotoFigure({ photo }: { photo: LessonPhoto }) {
  const [zoom,setZoom] = useState(false)
  const src = import.meta.env.BASE_URL+photo.file
  const credit = <small className="photo-credit"><a href={photo.source} target="_blank" rel="noreferrer">{photo.author} · Wikimedia Commons</a>
    {photo.licenseUrl ? <a href={photo.licenseUrl} target="_blank" rel="noreferrer">{photo.license}</a> : <span>{photo.license}</span>}</small>
  return <>
    <figure className="photo-figure">
      <button className="photo-open" aria-label={'放大照片：'+photo.alt} onClick={()=>setZoom(true)}>
        <img src={src} alt={photo.alt} width={photo.width} height={photo.height} loading="lazy" decoding="async"/>
        <span><Maximize2 size={14} aria-hidden="true"/>放大照片</span>
      </button>
      <figcaption>{photo.caption}{credit}</figcaption>
    </figure>
    {zoom&&<Dialog title="实物照片" close={()=>setZoom(false)}>
      <figure className="photo-figure photo-expanded"><img src={src} alt={photo.alt} width={photo.width} height={photo.height}/>
        <figcaption>{photo.caption}{credit}</figcaption>
      </figure>
    </Dialog>}
  </>
}
