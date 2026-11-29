import { useState } from 'react'
import { Link } from 'react-router-dom'
import { BookMarked } from 'lucide-react'
import { subjects } from '../data/subjects'
import { catalog } from '../lib/catalog'
import { useStudy } from '../hooks/useStudy'
import { updateStudy, type ExerciseList } from '../lib/study'
import { DifficultyFilter, ExerciseCard } from '../components/ExerciseCard'
import { StudyBackup } from '../components/StudyBackup'

const collections: { key: ExerciseList; name: string }[] = [
  { key: 'mistakeIds', name: '错题' }, { key: 'favoriteIds', name: '收藏夹' }, { key: 'masteredIds', name: '已掌握' },
]
const questions = catalog.flatMap(row => row.section.exercises.map(question => ({ row, question })))
const practiceSections = catalog.filter(row => row.section.exercises.length > 0)

export function Notebook() {
  const study = useStudy()
  const [list, setList] = useState<ExerciseList>('mistakeIds')
  const [subject, setSubject] = useState('')
  const [grade, setGrade] = useState('')
  const [difficulty, setDifficulty] = useState('')
  const visible = questions.filter(({row, question:q}) => study[list].includes(q.id) && (!subject || row.book.subject === subject)
    && (!grade || String(row.book.grade) === grade) && (!difficulty || q.difficulty === difficulty))
  const removable = visible.filter(({question:q}) => study.masteredIds.includes(q.id)).map(({question:q}) => q.id)
  return <div className="notebook"><div className="notebook-heading"><div><BookMarked size={25}/><h1>我的错题本</h1></div><StudyBackup/></div>
    <div className="collection-tabs" role="group" aria-label="学习记录">{collections.map(c => <button key={c.key} aria-pressed={list === c.key} onClick={() => setList(c.key)}>{c.name}（{study[c.key].length}）</button>)}</div>
    <div className="practice-filters"><label>学科<select value={subject} onChange={e => setSubject(e.target.value)}><option value="">全部学科</option>
      {subjects.map(s => <option key={s.id} value={s.id}>{s.name}</option>)}</select></label>
      <label>年级<select value={grade} onChange={e => setGrade(e.target.value)}><option value="">全部年级</option>
      <option value="7">七年级</option><option value="8">八年级</option><option value="9">九年级</option></select></label>
      <DifficultyFilter value={difficulty} change={setDifficulty}/><small aria-live="polite">共 {visible.length} 道</small>
      {list === 'mistakeIds' && removable.length > 0 && <button className="btn-outline" onClick={() =>
        updateStudy(s => ({ mistakeIds:s.mistakeIds.filter(id => !(removable.includes(id) && s.masteredIds.includes(id))) }))}>移出当前已掌握错题（{removable.length}）</button>}
    </div>
    {!visible.length && <section className="notebook-empty"><img src={import.meta.env.BASE_URL+'cat.svg'} alt="" width={48} height={48}/>
      <h2>{study[list].length ? '当前筛选下没有题目' : '这里还没有题目，喵。'}</h2>
      {study[list].length ? <button className="text-link" onClick={() => {setSubject('');setGrade('');setDifficulty('')}}>清除筛选</button>
        : <><p>选一个小节开始练习：</p><div className="starter-links">{practiceSections.map(row => <Link key={row.path} to={row.path+'&tab=practice'}>{row.section.title}</Link>)}</div></>}
    </section>}
    {visible.map(({row,question}) => <div key={list+question.id} className="review-item"><Link className="text-link" to={row.path+'&tab=practice'}>{row.label} · {row.section.title}</Link>
      <ExerciseCard question={question} study={study}/></div>)}
  </div>
}
