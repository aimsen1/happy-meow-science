import { useState, type CSSProperties } from 'react'
import { Maximize2 } from 'lucide-react'
import type { LessonPhoto, PhotoAnnotation } from '../types/curriculum'
import { Dialog } from './Dialog'
import './photoAnnotations.css'

interface PhotoFigureProps {
  photo: LessonPhoto
  label?: string
  points?: readonly PhotoAnnotation[]
}

export function PhotoFigure({ photo, label = '照片', points }: PhotoFigureProps) {
  const [zoom, setZoom] = useState(false)
  const [detail, setDetail] = useState(false)
  const [selected, setSelected] = useState<number>()
  const src = import.meta.env.BASE_URL + photo.file
  const activePoint = selected === undefined ? undefined : points?.[selected]
  const credit = <small className="photo-credit"><a href={photo.source} target="_blank" rel="noreferrer">{photo.author} · {photo.sourceName ?? 'Wikimedia Commons'}</a>
    {photo.licenseUrl ? <a href={photo.licenseUrl} target="_blank" rel="noreferrer">{photo.license}</a> : <span>{photo.license}</span>}</small>
  const renderImage = (enlarged: boolean) => {
    const img = <img src={src} alt={photo.alt} width={photo.width} height={photo.height} loading={enlarged ? undefined : 'lazy'} decoding="async"/>
    if (!points?.length) return img
    return <>
      <div className={enlarged && detail ? 'photo-pan' : undefined}
        tabIndex={enlarged && detail ? 0 : undefined} role={enlarged && detail ? 'region' : undefined}
        aria-label={enlarged && detail ? '放大区域，可滑动或用方向键查看' : undefined}>
        <div className="photo-reading-frame" style={{ '--photo-ratio': photo.width / photo.height } as CSSProperties}>
          {img}
          {points.map((point, index) => <button key={point.label} type="button" className="photo-marker"
            style={{ left: point.x + '%', top: point.y + '%' }}
            aria-label={`${index + 1} · ${point.label}`} aria-pressed={selected === index}
            onClick={() => setSelected(current => current === index ? undefined : index)}>
            {index + 1}
          </button>)}
        </div>
      </div>
      <p className="photo-reading-note" role="status">
        {activePoint ? <><strong>{activePoint.label}</strong> {activePoint.description}</> : '点图上的数字，找一找史料里的线索。'}
      </p>
    </>
  }
  const zoomButton = <button type="button" className="photo-open" aria-label={'放大' + label + '：' + photo.alt} onClick={() => setZoom(true)}>
    {!points?.length && renderImage(false)}
    <span><Maximize2 size={14} aria-hidden="true"/>放大{label}</span>
  </button>
  return <>
    <figure className="photo-figure">
      {!!points?.length && renderImage(false)}
      {zoomButton}
      <figcaption>{photo.caption}{credit}</figcaption>
    </figure>
    {zoom && <Dialog title={label === '照片' ? '实物照片' : label} close={() => { setZoom(false); setDetail(false) }}>
      {!!points?.length && <button type="button" className="btn-outline zoom-detail" aria-pressed={detail}
        onClick={() => setDetail(current => !current)}>{detail ? '恢复全图' : '放大细节'}</button>}
      {detail && <p className="photo-reading-note">滑动图片或用方向键查看，数字仍可点选。</p>}
      <figure className="photo-figure photo-expanded">
        {renderImage(true)}
        <figcaption>{photo.caption}{credit}</figcaption>
      </figure>
    </Dialog>}
  </>
}
