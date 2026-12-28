import { useState } from 'react'
import { Link } from 'react-router-dom'
import { historyPairs, type HistoryPair } from '../data/history/pairs'
import { historyEventPath, scienceHistories } from '../data/history'
import { historySubjects } from '../data/history/types'
import { subjects } from '../data/subjects'
import { FormulaText } from './FormulaText'
import './historyPair.css'

const allStories = historySubjects.flatMap(subject=>scienceHistories[subject].events.map(event=>({
  event, name:subjects.find(item=>item.id===subject)!.name,
  path:historyEventPath(subject,event.id),
})))

function Compare({pair,story}:{pair:HistoryPair;story:string}){
  const [choice,select] = useState<boolean>()
  const [started,start] = useState(false)
  return <details className="history-pair" onToggle={e=>{if(e.currentTarget.open) start(true)}}>
    <summary>跨学科对读 · {pair.theme}</summary>
    {started && <div className="pair-body">
      <div className="pair-clues">{[pair.left,pair.right].map(([id,clue])=>{
        const { event, name, path } = allStories.find(item=>item.event.id===id)!
        return <section key={id}>
          <small>{name} · {event.date}</small>
          <h4><FormulaText>{event.title}</FormulaText></h4>
          <p><FormulaText>{clue}</FormulaText></p>
          <div>
            {story!==id && <Link className="text-link" to={path}>读另一篇故事</Link>}
            <a className="text-link" href={event.source[1]} target="_blank" rel="noreferrer"
              aria-label={'查看来源 · '+event.source[0]}>查看来源</a>
          </div>
        </section>
      })}</div>
      <fieldset>
        <legend>这两条线索支持下面的说法吗？</legend>
        <p><FormulaText>{pair.claim}</FormulaText></p>
        {[true,false].map(value=><button key={String(value)} className="btn-outline"
          aria-pressed={choice===value} onClick={()=>select(value)}>{value?'支持':'证据不足'}</button>)}
      </fieldset>
      {choice!==undefined && <div role="status">
        <b>{choice===pair.supported?'判断正确。':'再比较一下。'}{pair.supported?'两条线索都能支持这个说法。':'这句话超出了证据能说明的范围。'}</b>
        <p><FormulaText>{pair.reason}</FormulaText></p>
        <button className="text-link" onClick={()=>select(undefined)}>收起解析，重新判断</button>
      </div>}
    </div>}
  </details>
}

export function HistoryPairs({story}:{story:string}){
  return <>{historyPairs.filter(pair=>pair.left[0]===story||pair.right[0]===story)
    .map(pair=><Compare key={story+pair.theme} story={story} pair={pair}/>)}</>
}
