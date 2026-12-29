import { useState } from 'react'
import { reasoning, reasoningPath } from '../data/reasoning'
import { graphs, graphPath } from '../data/graphs'
import { Link } from 'react-router-dom'
import { catalog, normalizeSearch } from '../lib/catalog'
import { physicsNotes } from '../data/physics/notebook'
import { physicsHistory } from '../data/history/physics'
import { animationTopics } from '../data/animationTopics'
import { isAnimation } from './animations/registry'
import './physicsNotebook.css'

const rows = catalog.filter(r=>r.book.subject==='physics')
export function PhysicsIndex() {
  const [query,setQuery]=useState('')
  const term=normalizeSearch(query.trim())
  const matches=rows.filter(r=>normalizeSearch([r.number,r.section.title,r.chapter.title,r.readingText].join(' ')).includes(term))
  return <section className="phys-notes">
    <small>八年级上、下册 · 九年级全一册</small>
    <h2>物理逐点读</h2>
    <p>22 章 · {rows.length} 节 · {Object.values(physicsNotes).flatMap(n=>n.points).length} 条笔记</p>
    <div className="phys-links">
      <Link className="btn-fill" to="/subject/physics/fun">趣味物理 · 先猜再试</Link>
      <Link className="btn-outline" to="/animations?subject=physics">全部物理实验</Link>
    </div>
    <details>
      <summary>按章节和知识点找课</summary>
      <input type="search" aria-label="查找物理笔记" placeholder="试试 力臂、焦距、磁偏角" value={query} onChange={e=>setQuery(e.target.value)}/>
      <p role="status">找到 {matches.length} 节</p>
      {rows.filter(r=>r.section===r.chapter.sections[0]).map(({chapter})=>{
        const group=matches.filter(r=>r.chapter===chapter)
        return group.length>0&&<div key={chapter.id}>
          <h3>第 {chapter.number} 章 · {chapter.title}</h3>
          {group.map(({number,path,section})=><Link key={path} className="phys-row" to={path}>
            <b>{number}　{section.title}</b>
            <small>{physicsNotes[number].points.map(([label])=>label).join(' · ')}</small>
          </Link>)}
        </div>
      })}
    </details>
  </section>
}

export function PhysicsNotebook({number,ids}:{number:string;ids:string[]}) {
  const note=physicsNotes[number]
  const stories=physicsHistory.events.filter(({lesson:[,ch,s]})=>ch+'.'+s===number)
  return <section className="phys-notes">
    <small>物理逐点读　/　{number}</small>
    <h3>{note.question}</h3>
    <details className="phys-solve"><summary>想好了吗？看推理过程</summary>{note.answer}</details>
    {reasoning.filter(r=>r.subject==='physics'&&r.number===number).map(r=><div key={r.number}>
      <Link className="text-link" to={reasoningPath(r)}>逐步推理 · {r.title}</Link>
    </div>)}
    {graphs.filter(g=>g.physics===number).map(g=><div key={g.id}><Link className="text-link" to={graphPath(g.id)}>读图探究 · {g.title}</Link></div>)}
    <dl>{note.points.map(([name,text])=><div key={name}><dt>{name}</dt><dd>{text}</dd></div>)}</dl>
    <div className="phys-links">
      {ids.filter(isAnimation).map(id=><Link key={id} className="text-link" to={'/animations/'+id}>动手验证 · {animationTopics[id]}</Link>)}
      {stories.map(s=><Link key={s.id} className="text-link" to={'/subject/physics/history?event='+s.id}>物理史 · {s.title}</Link>)}
    </div>
  </section>
}
