import { ArrowRight, BookOpen, Calculator, Camera, Droplets, Landmark, Ruler, Scale, Thermometer, Zap, Focus } from 'lucide-react'
import { Link, useSearchParams } from 'react-router-dom'
import { books } from '../data/books'
import { units, formulas, referenceGroups, type ReferenceGroup } from '../data/physics/reference'
import { lifePhysics } from '../data/physics/life'
import { animationTopics } from '../data/animationTopics'
import { chapterPath, sectionPath } from '../lib/catalog'
import { FormulaText } from '../components/FormulaText'
import { MathFigure } from '../components/MathFigure'
import { PhotoFigure } from '../components/PhotoFigure'
import './physicsResources.css'

const root = '/subject/physics'
const resources = [
  { label:'电路仿真实验台', description:'自由接线，测电压和电流，验证串联、并联与混联', to:'/animations/circuit-workbench', Icon:Zap },
  { label:'光路实验台', description:'移动光学元件，观察透镜成像、反射与折射', to:'/animations/optics-workbench', Icon:Focus },
  { label:animationTopics['density-lab'], description:'用天平称量，读量筒，核对密度', to:'/animations/density-lab', Icon:Scale },
  { label:animationTopics['pressure-lab'], description:'移动探头，比较不同深度和液体的压强', to:'/animations/pressure-lab', Icon:Droplets },
  { label:animationTopics['melting-lab'], description:'调加热功率，记录温度曲线，比较熔化过程', to:'/animations/melting-lab', Icon:Thermometer },
  { label:'生活中的物理', description:'从真实照片读懂实验、现象和日常设备', to:root+'/life', Icon:Camera },
  { label:'物理科学史', description:'看历史仪器和原件，沿时间线阅读关键实验', to:root+'/history', Icon:Landmark },
  { label:'物理公式合集', description:'查符号、使用条件与代入实例', to:root+'/reference', Icon:Calculator },
  { label:'物理单位速查', description:'查常用单位和换算关系', to:root+'/reference?mode=units', Icon:Ruler },
]
const chapterLinks = new Map(books.filter(b=>b.subject==='physics').flatMap(book=>book.chapters.map(chapter=>[
  chapter.number, { book, chapter }
] as const)))
const normalize = (value: string) => value.normalize('NFKC').replace(/\s+/g,'').toLowerCase()

export function PhysicsResourceLinks() {
  return <section className="physics-resources">
    <h2>物理学习工具</h2>
    <div className="physics-resource-links">
      {resources.map(({label,description,to,Icon})=><Link key={to} to={to} className="book-volume">
        <Icon size={20} aria-hidden="true"/><div><h3>{label}</h3><p>{description}</p></div><ArrowRight size={17} aria-hidden="true"/>
      </Link>)}
    </div>
  </section>
}

export function PhysicsLife() {
  return <section className="physics-resources">
    <Link className="text-link" to={root}>返回物理教材</Link>
    <h1>生活中的物理</h1>
    <div className="physics-case-index" aria-label="生活物理专题">
      {lifePhysics.map(item=><button className="btn-outline" key={item.id}
        onClick={()=>{const heading=document.getElementById(item.id);heading?.focus({preventScroll:true});heading?.scrollIntoView({block:'start'})}}>{item.title}</button>)}
    </div>
    <div className="physics-case-list">
      {lifePhysics.map(item=>{
        const {book,chapter}=chapterLinks.get(item.chapter)!
        const section = chapter.sections[item.section-1]
        return <article key={item.id} className="book-volume physics-case">
          <h2 id={item.id} tabIndex={-1}>{item.title}</h2>
          <div className="physics-case-grid">
            <PhotoFigure photo={item.photo}/>
            <div><p><FormulaText>{item.body}</FormulaText></p><p><FormulaText>{item.why}</FormulaText></p>
              <MathFigure figure={item.figure} zoomTitle={item.title}/></div>
          </div>
          <details className="guided-example"><summary>{item.question}</summary><p><FormulaText>{item.answer}</FormulaText></p></details>
          <Link className="text-link physics-case-link" to={sectionPath(book,chapter,section)}><BookOpen size={16} aria-hidden="true"/>{section.title}</Link>
        </article>
      })}
    </div>
  </section>
}

