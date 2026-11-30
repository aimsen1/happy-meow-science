import { useRef, useState } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import type { Chapter, Section } from '../types/curriculum'
import type { Study } from '../lib/study'
import { Experiment } from './animations/Experiment'
import { isAnimation } from './animations/registry'
import { FormulaText } from './FormulaText'
import { DifficultyFilter, ExerciseCard } from './ExerciseCard'
import { MathFigure } from './MathFigure'
import { animationTopics } from '../data/animationTopics'

const tabs = [
  { id: 'knowledge', name: '核心知识点' }, { id: 'exams', name: '高频考点' }, { id: 'pitfalls', name: '易错题型' },
  { id: 'practice', name: '分层习题' }, { id: 'animations', name: '本节动画' },
]

function Practice({ section, chapter, study }: { section: Section; chapter: Chapter; study: Study }) {
  const [difficulty, setDifficulty] = useState('')
  const [featured, setFeatured] = useState(false)
  const [whole, setWhole] = useState(false)
  const chapterQuestions = chapter.sections.flatMap(s=>s.exercises)
  const source = whole ? chapterQuestions : section.exercises
  const questions = source.filter(q => (!difficulty || q.difficulty === difficulty) && (!featured || q.featured))
  if (!chapterQuestions.length) return <p className="module-empty">本章暂未收录习题。</p>
  return <><div className="practice-filters"><label>范围<select value={whole?'chapter':'section'} onChange={e=>setWhole(e.target.value==='chapter')}>
    <option value="section">本节（{section.exercises.length}）</option><option value="chapter">全章（{chapterQuestions.length}）</option></select></label>
    <DifficultyFilter value={difficulty} change={setDifficulty}/>
    <label className="check-filter"><input type="checkbox" checked={featured} onChange={e => setFeatured(e.target.checked)}/>只看重点习题</label>
    <small aria-live="polite">共 {questions.length} 道</small></div>
    {questions.map(q => <ExerciseCard key={q.id} question={q} study={study}/>)}
    {!source.length ? <p className="module-empty">本节暂未收录习题，可切换至全章练习。</p> : !questions.length && <p className="module-empty">没有符合筛选条件的题目。<button className="text-link" onClick={() => {setDifficulty(''); setFeatured(false)}}>清除筛选</button></p>}
  </>
}

export function ChapterModules({ section, chapter, study, bookUrl }: { section: Section; chapter: Chapter; study: Study; bookUrl: string }) {
  const [params, setParams] = useSearchParams()
  const tab = tabs.find(tab => tab.id === params.get('tab')) ?? tabs[0]
  const buttons = useRef<(HTMLButtonElement | null)[]>([])
  function select(id: string) {
    const next = new URLSearchParams(params)
    next.set('tab', id)
    setParams(next)
  }
  return <><div className="module-tabs" role="tablist" aria-label="章节学习模块">{tabs.map((item, index) =>
    <button key={item.id} id={'tab-'+item.id} role="tab" aria-selected={item === tab} tabIndex={item === tab ? 0 : -1}
      aria-controls="module-panel" ref={el => { buttons.current[index] = el }} onClick={() => select(item.id)}
      onKeyDown={e => {
        const positions: Record<string,number> = { ArrowRight:(index+1)%tabs.length, ArrowLeft:(index+tabs.length-1)%tabs.length, Home:0, End:tabs.length-1 }
        const target = positions[e.key]
        if (typeof target !== 'number') return
        e.preventDefault(); select(tabs[target].id); buttons.current[target]?.focus()
      }}>{item.name}</button>)}</div>
    <section id="module-panel" role="tabpanel" tabIndex={0} aria-labelledby={'tab-'+tab.id}>
      {tab.id === 'knowledge' && (section.knowledge.length ? <>
        {section.figure && <MathFigure figure={section.figure}/>}
        {section.animationIds.includes('cube-net') && <div className="chapter-animation-link">
          <button className="btn-fill" onClick={()=>select('animations')}>动手试一试 · {animationTopics['cube-net']}</button>
        </div>}
        {section.knowledge.map(k => <div className="reading" key={k.title}><h3>{k.title}</h3>
          <FormulaText>{k.explanation}</FormulaText>{k.tip && <aside className="reading tip"><strong>喵博士小贴士</strong><p><FormulaText>{k.tip}</FormulaText></p></aside>}</div>)}
      </>
        : <p className="module-empty">本节已收录目录。<Link className="text-link" to={bookUrl}>查看本册电子教材</Link></p>)}
      {tab.id === 'exams' && (section.examPoints.length ? section.examPoints.map(point => <div className="reading tip" key={point.title}>
        <h3>{point.title}</h3><small aria-label={'考频参考 '+point.frequency+' 星'}>考频参考 {'★'.repeat(point.frequency)}{'☆'.repeat(5-point.frequency)}</small>
        <p><strong>解题方法</strong>　<FormulaText>{point.method}</FormulaText></p></div>) : <p className="module-empty">本节暂未收录高频考点。</p>)}
      {tab.id === 'pitfalls' && (section.pitfalls.length ? section.pitfalls.map(p => <dl className="pitfall" key={p.cause}>
        <dt>常见错因</dt><dd><FormulaText>{p.cause}</FormulaText></dd><dt>避坑指南</dt><dd><FormulaText>{p.guide}</FormulaText></dd>
        <dt>典型例题</dt><dd><FormulaText>{p.example}</FormulaText></dd></dl>) : <p className="module-empty">本节暂未收录易错题型。</p>)}
      {tab.id === 'practice' && <Practice section={section} chapter={chapter} study={study}/>}
      {tab.id === 'animations' && (section.animationIds.length ? section.animationIds.filter(isAnimation).map(id=><Experiment key={id} id={id}/>) : <p className="module-empty">本节暂无关联动画。</p>)}
    </section></>
}
