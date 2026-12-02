import { useEffect, useState } from 'react'
import { Link, useParams, useSearchParams } from 'react-router-dom'
import { books } from '../data/books'
import { subjects } from '../data/subjects'
import { bookPath, sectionPath } from '../lib/catalog'
import { updateStudy } from '../lib/study'
import { useStudy } from '../hooks/useStudy'
import { BookTree } from '../components/BookTree'
import { Dialog } from '../components/Dialog'
import { ChapterModules } from '../components/ChapterModules'
import { NotFound } from './NotFound'

export function ChapterPage() {
  const { subjectId, bookId, chapterId } = useParams()
  const [params] = useSearchParams()
  const book = books.find(b => b.subject === subjectId && b.id === bookId)
  const chapter = book?.chapters.find(ch => ch.id === chapterId)
  const selected = params.get('section')
  const section = selected ? chapter?.sections.find(s => s.id === selected) : chapter?.sections[0]
  const path = book && chapter && section ? sectionPath(book, chapter, section) : ''
  const study = useStudy()
  const [drawer, setDrawer] = useState(false)
  useEffect(() => { if (path) updateStudy({ recent: path }) }, [path])
  if (!book || !chapter || !section) return <NotFound/>
  const done = study.completed.includes(path)
  const chapterDone = chapter.sections.every(s => study.completed.includes(sectionPath(book,chapter,s)))
  const subject = subjects.find(s => s.id === book.subject)!
  const directory = <BookTree book={book} completed={study.completed} current={path} onFollow={() => setDrawer(false)}/>
  return <><div className="breadcrumbs"><Link to={'/subject/'+subject.id}>{subject.name}</Link> / <Link to={bookPath(book)}>{book.title}</Link> / {chapter.title}</div>
    <div className={'chapter-grid'+(book.subject==='math'?' math-chapter':'')}><aside className="chapter-sidebar"><h2>分册目录</h2>{directory}</aside>
      <article className="chapter-main"><button className="btn-outline drawer-button" onClick={() => setDrawer(true)}>打开分册目录</button>
        <small className="muted">{book.edition} · 第 {chapter.number} {book.subject === 'chemistry' ? '单元' : '章'}</small><h1>{chapter.title}</h1>
        <div className="section-tabs" aria-label="本章小节">{chapter.sections.map(s => <Link key={s.id} to={sectionPath(book,chapter,s)} aria-current={s === section ? 'page' : undefined}>{s.title}</Link>)}</div>
        <h2>{section.title}</h2>
        <ChapterModules key={path} section={section} chapter={chapter} study={study} bookUrl={bookPath(book)}/>
        <button className="btn-outline complete" aria-pressed={done} onClick={() => {
          updateStudy(({ completed }) => ({ completed: completed.includes(path) ? completed.filter(key => key !== path) : [...completed, path] }))
        }}>{done ? '已学完 · 撤销' : '标记本节已学完'}</button>
        {chapterDone && <p className="chapter-badge" role="status"><img src={import.meta.env.BASE_URL+'cat.svg'} width="30" height="30" alt=""/>本章全部小节已学完，喵！</p>}
      </article></div>{drawer && <Dialog drawer title="分册目录" close={() => setDrawer(false)}>{directory}</Dialog>}</>
}
