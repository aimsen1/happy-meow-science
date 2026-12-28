import { HistoryPairs } from '../components/HistoryPair'
import { Workshop } from '../components/Workshop'
import { useEffect, useLayoutEffect, useRef, type MouseEvent } from 'react'
import { HistoryClaim } from '../components/HistoryClaim'
import { ArrowLeft, ArrowRight, BookOpen, Check, ExternalLink, FlaskConical } from 'lucide-react'
import { Link, useLocation, useSearchParams } from 'react-router-dom'
import { FormulaText } from '../components/FormulaText'
import { HistoryInquiryPanel } from '../components/HistoryInquiryPanel'
import { HistoryArchive } from '../components/HistoryArchive'
import { books } from '../data/books'
import { historyEventPath, historyPath, scienceHistories } from '../data/history'
import { historyInquiries } from '../data/history/inquiries'
import { historyTrails } from '../data/history/trails'
import { useStudy } from '../hooks/useStudy'
import { emptyHistoryProgress, historyTaskKey, recordHistoryPosition } from '../lib/historyProgress'
import { updateHistoryProgress } from '../lib/study'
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

export function MathHistory(){
  return <section className="physics-resources science-history-page">
    <Link className="text-link" to="/subject/math">返回数学教材</Link>
    <h1>数学史</h1><HistoryTimeline subject="math"/>
  </section>
}

