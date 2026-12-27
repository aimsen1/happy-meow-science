import { useState } from 'react'
import { Link } from 'react-router-dom'
import type { Book, Chapter } from '../types/curriculum'
import { diagnosisLessons } from '../lib/diagnosis'
import { FormulaText } from './FormulaText'
import './diagnosis.css'

export function DiagnosisIndex({book}:{book:Book}){
  const items = diagnosisLessons.filter(item=>item.book===book)
  if(!items.length) return null
  return <details className="diagnosis-index">
    <summary>每章一道错因诊断 · {items.length} 题</summary>
    <div>{items.map(({chapter,task,path})=><Link to={path} key={chapter.id}>
      <span>{chapter.number}</span>{task.title}
    </Link>)}</div>
  </details>
}

export function DiagnosisPanel({chapter}:{chapter:Chapter}){
  const [choice,select] = useState<number>()
  const [explained,explain] = useState(false)
  const [checked,check] = useState(false)
  const lesson = diagnosisLessons.find(item=>item.chapter===chapter)
  if(!lesson) return null
  const {task,section,path,book} = lesson
  const first = choice===task.error
  const show = first || explained
  const items = diagnosisLessons.filter(item=>item.book===book)
  const next = items[(items.indexOf(lesson)+1)%items.length]
  return <section className="diagnosis" aria-label="本章错因诊断">
    <small>本章错因诊断 · {section.title}</small>
    <h3>{task.title}</h3>
    <p><FormulaText>{task.prompt}</FormulaText></p>
    <fieldset>
      <legend>下面的解答有误。哪一步最先出错？</legend>
      {task.steps.map((line,i)=><button className={show && task.error===i+1?'diagnosis-error':''}
        key={i} aria-pressed={choice===i+1} onClick={()=>{select(i+1);explain(false);check(false)}}>
        <b>第 {i+1} 步</b><span><FormulaText>{line}</FormulaText></span>
      </button>)}
    </fieldset>
    <div aria-live="polite">
      {!show && choice!==undefined && <p>{choice<task.error?'这一步仍然成立，再检查它后面的推理。':'前面已经出了错。往回检查，找出最早不能成立的一步。'}</p>}
      {show && <div className="diagnosis-fix">
        <strong>{first?'找对了！':''}第 {task.error} 步最先出错</strong>
        <p><FormulaText>{task.correction}</FormulaText></p>
        <h4>换个条件</h4>
        <p><FormulaText>{task.check}</FormulaText></p>
        <button className="text-link" aria-expanded={checked} onClick={()=>check(!checked)}>{checked?'收起变式解析':'看变式解析'}</button>
        {checked && <p><FormulaText>{task.answer}</FormulaText></p>}
      </div>}
    </div>
    <div className="diagnosis-tools">
      {!show && <button className="text-link" onClick={()=>explain(true)}>直接看纠错过程</button>}
      {(choice!==undefined || show) && <button className="btn-outline" onClick={()=>{select(undefined);explain(false);check(false)}}>重新判断</button>}
      <Link className="text-link" to={path.replace('&tab=pitfalls','')}>回看相关知识点</Link>
      {show && items.length>1 && <Link className="text-link" to={next.path}>{next===items[0]?'回到本册首题':'下一章诊断'} · {next.task.title}</Link>}
    </div>
  </section>
}
