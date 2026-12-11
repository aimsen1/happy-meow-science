import { useState } from 'react'
import { historyArchive } from '../data/history/exhibits'
import type { HistoryEvent } from '../data/history/types'
import { PhotoFigure } from './PhotoFigure'

export function HistoryArchive({ event }: { event: HistoryEvent }) {
  const views = historyArchive(event)
  const [index, setIndex] = useState(0)
  const active = views[index]

  return <div className="history-photo" role="group" aria-label="史料图">
    {views.length > 1 && <div className="history-archive-views" role="group" aria-label="切换史料">
      {views.map((view, i) => <button key={view.label} className="btn-outline" type="button"
        aria-pressed={index === i} onClick={() => setIndex(i)}>{view.label}</button>)}
    </div>}
    <PhotoFigure key={active.label} photo={active.photo} points={active.points} label="史料"/>
  </div>
}