export function PhysicsReference() {
  const [params,setParams] = useSearchParams()
  const mode=params.get('mode')==='units'?'units':'formulas'
  const rawGroup=params.get('group')
  const group=rawGroup&&Object.hasOwn(referenceGroups,rawGroup)?rawGroup as ReferenceGroup:''
  const highlight=Number(params.get('chapter'))
  const query=params.get('q') ?? ''
  const normalized=normalize(query)
  const matches = (row: readonly [ReferenceGroup,number,...string[]]) => (!group||row[0]===group)
    && (!normalized||row.slice(2).some(value=>normalize(String(value)).includes(normalized)))
  const prioritize = (a: readonly [ReferenceGroup,number,...string[]],b: readonly [ReferenceGroup,number,...string[]]) =>
    Number(b[1]===highlight)-Number(a[1]===highlight)
  const activeFormulas = formulas.filter(matches).sort(prioritize)
  const activeUnits = units.filter(matches).sort(prioritize)
  function update(key: string,value: string) {
    const next = new URLSearchParams(params)
    if(value) next.set(key,value)
    else next.delete(key)
    if(key==='group') next.delete('chapter')
    setParams(next,{replace:key==='q'})
  }
  function chapterLink(number: number) {
    const link=chapterLinks.get(number)
    if (link) return <Link to={chapterPath(link.book,link.chapter)} className="text-link">{link.chapter.title}</Link>
  }
  return <section className="physics-resources physics-reference">
    <Link className="text-link" to={root}>返回物理教材</Link>
    <h1>物理公式与单位</h1>
    <div className="collection-tabs" role="group" aria-label="速查内容">
      <button type="button" aria-pressed={mode==='formulas'} onClick={()=>update('mode','')}>公式与规律</button>
      <button type="button" aria-pressed={mode==='units'} onClick={()=>update('mode','units')}>单位与换算</button>
    </div>
    <div className="practice-filters physics-ref-filters">
      <label>主题<select value={group} onChange={e=>update('group',e.target.value)}>
        <option value="">全部主题</option>
        {Object.entries(referenceGroups).map(([key,label])=><option value={key} key={key}>{label}</option>)}
      </select></label>
      <label>搜索名称、符号或单位<input type="search" value={query} onChange={e=>update('q',e.target.value)} placeholder="如 浮力、kWh、Hz"/></label>
      <small aria-live="polite">共 {mode==='formulas'?activeFormulas.length:activeUnits.length} 项</small>
    </div>
    {mode==='formulas'
      ? <div className="physics-formulas">{activeFormulas.map(([g,ch,title,equation,names,condition,example])=><article className="book-volume" key={title}>
          <h2>{title}</h2><p className="physics-equation"><FormulaText>{'$'+equation+'$'}</FormulaText></p>
          <dl><dt>量与单位</dt><dd><FormulaText>{names}</FormulaText></dd><dt>适用条件</dt><dd><FormulaText>{condition}</FormulaText></dd>
          <dt>代入示例</dt><dd><FormulaText>{example}</FormulaText></dd></dl>
          <footer className="physics-card-foot">{referenceGroups[g]} · {chapterLink(ch)}</footer>
        </article>)}</div>
      : <div className="exercise-table physics-units" tabIndex={0} role="region" aria-label="初中物理单位与换算表"><table>
        <thead><tr><th scope="col">物理量</th><th scope="col">单位</th><th scope="col">换算和说明</th><th scope="col">课内关联</th></tr></thead>
        <tbody>{activeUnits.map(([g,ch,title,unit,note])=><tr key={g+ch+title}>
          <th scope="row">{title}</th><td>{unit}</td><td><FormulaText>{note}</FormulaText></td><td>{chapterLink(ch)}</td>
        </tr>)}</tbody>
      </table></div>}
    {(mode==='formulas'?activeFormulas:activeUnits).length===0&&<p className="module-empty">没有匹配的条目。<button className="text-link" onClick={()=>setParams(mode==='units'?{mode:'units'}:{})}>清除筛选</button></p>}
    <p className="reference-source"><a className="text-link" href="https://www.bipm.org/en/measurement-units/" target="_blank" rel="noreferrer">国际计量局 · 国际单位制</a></p>
  </section>
}
