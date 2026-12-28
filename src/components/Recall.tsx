import { Link } from 'react-router-dom'
import { recallQuestions } from '../data/recallQuestions'
import { useRef, useState } from 'react'
import type { Section } from '../types/curriculum'
import { FormulaText } from './FormulaText'
import './recall.css'

export interface Card {
  source?: {path:string;title:string}
  kind: string
  prompt: string
  answer: string
  detail?: string
  example?: string
}

export function makeDeck(section:Section):Card[] {
  const core = section.knowledge.filter(point=>point.core)
  const concepts = core.length ? core : section.knowledge.filter(point=>!point.inquiry)
  const cards:Card[] = concepts.map(point=>({
    kind:recallQuestions[point.title]?'先回答，再说明理由':'用自己的话解释，再举一个例子',
    prompt:recallQuestions[point.title] ?? point.title,
    answer:point.explanation,
    example:point.details?.[1],
    detail:point.details?.[0] || point.tip,
  }))
  for (const item of section.conceptComparisons ?? []) {
    cards.push({kind:'辨一辨',prompt:item.check.question,answer:item.check.answer,detail:item.criterion})
  }
  if (section.knowledgeCheck) cards.push({
    kind:'独立作答',prompt:section.knowledgeCheck.question,answer:section.knowledgeCheck.answer,
  })
  return cards
}

export function Recall({section,onPractice}:{section:Section;onPractice:()=>void}) {
  const [started,start] = useState(false)
  const [deck] = useState(()=>makeDeck(section))
  if (!deck.length) return null
  return <details className="recall" onToggle={e=>{if(e.currentTarget.open) start(true)}}>
    <summary>合上课本，试着回忆 <span>{deck.length} 张自测卡</span></summary>
    {started && <RecallRound deck={deck} onPractice={onPractice}/>}
  </details>
}

export function RecallRound({deck,onPractice,next}:{deck:Card[];onPractice?:()=>void;next?:string}) {
  const [round,setRound] = useState(deck)
  const [retry,setRetry] = useState<Card[]>([])
  const [index,setIndex] = useState(0)
  const [revealed,reveal] = useState(false)
  const [draft,write] = useState('')
  const heading = useRef<HTMLHeadingElement>(null)
  const card = round[index]
  function resetCard(){
    reveal(false)
    write('')
    heading.current?.focus({preventScroll:true})
    heading.current?.scrollIntoView?.({block:'nearest'})
  }
  function rate(again:boolean) {
    if (again) setRetry([...retry,card])
    setIndex(index+1)
    resetCard()
  }
  function restart(cards:Card[]) {
    setRound(cards)
    setRetry([])
    setIndex(0)
    resetCard()
  }
  return <div className="recall-body">
      <div className="recall-meta">
        <span>{card ? '本轮第 '+(index+1)+' / '+round.length+' 张' : '本轮完成'}</span>
        <progress value={index} max={round.length} aria-label="本轮已自评卡片"/>
        <span>待重练 {retry.length}</span>
      </div>
      <h3 ref={heading} tabIndex={-1}>{card ? <><small>{card.kind}</small><FormulaText>{card.prompt}</FormulaText></>
        : '本轮能独立答出 '+(round.length-retry.length)+' 张，共 '+round.length+' 张'}</h3>
      {card ? <>
        <label>写下你的想法（选填，翻到下一张后清空）
          <textarea readOnly={revealed} rows={2} value={draft} onChange={e=>write(e.target.value)}/>
        </label>
        {!revealed ? <button className="btn-fill" onClick={()=>reveal(true)}>查看参考讲解</button>
          : <>
            <div role="status" tabIndex={-1} ref={node=>node?.focus()} className="recall-answer">
              <p><FormulaText>{card.answer}</FormulaText></p>
              {card.detail && <p><FormulaText>{card.detail}</FormulaText></p>}
              {card.example && <p><b>举个例子　</b><FormulaText>{card.example}</FormulaText></p>}
              {card.source && <Link className="text-link" to={card.source.path}>回看课时 · {card.source.title}</Link>}
            </div>
            <div className="recall-actions">
              <button className="btn-outline" onClick={()=>rate(true)}>还要再练</button>
              <button className="btn-fill" onClick={()=>rate(false)}>能独立答出</button>
            </div>
          </>}
      </> : <>
        {retry.length>0 && <ul>{retry.map((item,i)=><li key={i}><FormulaText>{item.prompt}</FormulaText></li>)}</ul>}
        <div className="recall-actions">
          {retry.length>0 && <button className="btn-fill" onClick={()=>restart(retry)}>只重练这 {retry.length} 张</button>}
          <button className="btn-outline" onClick={()=>restart(deck)}>{next?'重练本章全部':'重练本节全部'}</button>
          {onPractice && <button className="text-link" onClick={onPractice}>去做分层习题</button>}
          {next && <Link className="btn-fill" to={next}>换一章</Link>}
        </div>
      </>}
      <small>自评只在当前练习中有效，不改变错题本和课时进度。</small>
    </div>
}
