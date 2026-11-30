import { useEffect, useState } from 'react'
import { BookOpen, ListTree } from 'lucide-react'
import { Link, useParams } from 'react-router-dom'
import { books } from '../data/books'
import { subjects, subjectExamples } from '../data/subjects'
import { bookPath, catalog } from '../lib/catalog'
import { useStudy } from '../hooks/useStudy'
import { SubjectSketch } from '../components/SubjectSketch'
import { FormulaText } from '../components/FormulaText'
import { BookTree } from '../components/BookTree'
import { TextbookReader } from '../components/TextbookReader'
import type { Book } from '../types/curriculum'
import { NotFound } from './NotFound'
import { ChemistryExploreLinks } from './ChemistryExplore'
import { PhysicsResourceLinks } from './PhysicsResources'

export function Subject() {
  const { subjectId, bookId } = useParams()
  const subject = subjects.find(item => item.id === subjectId)
  const volumes = books.filter(b => b.subject === subjectId)
  const [reader, setReader] = useState<Book | null>(null)
  useEffect(() => {
    if (bookId) document.getElementById('volume-' + bookId)?.scrollIntoView?.({ block: 'start' })
  }, [bookId])
  const { completed } = useStudy()
  if (!subject || (bookId && !volumes.some(b => b.id === bookId))) return <NotFound/>
  return <><section className={'destination subject-card ' + subject.id}>
    <div className="card-top"><span className="english">{subject.english}</span><h1>{subject.name}</h1><p>{subject.grades} · {volumes.length} 册教材</p><SubjectSketch subject={subject.id}/></div>
  </section>{subject.id==='physics'&&!bookId&&<PhysicsResourceLinks/>}<section className="library"><h2>教材与章节</h2>
    {volumes.map(book => {
      const rows = catalog.filter(row => row.book === book)
      const expanded = bookId === book.id
      return <article className="book-volume" key={book.id} id={'volume-' + book.id}><div className="volume-line"><div><small>{book.edition}</small><h3>{book.title}</h3>
        <p>{book.chapters.length} 章 · {rows.length} 节 · 已学完 {rows.filter(r => completed.includes(r.path)).length} 节</p></div>
        <div className="volume-actions"><button className="btn-outline" onClick={() => setReader(book)}><BookOpen size={16}/>查看电子课本</button>
          <Link className="btn-fill" to={expanded ? '/subject/' + subject.id : bookPath(book)} aria-expanded={expanded}><ListTree size={16}/>{expanded ? '收起章节目录' : '进入章节学习'}</Link></div></div>
        {expanded && <BookTree book={book} completed={completed}/>}</article>
    })}</section>
    {subject.id === 'chemistry' && <ChemistryExploreLinks/>}
    <aside className={'subject-card '+subject.id}><div className="formula-note subject-tip"><h3>喵博士小贴士</h3><FormulaText>{subjectExamples[subject.id]}</FormulaText></div></aside>
    {reader && <TextbookReader book={reader} close={() => setReader(null)}/>}</>
}
