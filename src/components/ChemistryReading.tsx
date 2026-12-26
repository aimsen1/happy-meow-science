import { useState } from 'react'
import { Link } from 'react-router-dom'
import { atlas, readingFor } from '../data/chemistry/atlas'
import { chemistryGallery } from '../data/chemistry/gallery'
import { chemistryLifeCases } from '../data/chemistry/lifeCases'
import { chemistryHistory } from '../data/history/chemistry'
import { catalog, normalizeSearch } from '../lib/catalog'
import { PhotoFigure } from './PhotoFigure'
import './chemistryReading.css'

const rows = catalog.filter(row => row.book.subject === 'chemistry')
const count = Object.values(atlas).flatMap(note => note.groups.flatMap(group => group.points)).length

export function ReadingIndex() {
  const [query, setQuery] = useState('')
  const term = normalizeSearch(query.trim())
  const matches = rows.filter(row => !term || normalizeSearch(row.number + " " + row.section.title + " " + row.chapter.title + " " + row.readingText).includes(term))
  return <section className="chem-reading reading-index">
    <h2>课本逐点读</h2>
    <p>人教版九年级 · 34 个课题与 8 个实验活动 · {count} 条笔记</p>
    <details>
      <summary>绪言 · 化学怎样研究身边的世界</summary>
      <p>沙子能变成透明玻璃吗？先查原料的<strong>组成</strong>，再比较玻璃中粒子的<strong>结构</strong>，测透光、硬度等<strong>性质</strong>，最后研究原料经历了怎样的<strong>变化</strong>。这四个角度贯穿两册书。</p>
      <p>古人靠烧陶、冶金积累经验。原子论和分子学说让人能用粒子解释变化，元素周期律让人能从位置推测性质。今天设计新材料，还要从原料开始减少有害物质和废弃物，这就是绿色化学的思路。</p>
      <Link className="text-link" to="/subject/chemistry/explore/history?event=celadon">读青瓷故事，看看颜色能告诉我们什么</Link>
    </details>
    <details>
      <summary>按单元翻笔记 · 查找知识点</summary>
      <input type="search" aria-label="查找化学笔记" placeholder="试试 液封、催化剂、乳化" value={query} onChange={e=>setQuery(e.target.value)}/>
      <small role="status">找到 {matches.length} 节</small>
      {rows.filter(row=>row.section===row.chapter.sections[0]).map(({chapter}) => {
        const unit = matches.filter(row=>row.chapter===chapter)
        return unit.length>0 && <div key={chapter.id}><h3>第 {chapter.number} 单元 · {chapter.title}</h3>
          {unit.map(({number,path,section})=><Link className="reading-row" key={number} to={path}>
            <strong>{number}　{section.title}</strong>
            <small>{atlas[number].groups.flatMap(g=>g.points.map(([name])=>name)).join(' · ')}</small>
          </Link>)}
        </div>
      })}
    </details>
    <details><summary>附录速查与版本说明</summary>
      <p>按人教社公布的 <a className="text-link" href="https://www.pep.com.cn/products/jc/czjks/201510/t20151026_1250692.shtml">上册目录</a> 和 <a className="text-link" href="https://www.pep.com.cn/products/jc/czjks/201510/t20151026_1250711.shtml">下册目录</a> 整理。笔记用自己的例子解释知识点，新版电子课本的课序可能不同。</p>
      <div className="reading-links"><Link to="/subject/chemistry/equipment">实验室常用仪器</Link><Link to="/subject/chemistry/periodic">元素与相对原子质量</Link><Link to="/subject/chemistry/substances">常见物质与溶解性</Link></div>
      <p>常用词对照　元素 element · 原子 atom · 分子 molecule · 离子 ion · 溶质 solute · 溶剂 solvent · 溶液 solution · 酸 acid · 碱 base · 盐 salt</p>
    </details>
  </section>
}

export function ChemistryReading({chapter, section}: {chapter: number; section: string}) {
  const note = readingFor(chapter,section)
  const linked = (c:number,s:number) => c===chapter && 's-'+s===section
  const events = chemistryHistory.events.filter(({lesson:[,c,s]})=>linked(c,s))
  const cases = chemistryLifeCases.filter(({lesson:[c,s]})=>linked(c,s))
  return <section className="chem-reading reading-lesson" tabIndex={-1}>
    <small>课本逐点读　/　{note.groups.flatMap(g=>g.points).length} 条笔记</small>
    <h3>{note.cue}</h3>
    <div className="reading-pair">{note.photos.map((key,i)=><PhotoFigure key={key} label={i?'图乙':'图甲'} photo={chemistryGallery[key]}/>)}</div>
    <details className="reading-answer"><summary>核对读图思路</summary><p>{note.answer}</p></details>
    {note.groups.map((group,i)=><details open key={group.title}>
      <summary>{i+1}　{group.title}</summary>
      <dl>{group.points.map(([name,text])=><div key={name}><dt>{name}</dt><dd>{text}</dd></div>)}</dl>
    </details>)}
    <p className="reading-tip"><strong>归纳　</strong>{note.summary}</p>
    <p><strong>再想一步　</strong>{note.extend}</p>
    {!!(events.length+cases.length)&&<div className="reading-links">
      {events.map(event=><Link key={event.id} to={'/subject/chemistry/explore/history?event='+event.id}>化学史 · {event.title}</Link>)}
      {cases.map(item=><Link key={item.id} to={'/subject/chemistry/explore/life?case='+item.id}>生活 · {item.title}</Link>)}
    </div>}
  </section>
}
