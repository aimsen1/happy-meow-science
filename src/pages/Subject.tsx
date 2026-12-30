import { DiagnosisIndex } from '../components/Diagnosis'
import { useEffect, useState } from 'react'
import { BarChart3, BookOpen, Box, FileText, LineChart, ListTree, MoveHorizontal } from 'lucide-react'
import { Link, useParams } from 'react-router-dom'
import { books } from '../data/books'
import { historyEventPath } from '../data/history'
import { subjects, subjectExamples } from '../data/subjects'
import { bookPath, catalog } from '../lib/catalog'
import { useStudy } from '../hooks/useStudy'
import { SubjectSketch } from '../components/SubjectSketch'
import { FormulaText } from '../components/FormulaText'
import { BookTree } from '../components/BookTree'
import { MathIndex } from '../components/MathReading'
import { PhysicsIndex } from '../components/PhysicsNotebook'
import { ReadingIndex } from '../components/ChemistryReading'
import { TextbookReader } from '../components/TextbookReader'
import type { Book } from '../types/curriculum'
import { NotFound } from './NotFound'
import { ChemistryExploreLinks } from './ChemistryExplore'
import { ChemistryResourceLinks } from './ChemistryResourceFrame'
import { PhysicsResourceLinks } from './PhysicsResources'

const mathHighlights = [
  { number:'1.2', title:'数轴和绝对值', description:'从左右位置读距离', Icon:MoveHorizontal },
  { number:'4.1', title:'正方体展开图', description:'沿公共边追踪相对面', Icon:Box },
  { number:'22.1', title:'二次函数图像', description:'由顶点和格点读出解析式', Icon:LineChart },
  { number:'10.2', title:'频数直方图', description:'从组界和柱高读出人数', Icon:BarChart3 },
]

function MathVisualLinks() {
  return <section className="math-visual-links">
    <h2>看图学数学</h2>
    <div className="math-visual-list">{mathHighlights.map(({number,title,description,Icon})=>{
      const row=catalog.find(item=>item.book.subject==='math'&&item.number===number)!
      return <Link key={number} className="book-volume" to={row.path}>
        <Icon size={20} aria-hidden="true"/><span><strong>{title}</strong><small>{description}</small></span>
      </Link>
    })}</div>
  </section>
}

export function Subject() {
  const { subjectId, bookId } = useParams()
  const subject = subjects.find(item => item.id === subjectId)
  const volumes = books.filter(b => b.subject === subjectId)
  const [reader, setReader] = useState<Book | null>(null)
  useEffect(() => {
    if (bookId) document.getElementById('volume-' + bookId)?.scrollIntoView?.({ block: 'start' })
  }, [bookId])
  const { completed, history, chemReview } = useStudy()
  if (!subject || (bookId && !volumes.some(b => b.id === bookId))) return <NotFound/>
  const historySubject = subject.id
  const historyPosition = historySubject && history?.recentBySubject[historySubject]
  return <><section className={'destination subject-card ' + subject.id}>
    <div className="card-top"><h1>{subject.name}</h1><p>{subject.grades} · {volumes.length} 册教材</p><SubjectSketch subject={subject.id}/>
      {!bookId&&<div className="volume-actions subject-actions">
        <button className="btn-fill" onClick={()=>document.getElementById('subject-books')?.focus()}><BookOpen size={16}/>翻教材目录</button>
        <Link className="btn-outline" to={'/exams?subject='+subject.id}><FileText size={16}/>查{subject.name}真题</Link>
        <Link className="btn-outline" to={'/paths?subject='+subject.id}>概念学习路径</Link>
        <Link className="btn-outline" to={'/compare?subject='+subject.id+'&mode=read'}>按章读必记</Link>
        <Link className="btn-outline" to={'/compare?subject='+subject.id}>易混概念复习</Link>
        {subject.id!=='chemistry'&&<Link className="btn-outline" to="/graphs"><LineChart size={16}/>数学与物理读图探究</Link>}
        {subject.id!=='chemistry'&&<Link className="btn-outline" to={'/reasoning/'+subject.id}>{subject.id==='math'?'数学证明与推理':'物理实验与推理'}</Link>}
        {subject.id==='chemistry'&&<>
          <Link className="btn-outline" to="/reasoning/chemistry">化学证据与推理</Link>
          <Link className="btn-outline" to="/animations?subject=chemistry">化学互动实验</Link>
          <Link className="btn-outline" to="/chem-review">化学回练（{chemReview?.length??0}）</Link>
        </>}
        {historySubject && historyPosition && <Link className="btn-outline" to={historyEventPath(historySubject, historyPosition.storyId, historyPosition.trailId)}>
          <BookOpen size={16} aria-hidden="true"/>继续读{subject.name}{subject.id==='math'?'史':'科学史'}
        </Link>}
      </div>}
    </div>
  </section>{subject.id==='physics'&&!bookId&&<><PhysicsIndex/><PhysicsResourceLinks/></>}
    {subject.id==='chemistry'&&!bookId&&<><ReadingIndex/><ChemistryResourceLinks/></>}
    {subject.id==='math'&&!bookId&&<><MathIndex/><MathVisualLinks/></>}<section className="library" aria-labelledby="subject-books"><h2 id="subject-books" tabIndex={-1}>教材与章节</h2>
    {volumes.map(book => {
      const rows = catalog.filter(row => row.book === book)
      const expanded = bookId === book.id
      return <article className="book-volume" key={book.id} id={'volume-' + book.id}><div className="volume-line"><div><small>{book.edition}</small><h3>{book.title}</h3>
        <p>{book.chapters.length} 章 · {rows.length} 节 · 已学完 {rows.filter(r => completed.includes(r.path)).length} 节</p></div>
        <div className="volume-actions"><button className="btn-outline" onClick={() => setReader(book)}><BookOpen size={16}/>查看电子课本</button>
          <Link className="btn-fill" to={expanded ? '/subject/' + subject.id : bookPath(book)} aria-expanded={expanded}><ListTree size={16}/>{expanded ? '收起章节目录' : '进入章节学习'}</Link></div></div>
        <DiagnosisIndex book={book}/>
        {expanded && <BookTree book={book} completed={completed}/>}</article>
    })}</section>
    {subject.id === 'chemistry' && <ChemistryExploreLinks/>}
    <aside className={'subject-card '+subject.id}><div className="formula-note subject-tip"><h3>喵博士小贴士</h3><FormulaText>{subjectExamples[subject.id]}</FormulaText></div></aside>
    {reader && <TextbookReader book={reader} close={() => setReader(null)}/>}</>
}
