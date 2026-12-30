import { useState } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import { catalog, normalizeSearch } from '../lib/catalog'
import { atlas } from '../data/chemistry/atlas'
import { mathNotes } from '../data/math/notes'
import { physicsNotes } from '../data/physics/notebook'
import './mathReading.css'

type Course='math'|'physics'|'chemistry'
const index=catalog.flatMap(row=>{
  const subject=row.book.subject
  const points=subject==='chemistry'?atlas[row.number].groups.flatMap(group=>group.points)
    :(subject==='math'?mathNotes:physicsNotes)[row.number].points
  const text=normalizeSearch([row.number,row.book.title,row.section.title,row.chapter.title,row.readingText].join(' '))
  return [{...row,text,points}]
})

export function NoteLookup({subject}:{subject:Course}){
  const [params,setParams]=useSearchParams()
  const [initiallyOpen]=useState(()=>params.has('notes')||params.has('volume'))
  const math=subject==='math'
  const chemistry=subject==='chemistry'
  const name=math?'数学':chemistry?'化学':'物理'
  const rows=index.filter(r=>r.book.subject===subject)
  const books=[...new Set(rows.map(r=>r.book))]
  const [volume,setVolume]=useState(()=>books.find(book=>book.id===params.get('volume'))?.id??'')
  const [query,setQuery]=useState(()=>params.get('notes')??'')
  const terms=normalizeSearch(query).split(/\s+/).filter(Boolean)
  const matches=rows.filter(r=>(!volume||volume===r.book.id)&&terms.every(term=>r.text.includes(term)))
  function filter(text:string,book:string){
    setVolume(book)
    setQuery(text)
    const next=new URLSearchParams(params)
    if(text)next.set('notes',text)
    else next.delete('notes')
    if(book)next.set('volume',book)
    else next.delete('volume')
    setParams(next,{replace:true})
  }
  return <details className="note-lookup" open={initiallyOpen}>
    <summary>{math?'按册和知识点找课':chemistry?'按单元翻笔记 · 查找知识点':'按章节和知识点找课'}</summary>
    <div className="math-filter">
      <select aria-label={'选择'+name+'分册'} value={volume} onChange={e=>filter(query,e.target.value)}>
        <option value="">{math?'全部六册':chemistry?'全部两册':'全部三册'}</option>
        {books.map(book=><option key={book.id} value={book.id}>{book.title}</option>)}
      </select>
      <input type="search" aria-label={'查找'+name+'笔记'} value={query}
        placeholder={math?'试试 绝对值 距离':chemistry?'试试 溶液 析晶':'试试 浮力 溢水杯'} onChange={e=>filter(e.target.value,volume)}/>
    </div>
    <small>空格分隔多个关键词。复制当前网址可分享筛选结果。</small>
    <div className="note-count">
      <span role="status">找到 {matches.length} 节</span>
      {(volume||query)&&<button className="text-link" onClick={()=>filter('','')}>清除筛选</button>}
    </div>
    {!matches.length&&<p>可以先删去一个关键词，或切换到全部分册。</p>}
    {matches.map(({number,section,book,chapter,path,points},i)=>{
      let hit: [string,string]|undefined
      let bestScore=0
      if(terms.length)for(const point of points){
        const text=normalizeSearch(point.join(' '))
        const score=terms.filter(term=>text.includes(term)).length
        if(score>bestScore){bestScore=score;hit=point}
      }
      return <div key={path}>
        {!math&&matches[i-1]?.chapter!==chapter&&<h3>第 {chapter.number} {chemistry?'单元':'章'} · {chapter.title}</h3>}
        <Link className={chemistry?'reading-row phys-row':'phys-row'} to={path}>
          <small>{book.title}{math?' · '+chapter.title:''}</small>
          <b>{number}　{section.title}</b>
          <small>{points.map(([label])=>label).join(' · ')}</small>
          {hit&&<span className="note-excerpt">{hit[0]}　{hit[1]}</span>}
        </Link>
      </div>
    })}
  </details>
}
