import { useId, useState } from 'react'
import { Bookmark, BookMarked, Check, Eye, EyeOff, Star } from 'lucide-react'
import type { Difficulty, Exercise } from '../types/curriculum'
import { toggleExercise, type Study } from '../lib/study'
import { FormulaText } from './FormulaText'
import { MathFigure } from './MathFigure'
import { ExerciseEvidenceView } from './ExerciseEvidenceView'

const difficultyNames: Record<Difficulty, string> = { easy: '简单', medium: '中等', hard: '难' }
const typeNames = { choice: '选择题', fill: '填空题', solution: '解答题' }

export function DifficultyFilter({ value, change }: { value: string; change: (value: string) => void }) {
  return <label>难度<select value={value} onChange={e => change(e.target.value)}>
    <option value="">全部难度</option><option value="easy">简单 · 基础巩固</option>
    <option value="medium">中等 · 能力提升</option><option value="hard">难 · 压轴培优</option>
  </select></label>
}

export function ExerciseCard({ question: q, study }: { question: Exercise; study: Study }) {
  const [open, setOpen] = useState(false)
  const [attempt, setAttempt] = useState('')
  const [checked, setChecked] = useState(false)
  const id = useId()
  const mistake = study.mistakeIds.includes(q.id)
  const favorite = study.favoriteIds.includes(q.id)
  const mastered = study.masteredIds.includes(q.id)
  return <article className="exercise-card" aria-labelledby={id + '-prompt'}>
    <div className="question-meta"><span>{typeNames[q.type]}</span><span className={'level ' + q.difficulty}>{difficultyNames[q.difficulty]}</span>
      {q.featured && <span className="featured"><Star size={13}/>重点习题</span>}</div>
    <h3 id={id + '-prompt'}><FormulaText>{q.prompt}</FormulaText></h3>
    {q.figure && <MathFigure figure={q.figure} zoomTitle="习题图示"/>}
    {q.evidence && <ExerciseEvidenceView evidence={q.evidence}/>}
    {q.type === 'choice' ? <fieldset className="choices"><legend className="sr-only">选择你的答案</legend>
      {q.options?.map((option, index) => <label key={index}><input type="radio" name={id} checked={attempt === String(index)} onChange={() => { setAttempt(String(index)); setChecked(false) }}/>
        <span>{String.fromCharCode(65+index)}. <FormulaText>{option}</FormulaText></span></label>)}</fieldset>
      : <label className="draft">{q.type === 'solution' ? '我的解题过程' : '我的答案'}
        {q.type === 'solution' ? <textarea rows={3} value={attempt} onChange={e => setAttempt(e.target.value)}/> : <input value={attempt} onChange={e => setAttempt(e.target.value)}/>}
      </label>}
    {q.correctOption !== undefined && <div className="choice-feedback">
      <button className="btn-outline" disabled={attempt === ''} onClick={() => setChecked(true)}>核对选择</button>
      <span role="status">{checked ? Number(attempt) === q.correctOption ? '答对了。' : '还没答对，可以再选一次。' : ''}</span>
    </div>}
    <button className="answer-toggle" aria-expanded={open} aria-controls={id + '-answer'} onClick={() => setOpen(!open)}>
      {open ? <EyeOff size={16}/> : <Eye size={16}/>} {open ? '收起答案与解析' : '查看答案与解析'}
    </button>
    <div id={id + '-answer'} hidden={!open}>{open && <div className="solution">
      <h4>参考答案</h4><p><FormulaText>{q.answer}</FormulaText></p><h4>分步解析</h4>
      <ol>{q.steps.map((step,i) => <li key={i}><FormulaText>{step}</FormulaText></li>)}</ol>
      <div className="topic-tags"><span>考查知识点</span>{q.tags.map(tag => <span key={tag}>{tag}</span>)}</div>
    </div>}</div>
    <div className="question-actions">
      <button aria-pressed={mistake} onClick={() => toggleExercise('mistakeIds', q.id)}><BookMarked/>{mistake ? '移出错题本' : '加入错题本'}</button>
      <button aria-pressed={favorite} onClick={() => toggleExercise('favoriteIds', q.id)}><Bookmark/>{favorite ? '取消收藏' : '收藏题目'}</button>
      <button aria-pressed={mastered} onClick={() => toggleExercise('masteredIds', q.id)}><Check/>{mastered ? '已掌握 · 撤销' : '标记已掌握'}</button>
    </div>
  </article>
}
