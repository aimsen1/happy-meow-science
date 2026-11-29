import { useEffect, useState } from 'react'
import { Link, useParams, useSearchParams } from 'react-router-dom'
import { books } from '../data/books'
import { subjects } from '../data/subjects'
import { bookPath, sectionPath } from '../lib/catalog'
import { readStudy, updateStudy } from '../lib/study'
import { BookTree } from '../components/BookTree'
import { Dialog } from '../components/Dialog'
import { FormulaText } from '../components/FormulaText'
import { NotFound } from './NotFound'

export function ChapterPage() {
  const { subjectId, bookId, chapterId } = useParams()
  const [params] = useSearchParams()
  const book = books.find(b => b.subject === subjectId && b.id === bookId)
  const chapter = book?.chapters.find(ch => ch.id === chapterId)
  const selected = params.get('section')
  const section = selected ? chapter?.sections.find(s => s.id === selected) : chapter?.sections[0]
  const path = book && chapter && section ? sectionPath(book, chapter, section) : ''
  const [study, setStudy] = useState(readStudy)
  const [drawer, setDrawer] = useState(false)
  useEffect(() => { if (path) setStudy(updateStudy({ recent: path })) }, [path])
  if (!book || !chapter || !section) return <NotFound/>
  const done = study.completed.includes(path)
  const subject = subjects.find(s => s.id === book.subject)!
  const directory = <BookTree book={book} completed={study.completed} current={path} onFollow={() => setDrawer(false)}/>
  return <><div className="breadcrumbs"><Link to={'/subject/'+subject.id}>{subject.name}</Link> / <Link to={bookPath(book)}>{book.title}</Link> / {chapter.title}</div>
    <div className="chapter-grid"><aside className="chapter-sidebar"><h2>分册目录</h2>{directory}</aside>
      <article className="chapter-main"><button className="btn-outline drawer-button" onClick={() => setDrawer(true)}>打开分册目录</button>
        <small className="muted">{book.edition} · 第 {chapter.number} {book.subject === 'chemistry' ? '单元' : '章'}</small><h1>{chapter.title}</h1>
        <div className="section-tabs" aria-label="本章小节">{chapter.sections.map(s => <Link key={s.id} to={sectionPath(book,chapter,s)} aria-current={s === section ? 'page' : undefined}>{s.title}</Link>)}</div>
        <h2>{section.title}</h2>
        {section.knowledge.map(k => <section className="reading" key={k.title}><h3>{k.title}</h3><FormulaText>{k.explanation}</FormulaText></section>)}
        {section.pitfalls.map(p => <aside className="reading tip" key={p.cause}><h3>易错提醒 · {p.cause}</h3><FormulaText>{p.guide}</FormulaText><p><FormulaText>{p.example}</FormulaText></p></aside>)}
        {!section.knowledge.length && !section.pitfalls.length && <p className="muted">本节已收录目录，可前往分册页打开电子课本，阅读本节内容。</p>}
        <button className="btn-outline complete" aria-pressed={done} onClick={() => {
          const current = readStudy().completed
          setStudy(updateStudy({ completed: current.includes(path) ? current.filter(key => key !== path) : [...current, path] }))
        }}>{done ? '已学完 · 撤销' : '标记本节已学完'}</button>
      </article></div>{drawer && <Dialog title="分册目录" close={() => setDrawer(false)}>{directory}</Dialog>}</>
}
