import { useState } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import { BookMarked } from 'lucide-react'
import { subjects } from '../data/subjects'
import { featuredChapters } from '../data/featured'
import { catalog } from '../lib/catalog'
import { useStudy } from '../hooks/useStudy'
import { updateStudy, type ExerciseList } from '../lib/study'
import { DifficultyFilter, ExerciseCard } from '../components/ExerciseCard'
import { StudyBackup } from '../components/StudyBackup'

const collections: { key: ExerciseList; name: string; emptyHint: string }[] = [
  { key: 'mistakeIds', name: '错题', emptyHint: '练习时可以把拿不准的题加入错题本，下次回来重刷。' },
  { key: 'favoriteIds', name: '收藏夹', emptyHint: '练习时收藏想再看的题，就能在这里找到它。' },
  { key: 'masteredIds', name: '已掌握', emptyHint: '练习后可以标记已掌握的题，方便以后复查。' },
]
const questions = catalog.flatMap(row => row.section.exercises.map(question => ({ row, question })))
const practiceSections = catalog.filter(row => row.section.exercises.length > 0)
const starterLessons = featuredChapters.flatMap(ref => {
  const lesson = practiceSections.find(row => row.book.id === ref.bookId && row.chapter.id === ref.chapterId)
  return lesson ? [lesson] : []
})
const defaultFilters = { subject:'', grade:'', difficulty:'', keyword:'' }
const batchSize = 12

export function Notebook() {
  const study = useStudy()
  const [list, setList] = useState<ExerciseList>('mistakeIds')
  const [filters, setFilters] = useState(defaultFilters)
  const [limit, setLimit] = useState(batchSize)
  const [params, setParams] = useSearchParams()
  const queryStatus = params.get('status')
  const status = queryStatus === 'pending' || queryStatus === 'mastered' ? queryStatus : ''
  const { subject, grade, difficulty, keyword } = filters
  const words = keyword.normalize('NFKC').toLowerCase().trim().split(/\s+/).filter(Boolean)
  const savedIds = new Set(study[list])
  const masteredIds = new Set(study.masteredIds)
  const visible = questions.filter(({row, question}) => savedIds.has(question.id)
    && (!subject || row.book.subject === subject)
    && (!grade || String(row.book.grade) === grade)
    && (!difficulty || question.difficulty === difficulty)
    && (list !== 'mistakeIds' || !status || masteredIds.has(question.id) === (status === 'mastered')))
    .filter(({row, question}) => {
      if (!words.length) return true
      const text = [row.section.title, row.chapter.title, question.prompt, ...question.tags].join(' ').normalize('NFKC').toLowerCase()
      return words.every(word => text.includes(word))
    })
  const shown = visible.slice(0, limit)
  const removable = new Set(visible.filter(({question}) => masteredIds.has(question.id)).map(({question}) => question.id))
  const recent = practiceSections.find(row => row.path === study.recent)
  const suggestions = recent ? [recent, ...starterLessons.filter(row => row !== recent)].slice(0, starterLessons.length) : starterLessons
  const emptyHint = collections.find(item => item.key === list)?.emptyHint

  function updateFilters(change: Partial<typeof defaultFilters>) {
    setFilters(current => ({...current, ...change}))
    setLimit(batchSize)
  }

  function updateStatus(value: string) {
    const next = new URLSearchParams(params)
    if (value) next.set('status', value)
    else next.delete('status')
    setParams(next, { replace:true })
    setLimit(batchSize)
  }

  function clearFilters() {
    updateFilters(defaultFilters)
    if (status) updateStatus('')
  }

  return <div className="notebook"><div className="notebook-heading"><div><BookMarked size={25}/><h1>我的错题本</h1></div><StudyBackup/></div>
    {!!study.chemReview?.length&&<Link className="btn-outline" to="/chem-review">化学课内判断 · {study.chemReview.length} 道待回练</Link>}
    <div className="collection-tabs" role="group" aria-label="学习记录">{collections.map(c => <button key={c.key} aria-pressed={list === c.key}
      onClick={() => { setList(c.key); setLimit(batchSize) }}>{c.name}（{study[c.key].length}）</button>)}</div>
    <div className="practice-filters"><label>学科<select value={subject} onChange={e => updateFilters({subject:e.target.value})}><option value="">全部学科</option>
      {subjects.map(s => <option key={s.id} value={s.id}>{s.name}</option>)}</select></label>
      <label>年级<select value={grade} onChange={e => updateFilters({grade:e.target.value})}><option value="">全部年级</option>
      <option value="7">七年级</option><option value="8">八年级</option><option value="9">九年级</option></select></label>
      <DifficultyFilter value={difficulty} change={value => updateFilters({difficulty:value})}/>
      {list === 'mistakeIds' && <label>掌握状态<select value={status} onChange={e => updateStatus(e.target.value)}>
        <option value="">全部状态</option><option value="pending">待复习</option><option value="mastered">已掌握</option>
      </select></label>}
      <label>搜索已存题目<input type="search" value={keyword} onChange={e => updateFilters({keyword:e.target.value})} placeholder="题干、标签或章节"/></label>
      <small aria-live="polite">共 {visible.length} 道{shown.length < visible.length && ' · 已显示 ' + shown.length + ' 道'}</small>
      {list === 'mistakeIds' && removable.size > 0 && <button className="btn-outline" onClick={() =>
        updateStudy(s => ({ mistakeIds:s.mistakeIds.filter(id => !(removable.has(id) && s.masteredIds.includes(id))) }))}>移出当前已掌握错题（{removable.size}）</button>}
    </div>
    {!shown.length && <section className="notebook-empty"><img src={import.meta.env.BASE_URL+'cat.svg'} alt="" width={48} height={48}/>
      <h2>{study[list].length ? '当前筛选下没有题目' : '这里还没有题目，喵。'}</h2>
      {study[list].length ? <button className="text-link" onClick={clearFilters}>清除筛选</button>
        : <><p>{emptyHint}</p><div className="starter-links">{suggestions.map(row => <Link key={row.path} to={row.path+'&tab=practice'}>
          {row === recent ? '继续练习 · ' : ''}{row.section.title}</Link>)}</div></>}
    </section>}
    {shown.map(({row,question}) => <div key={list+question.id} className="review-item"><Link className="text-link" to={row.path+'&tab=practice'}>{row.label} · {row.section.title}</Link>
      <ExerciseCard question={question} study={study}/></div>)}
    {shown.length < visible.length && <button className="btn-outline notebook-more" type="button"
      onClick={() => setLimit(value => value + batchSize)}>显示更多题目（还剩 {visible.length - shown.length} 道）</button>}
  </div>
}
