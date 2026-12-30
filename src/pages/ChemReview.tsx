import { useState } from 'react'
import { Link } from 'react-router-dom'
import { ChemistryReasoning } from '../components/ChemistryReasoning'
import { useStudy } from '../hooks/useStudy'
import { catalog } from '../lib/catalog'

const cases=catalog.filter(r=>r.section.chemistryCase)

export default function ChemReview(){
  const {chemReview=[]}=useStudy()
  const [selected,select]=useState('')
  const rows=chemReview.map(n=>cases.find(r=>r.number===n)!)
  const row=rows.find(r=>r.number===selected)??rows[0]
  return <article className="chem-retry">
    <Link className="text-link" to="/subject/chemistry">← 返回化学</Link>
    <h1>化学回练</h1>
    <p role="status">待回练 {rows.length} 道 · 课内判断选错后自动收录，答对并选择「已弄懂」后移出。</p>
    {row?<div>
      <label>选择题目
        <select value={row.number} onChange={event=>select(event.target.value)}>
          {rows.map(r=><option key={r.number} value={r.number}>{r.number}　{r.section.chemistryCase!.title}</option>)}
        </select>
      </label>
      <ChemistryReasoning key={row.number} number={row.number} activity={row.section.chemistryCase!} review/>
      <div className="chem-retry-links">
        <Link className="text-link" to={row.path}>回看课时 · {row.section.title}</Link>
        {rows.length>1&&<button className="btn-outline" onClick={()=>select(rows[(rows.indexOf(row)+1)%rows.length].number)}>先练下一题</button>}
      </div>
    </div>:<p>暂时没有待回练题。可以从课时里的「想一想，再验证」加入想复习的题目。</p>}
    <div className="chem-retry-links">
      <Link className="btn-outline" to="/mistakes">我的错题本与备份</Link>
      <Link className="btn-outline" to="/reasoning/chemistry">练习化学推理</Link>
    </div>
  </article>
}
