import { useState } from 'react'
import { reasoning, reasoningPath } from '../data/reasoning'
import { graphs, graphPath } from '../data/graphs'
import { Link } from 'react-router-dom'
import { mathNotes } from '../data/math/notes'
import { puzzles } from '../data/math/puzzles'
import { animationTopics } from '../data/animationTopics'
import { catalog, normalizeSearch } from '../lib/catalog'
import { isAnimation } from './animations/registry'
import './physicsNotebook.css'
import './mathReading.css'

const rows=catalog.filter(row=>row.book.subject==='math')
const count=Object.values(mathNotes).flatMap(n=>n.points).length
export function MathIndex(){
  const [query,search]=useState('')
  const [volume,select]=useState('')
  const matches=rows.filter(r=>(!volume||volume===r.book.id)&&normalizeSearch([r.number,r.section.title,r.chapter.title,r.readingText].join(' ')).includes(normalizeSearch(query.trim())))
  return <section className="phys-notes math-index">
    <small>七至九年级 · 29 章 · 89 节 · {count} 条笔记</small>
    <h2>数学逐点读</h2>
    <p>先独立想一想，卡住时看提示。完成后再核对推理和适用条件。</p>
    <div className="phys-links">
      <Link className="btn-fill" to="/subject/math/fun">趣味数学</Link>
      <Link className="btn-outline" to="/subject/math/history">数学史</Link>
      <Link className="btn-outline" to="/animations?subject=math">数学实验室</Link>
    </div>
    <details>
      <summary>按册和知识点找课</summary>
      <div className="math-filter">
        <select aria-label="选择数学分册" value={volume} onChange={e=>select(e.target.value)}>
          <option value="">全部六册</option>
          {[...new Set(rows.map(r=>r.book))].map(book=><option key={book.id} value={book.id}>{book.title}</option>)}
        </select>
        <input type="search" aria-label="查找数学笔记" value={query} placeholder="试试 增根、判别式、垂径定理" onChange={e=>search(e.target.value)}/>
      </div>
      <p role="status">找到 {matches.length} 节</p>
      {matches.map(({number,section,book,chapter,path})=><Link key={path} className="phys-row" to={path}>
        <small>{book.title} · {chapter.title}</small>
        <b>{number}　{section.title}</b>
        <small>{mathNotes[number].points.map(([title])=>title).join(' · ')}</small>
      </Link>)}
    </details>
  </section>
}

export function MathReading({number,ids}:{number:string;ids:string[]}){
  const note=mathNotes[number]
  return <section key={number} className="phys-notes math-reading">
    <small>数学逐点读 · {number}</small>
    <h3>{note.question}</h3>
    <details className="phys-solve"><summary>给我一点提示</summary>{note.hint}</details>
    <details className="phys-solve"><summary>核对推理过程</summary>{note.answer}</details>
    {reasoning.filter(r=>r.subject==='math'&&r.number===number).map(r=><div key={r.number}>
      <Link className="text-link" to={reasoningPath(r)}>逐步推理 · {r.title}</Link>
    </div>)}
    {graphs.filter(g=>[g.math,g.extra].includes(number)).map(g=><div key={g.id}><Link className="text-link" to={graphPath(g.id)}>读图探究 · {g.title}</Link></div>)}
    <dl>{note.points.map(([name,text])=><div key={name}><dt>{name}</dt><dd>{text}</dd></div>)}</dl>
    {ids.some(isAnimation)&&<div className="phys-links">{ids.filter(isAnimation).map(id=>
      <Link className="text-link" key={id} to={'/animations/'+id}>动手验证 · {animationTopics[id]}</Link>)}</div>}
  </section>
}

export function MathFun(){
  return <section>
    <Link className="text-link" to="/subject/math">返回数学教材</Link>
    <h1>趣味数学</h1>
    <p>从取水路线、积木和影子出发。先选一个答案，再动手找证据。</p>
    <div className="subject-grid">
      {Object.keys(puzzles).filter(isAnimation).map((id,i)=><Link className="subject-card math" key={id} to={'/animations/'+id}>
        <div className="card-top"><small>第 {i+1} 站 · {animationTopics[id]}</small>
          <h3>{puzzles[id]!.title}</h3><p>{puzzles[id]!.question}</p>
        </div>
        <div className="card-bottom">开始挑战 →</div>
      </Link>)}
    </div>
  </section>
}