export function HistoryTimeline({ subject }: { subject: HistorySubject }) {
  const collection = scienceHistories[subject]
  const other = subject === 'chemistry' ? 'physics' : 'chemistry'
  const [params, setParams] = useSearchParams()
  const { key: locationKey } = useLocation()
  const { history = emptyHistoryProgress } = useStudy()
  const routes = historyTrails[subject]
  const trail = routes.find(route => route.id === params.get('trail'))
  const scoped = trail ? collection.events.filter(item => trail.stops.some(([id]) => id === item.id)) : collection.events
  const hasPractice = scoped.some(item => historyInquiries[item.id])
  const practiceOnly = hasPractice && params.get('practice') === '1'
  const available = practiceOnly ? scoped.filter(event => historyInquiries[event.id]) : scoped
  const topics = [...new Set(available.map(event => event.topic))]
  const topic = topics.find(id => id === params.get('topic')) ?? ''
  const events = available.filter(event => !topic || event.topic === topic)
  const requestedId = params.get('event')
  const index = Math.max(0, events.findIndex(event => event.id === requestedId))
  const event = events[index]
  const inquiry = historyInquiries[event.id]
  const evidenceView = params.get('view') === 'evidence'
  const read = new Set(history.readStories)
  const totalRead = collection.events.filter(item => read.has(item.id)).length
  const saved = history.recentBySubject[subject]
  const recent = collection.events.find(item => item.id === saved?.storyId)
  const trailIndex = trail?.stops.findIndex(([id]) => id === event.id) ?? -1
  const trailRead = trail?.stops.filter(([id]) => read.has(id)).length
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

  useEffect(() => {
    updateHistoryProgress(progress => progress.recentBySubject[subject] && requestedId !== event.id
      ? progress
      : recordHistoryPosition(progress, subject, event.id, trail?.id))
  }, [subject, event.id, requestedId, trail?.id])

  useEffect(() => {
    if (params.get('view') === 'workshop' && requestedId === event.id) {
      const panel = document.querySelector<HTMLDetailsElement>('.history-story .workshop')
      if (panel) {
        panel.open = true
        panel.querySelector('summary')?.focus({ preventScroll:true })
        panel.scrollIntoView?.({ block:'start' })
        return
      }
    }
    if (!evidenceView || !inquiry) {
      // A shared URL or a search result can open below the entire mobile timeline.
      if (requestedId === event.id && !params.has('topic') && !params.has('practice')) focusStory()
      return
    }
    const practice = document.getElementById('history-inquiry-' + event.id)
    practice?.focus({ preventScroll: true })
    practice?.scrollIntoView?.({ block: 'start' })
  }, [evidenceView, event.id, inquiry, locationKey, requestedId, params])

  function toggleRead() {
    updateHistoryProgress(progress => ({
      ...recordHistoryPosition(progress, subject, event.id, trail?.id),
      readStories: progress.readStories.includes(event.id)
        ? progress.readStories.filter(id => id !== event.id)
        : [...progress.readStories, event.id],
    }))
  }

  function passTask(taskId: string) {
    const key = historyTaskKey(event.id, taskId)
    updateHistoryProgress(progress => {
      const visited = recordHistoryPosition(progress, subject, event.id, trail?.id)
      return visited.passedTasks.includes(key) ? visited : { ...visited, passedTasks: [...visited.passedTasks, key] }
    })
  }

  function updateFilter(key: 'topic' | 'practice', value: string) {
    const next = new URLSearchParams(params)
    if (value) next.set(key, value)
    else next.delete(key)
    next.delete('view')
    if (!hasPractice) next.delete('practice')
    const pool = next.get('practice') === '1' ? scoped.filter(item => historyInquiries[item.id]) : scoped
    const matches = pool.filter(item => !next.has('topic') || item.topic === next.get('topic'))
    const candidates = matches.length ? matches : pool
    if (!matches.length) next.delete('topic')
    const selected = candidates.find(item => item.id === event.id) ?? candidates[0]
    next.set('event', selected.id)
    setParams(next)
  }

  function storyLink(target: HistoryEvent) {
    const next = new URLSearchParams()
    if (practiceOnly) next.set('practice', '1')
    if (trail) next.set('trail', trail.id)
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
    <section className="history-reading-progress" aria-label={collection.title + '阅读进度'}>
      <div><strong>已读 {totalRead} / {collection.events.length} 则</strong>
        <progress value={totalRead} max={collection.events.length} aria-label="科学史故事已读进度"/></div>
      {recent && (recent !== event || saved?.trailId !== trail?.id) && <Link className="text-link"
        to={historyEventPath(subject, recent.id, saved?.trailId)} onClick={click => openStory(recent, click)}>
        继续阅读 <FormulaText>{recent.title}</FormulaText>
      </Link>}
    </section>
    <details className="history-trails">
      <summary>专题导读</summary>
      <nav aria-label="科学史阅读路线" className="history-trail-links">
        {routes.map(route => {
          const remaining = route.stops.filter(([id]) => !read.has(id))
          const start = remaining[0]?.[0] ?? route.stops[0][0]
          const target = collection.events.find(item => item.id === start)
          return <Link className="book-volume" aria-current={route === trail ? 'step' : undefined} key={route.id}
            to={historyEventPath(subject, start, route.id)} onClick={click => { if (target) openStory(target, click) }}>
            <strong>{route.title}</strong><p>{route.question}</p>
            <small>已读 {route.stops.length - remaining.length} / {route.stops.length} 则</small>
          </Link>
        })}
      </nav>
    </details>
    <div className="history-reader">
      <aside className="history-index book-volume">
        <div className="history-index-top">
          <h2>{trail ? trail.title : '发展时间线'}</h2>
          {trail && <div className="history-trail-progress">
            <small>路线已读 {trailRead} / {trail.stops.length} 则</small>
            <Link className="text-link" to={historyEventPath(subject, event.id)}>完整时间线</Link>
          </div>}
          <label>阅读主题
            <select value={topic} onChange={e => updateFilter('topic', e.currentTarget.value)}>
              <option value="">全部主题</option>
              {topics.map(id => <option key={id} value={id}>{historyTopics[id]}</option>)}
            </select>
          </label>
          {hasPractice && <label className="history-practice-toggle">
            <input type="checkbox" checked={practiceOnly} onChange={e => updateFilter('practice', e.currentTarget.checked ? '1' : '')}/>
            只看有证据练习的故事
          </label>}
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
                  {(historyInquiries[item.id] || read.has(item.id)) && <small className="history-practice-label">
                    {[historyInquiries[item.id] ? '证据练习' : '', read.has(item.id) ? '已读' : ''].filter(Boolean).join(' · ')}
                  </small>}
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
          {trail && trailIndex >= 0 && <p className="history-trail-cue">
            <strong>路线第 {trailIndex + 1} / {trail.stops.length} 则</strong> {trail.stops[trailIndex][1]}
          </p>}
          {inquiry && <button type="button" className="text-link history-practice-jump" onClick={() => {
            const practice = document.getElementById('history-inquiry-' + event.id)
            practice?.focus({ preventScroll: true })
            practice?.scrollIntoView?.({ block: 'start' })
          }}>去做证据练习</button>}
          <div className="history-story-body">
            <div className="history-argument">
              {event.story.map((paragraph, i) => <section key={paragraph}>
                <h3>{['当时的疑问', '证据从哪里来', '今天怎样理解'][i]}</h3>
                <p><FormulaText>{paragraph}</FormulaText></p>
              </section>)}
            </div>
            <HistoryArchive event={event}/>
          </div>
          <Workshop story={event.id}/>
          <HistoryPairs story={event.id}/>
          {inquiry && <HistoryInquiryPanel inquiry={inquiry} storyId={event.id} passedTasks={history.passedTasks} onPass={passTask}/>}
          <details className="guided-example">
            <summary><FormulaText>{event.check[0]}</FormulaText></summary>
            <p><FormulaText>{event.check[1]}</FormulaText></p>
          </details>
          <HistoryClaim id={event.id}/>
          <div className="volume-actions">
            <button type="button" className="btn-outline history-mark-read" aria-pressed={read.has(event.id)} onClick={toggleRead}>
              {read.has(event.id) && <Check size={16} aria-hidden="true"/>}标记已读
            </button>
            {book && chapter && section && <Link className="btn-outline" to={sectionPath(book, chapter, section)}><BookOpen size={16} aria-hidden="true"/>{section.title}</Link>}
            {event.animation && <Link className="btn-outline" to={'/animations/' + event.animation}><FlaskConical size={16} aria-hidden="true"/>打开互动实验</Link>}
            {event.extraLab && <Link className="btn-outline" to={"/animations/" + event.extraLab[0]}><FlaskConical size={16} aria-hidden="true"/>打开对照实验</Link>}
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
