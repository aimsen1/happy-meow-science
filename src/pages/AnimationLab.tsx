import { labQuestion } from '../data/labQuestions'
import { ProjectLinks } from '../components/ProjectLinks'
import { Workshop } from '../components/Workshop'
import { useState } from 'react'
import { Archive, ArrowLeft, BookOpen, Search } from 'lucide-react'
import { Link, useParams, useSearchParams } from 'react-router-dom'
import { ExperimentCards, experimentIds } from '../components/ExperimentPreviews'
import { FormulaText } from '../components/FormulaText'
import { Experiment } from '../components/animations/Experiment'
import { isAnimation, registry, type AnimationId } from '../components/animations/registry'
import { predictions } from '../data/chemistry/predictions'
import { puzzles } from '../data/math/puzzles'
import { challenges } from '../data/physics/challenges'
import { animationGuides } from '../data/animationGuides'
import { animationTopics } from '../data/animationTopics'
import { historyForExperiment } from '../data/history'
import { subjects } from '../data/subjects'
import { lessonsForLab } from '../lib/labLessons'
import { LabReview } from '../components/LabReview'
import { normalizeSearch } from '../lib/catalog'
import { NotFound } from './NotFound'

const experiments = experimentIds.map(id => {
  const subject = subjects.find(item => item.id === registry[id].subject)!
  const histories = historyForExperiment(id)
  const { summary, aliases = [] } = animationGuides[id]
  const lessons = lessonsForLab(id)
  const question=labQuestion(id)
  const terms = normalizeSearch([animationTopics[id], question ? '实验报告 '+question : '', subject.name, summary, challenges[id]?.title ?? puzzles[id]?.title ?? predictions[id]?.title ?? '', puzzles[id]?.question ?? predictions[id]?.question ?? '', ...aliases,
    ...lessons.flatMap(({section})=>[section.title,...section.knowledge.map(point=>point.title)]),
    ...histories.map(({ event }) => event.title)].join(' '))
  return { id, subject: subject.id, histories, lessons, terms, question }
})

function ExperimentDirectory() {
  const [params, setParams] = useSearchParams()
  const subject = subjects.find(item => item.id === params.get('subject'))
  const query = params.get('q') ?? ''
  const onlyReports = params.get('report') === '1'
  const onlyHistory = params.get('history') === '1'
  const tokens = normalizeSearch(query).trim().split(/\s+/).filter(Boolean)
  const results = experiments.filter(experiment =>
    (!subject || experiment.subject === subject.id)
    && (!onlyReports || experiment.question)
    && (!onlyHistory || experiment.histories.length > 0)
    && tokens.every(token => experiment.terms.includes(token)))

  function setFilter(name: 'subject' | 'q' | 'history' | 'report', value: string) {
    const next = new URLSearchParams(params)
    if (value) next.set(name, value)
    else next.delete(name)
    setParams(next, { replace: name === 'q' })
  }

  return <section className="experiment-previews lab-directory" aria-label="查找互动实验">
    <div className="lab-filters">
      <div className="lab-subject-filters" role="group" aria-label="按学科筛选">
        <button className="btn-outline" type="button" aria-pressed={!subject} onClick={() => setFilter('subject', '')}>全部学科</button>
        {subjects.map(item => <button key={item.id} className="btn-outline" type="button"
          aria-pressed={subject === item} onClick={() => setFilter('subject', item.id)}>{item.name}</button>)}
      </div>
      <label className="lab-filter-search"><Search size={17} aria-hidden="true"/>
        <span className="sr-only">搜索互动实验</span>
        <input type="search" value={query} placeholder="搜索实验、课时、知识点或人物"
          onChange={event => setFilter('q', event.currentTarget.value)}/>
      </label>
      <div className="flex flex-wrap gap-3">
        <label className="lab-history-filter">
          <input type="checkbox" checked={onlyHistory} onChange={event => setFilter('history', event.currentTarget.checked ? '1' : '')}/>
          有科学史导读
        </label>
        <label className="lab-history-filter">
          <input type="checkbox" checked={onlyReports} onChange={event => setFilter('report', event.currentTarget.checked ? '1' : '')}/>
          可写实验报告
        </label>
      </div>
      <p className="lab-result-count" role="status">找到 {results.length} / {experiments.length} 项实验</p>
    </div>
    {results.length > 0
      ? <ExperimentCards ids={results.map(experiment => experiment.id)} search={params.toString()}/>
      : <div className="book-volume lab-empty">
        <p>当前条件下没有匹配的实验。</p>
        <button className="btn-outline" type="button" onClick={() => setParams({})}>清除筛选</button>
      </div>}
  </section>
}

function ExperimentDetail({ id }: { id: AnimationId }) {
  const [params] = useSearchParams()
  const [showGuide, setShowGuide] = useState(false)
  const { histories, lessons, question } = experiments.find(experiment => experiment.id === id)!
  const firstLesson = lessons[0]

  return <>
    <nav className="lab-links" aria-label="实验学习入口">
      <Link to={{ pathname: '/animations', search: params.toString() }}><ArrowLeft size={16} aria-hidden="true"/>返回实验列表</Link>
      {firstLesson && <Link to={firstLesson.path}><BookOpen size={16} aria-hidden="true"/>{firstLesson.section.title} · 教材课时</Link>}
      {histories.length > 0 && <button id="lab-history-toggle" className="text-link" type="button"
        aria-controls="lab-history-guide" aria-expanded={showGuide} onClick={() => setShowGuide(current => !current)}>
        <Archive size={16} aria-hidden="true"/>科学史导读
      </button>}
    </nav>
    {histories.length > 0 && <section id="lab-history-guide" className="book-volume lab-history-guide"
      aria-labelledby="lab-history-toggle" hidden={!showGuide}>
      <ul>{histories.map(({ event, path, inquiryPath, cue }) => <li key={event.id}>
        <h3><FormulaText>{event.title}</FormulaText></h3>
        <p><FormulaText>{cue ?? ''}</FormulaText></p>
        <div className="volume-actions">
          <Link className="btn-outline" to={path} aria-label={'读故事与史料：' + event.title}>读故事与史料</Link>
          {inquiryPath && <Link className="btn-outline" to={inquiryPath} aria-label={'做证据练习：' + event.title}>做证据练习</Link>}
        </div>
      </li>)}</ul>
    </section>}
    <LabReview lessons={lessons}/>
    {question && <details className="book-volume lab-lesson-links">
      <summary>实验报告 · 先想想要记录什么</summary>
      <p>{question}</p>
      <p>在实验中记录第一组数据，再调整条件并记录第二组。展开记录表下的「比较两组数据 · 写实验报告」，完成后可下载 TXT 文件。</p>
    </details>}
    <Experiment id={id}/>
    <ProjectLinks lab={id}/>
    {histories.map(({event}) => <Workshop key={event.id} story={event.id}/>)}
    {lessons.length > 1 && <details className="book-volume lab-lesson-links">
      <summary>关联教材课时（{lessons.length}）</summary>
      <ul>{lessons.map(row => <li key={row.path}>
        <Link className="text-link" to={row.path + '&tab=animations'}>{row.book.title} · {row.number} {row.section.title}</Link>
      </li>)}</ul>
    </details>}
  </>
}

export function AnimationLab() {
  const { animationId } = useParams()
  if (animationId !== undefined && !isAnimation(animationId)) return <NotFound/>
  return <div className="lab-page">
    <h1>动画实验室</h1>
    {animationId ? <ExperimentDetail key={animationId} id={animationId}/> : <ExperimentDirectory/>}
  </div>
}
