import { useLayoutEffect, useRef, type MouseEvent } from 'react'
import { ArrowLeft, ArrowRight, BookOpen, ExternalLink, FlaskConical } from 'lucide-react'
import { Link, useSearchParams } from 'react-router-dom'
import { FormulaText } from '../components/FormulaText'
import { PhotoFigure } from '../components/PhotoFigure'
import { books } from '../data/books'
import { historyPath, scienceHistories } from '../data/history'
import { historyPhoto } from '../data/history/photos'
import { historyTopics, type HistoryEvent, type HistorySubject } from '../data/history/types'
import { sectionPath } from '../lib/catalog'
import './scienceHistory.css'

export function PhysicsHistory() {
  return <section className="physics-resources science-history-page">
    <Link className="text-link" to="/subject/physics">返回物理教材</Link>
    <h1>{scienceHistories.physics.title}</h1>
    <HistoryTimeline subject="physics"/>
  </section>
}

export function HistoryTimeline({ subject }: { subject: HistorySubject }) {
  const collection = scienceHistories[subject]
  const other = subject === 'chemistry' ? 'physics' : 'chemistry'
  const [params, setParams] = useSearchParams()
  const topics = [...new Set(collection.events.map(event => event.topic))]
  const topic = topics.find(id => id === params.get('topic')) ?? ''
  const events = collection.events.filter(event => !topic || event.topic === topic)
  const index = Math.max(0, events.findIndex(event => event.id === params.get('event')))
  const event = events[index]
  const heading = useRef<HTMLHeadingElement>(null)
  const moving = useRef(false)
  const [bookId, chapterNumber, sectionNumber] = event.lesson
  const book = books.find(book => book.id === bookId)
  const chapter = book?.chapters.find(chapter => chapter.number === chapterNumber)
  const section = chapter?.sections[sectionNumber-1]
  const related = event.related
  const relatedStory = related && scienceHistories[related[0]].events.find(item=>item.id===related[1])

  function focusStory() {
    heading.current?.focus({ preventScroll: true })
    heading.current?.scrollIntoView?.({ block: 'start' })
  }

  useLayoutEffect(() => {
    if (!moving.current) return
    moving.current = false
    focusStory()
  }, [event.id])

  function storyLink(target: HistoryEvent) {
    const next = new URLSearchParams()
    if (topic) next.set('topic', topic)
    next.set('event', target.id)
    return '?' + next.toString()
  }

  function openStory(target: HistoryEvent, click: MouseEvent<HTMLAnchorElement>) {
    if (click.button !== 0 || click.altKey || click.ctrlKey || click.metaKey || click.shiftKey) return
    if (target === event) focusStory()
    else moving.current = true
  }

  return <div className="science-history">
    <div className="history-intro">
      <p>{collection.intro}</p>
      <Link className="text-link" to={historyPath(other)}>去读{scienceHistories[other].title} <ArrowRight size={16} aria-hidden="true"/></Link>
    </div>
    <div className="history-reader">
      <aside className="history-index book-volume">
        <div className="history-index-top">
          <h2>发展时间线</h2>
          <label>阅读主题
            <select value={topic} onChange={e => {
              const next = new URLSearchParams()
              if (e.target.value) next.set('topic', e.target.value)
              setParams(next)
            }}>
              <option value="">全部主题</option>
              {topics.map(id => <option key={id} value={id}>{historyTopics[id]}</option>)}
            </select>
          </label>
        </div>
        <nav aria-label={collection.title + '时间线'}>
          {Object.entries(collection.eras).map(([id, era]) => {
            const entries = events.filter(event => event.era === id)
            if (!entries.length) return null
            return <div className="history-era" key={id}>
              <h3>{era.title}</h3>
              <ol>{entries.map(item => <li key={item.id}>
                <Link to={storyLink(item)} onClick={click => openStory(item, click)} aria-current={item === event ? 'page' : undefined}>
                  <span>{item.date}</span><FormulaText>{item.title}</FormulaText>
                </Link>
              </li>)}</ol>
            </div>
          })}
        </nav>
      </aside>
      <div className="history-content">
        <article className="history-story book-volume" aria-labelledby="history-story-title" key={event.id}>
          <div className="history-era-note">
            <strong>{collection.eras[event.era].title}</strong>
            <p>{collection.eras[event.era].summary}</p>
          </div>
          <p className="history-date">{event.date} · {historyTopics[event.topic]}</p>
          <h2 id="history-story-title" tabIndex={-1} ref={heading}><FormulaText>{event.title}</FormulaText></h2>
          <p className="history-question"><FormulaText>{event.question}</FormulaText></p>
          <div className="history-story-body">
            <div className="history-argument">
              {event.story.map((paragraph, i) => <section key={paragraph}>
                <h3>{['当时的疑问', '证据从哪里来', '今天怎样理解'][i]}</h3>
                <p><FormulaText>{paragraph}</FormulaText></p>
              </section>)}
            </div>
            <div className="history-photo"><PhotoFigure photo={historyPhoto(event)} label="史料"/></div>
          </div>
          <details className="guided-example">
            <summary><FormulaText>{event.check[0]}</FormulaText></summary>
            <p><FormulaText>{event.check[1]}</FormulaText></p>
          </details>
          <div className="volume-actions">
            {book && chapter && section && <Link className="btn-outline" to={sectionPath(book, chapter, section)}><BookOpen size={16} aria-hidden="true"/>{section.title}</Link>}
            {event.animation && <Link className="btn-outline" to={'/animations/' + event.animation}><FlaskConical size={16} aria-hidden="true"/>打开互动实验</Link>}
          </div>
          {related && relatedStory && <p className="history-related">对照阅读 <Link className="text-link" to={historyPath(related[0])+'?event='+relatedStory.id}>
            <FormulaText>{relatedStory.title}</FormulaText>
          </Link></p>}
          <a className="history-source text-link" href={event.source[1]} target="_blank" rel="noreferrer">
            <ExternalLink size={15} aria-hidden="true"/>{event.source[0]}
          </a>
        </article>
        <nav className="history-pagination" aria-label="阅读相邻故事">
          {events[index-1] && <Link className="btn-outline" to={storyLink(events[index-1])} onClick={click => openStory(events[index-1], click)}>
            <ArrowLeft size={16} aria-hidden="true"/><span>上一篇 <FormulaText>{events[index-1].title}</FormulaText></span>
          </Link>}
          {events[index+1] && <Link className="btn-outline" to={storyLink(events[index+1])} onClick={click => openStory(events[index+1], click)}>
            <span>下一篇 <FormulaText>{events[index+1].title}</FormulaText></span><ArrowRight size={16} aria-hidden="true"/>
          </Link>}
        </nav>
      </div>
    </div>
  </div>
}
