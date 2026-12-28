import { useState } from 'react'
import { Link } from 'react-router-dom'
import type { lessonsForLab } from '../lib/labLessons'
import { FormulaText } from './FormulaText'
import './labReview.css'

export function LabReview({lessons}:{lessons:ReturnType<typeof lessonsForLab>}){
  const [path,select]=useState(lessons[0]?.path)
  const [open,setOpen]=useState(false)
  const row=lessons.find(r=>r.path===path)
  if(!row) return null
  const {section,book,number}=row
  const map=section.lessonMap
  return <details className="book-volume lab-review" onToggle={e=>setOpen(e.currentTarget.open)}>
    <summary>复习关联知识 · {section.title}</summary>
    {open && <>
      {lessons.length>1 && <label>切换课时
        <select value={path} onChange={e=>select(e.target.value)}>
          {lessons.map(r=><option key={r.path} value={r.path}>{r.book.title} · {r.number} {r.section.title}</option>)}
        </select>
      </label>}
      <small>{book.title} · {number}</small>
      <p><FormulaText>{map?.takeaway??section.knowledge[0].explanation}</FormulaText></p>
      {map && <dl>{map.nodes.map(([name,body])=><div key={name}>
        <dt><FormulaText>{name}</FormulaText></dt>
        <dd><FormulaText>{body}</FormulaText></dd>
      </div>)}</dl>}
      <div className="volume-actions">
        <Link className="text-link" to={path}>阅读完整知识点</Link>
        {section.exercises.length>0 && <Link className="text-link" to={path+'&tab=practice'}>做本课习题</Link>}
        {section.pitfalls.length>0 && <Link className="text-link" to={path+'&tab=pitfalls'}>看易错题型</Link>}
      </div>
      <small>切换上方课时可保留下方实验状态。离开本页前请先保存需要的读数。</small>
    </>}
  </details>
}
