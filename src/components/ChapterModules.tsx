import { useRef, useState } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import type { Chapter, Section, WorkedExample } from '../types/curriculum'
import type { Study } from '../lib/study'
import { Experiment } from './animations/Experiment'
import { isAnimation } from './animations/registry'
import { FormulaText } from './FormulaText'
import { DifficultyFilter, ExerciseCard } from './ExerciseCard'
import { MathFigure } from './MathFigure'
import { PhotoFigure } from './PhotoFigure'
import { ConceptDetails, LessonMap } from './LessonMap'
import { animationTopics } from '../data/animationTopics'

const tabs = [
  { id: 'knowledge', name: '核心知识点' }, { id: 'exams', name: '高频考点' }, { id: 'pitfalls', name: '易错题型' },
  { id: 'practice', name: '分层习题' }, { id: 'animations', name: '本节动画' },
]

function GuidedExample({example, onPractice}: {example: WorkedExample; onPractice: () => void}) {
  return <section className="guided-example">
    <h3>跟做例题</h3>
    <p><FormulaText>{example.prompt}</FormulaText></p>
    <details><summary>给我一个思路</summary><p><FormulaText>{example.strategy}</FormulaText></p></details>
    <details><summary>看分步推理</summary>
      <ol>{example.steps.map((step,index)=><li key={index}><FormulaText>{step}</FormulaText></li>)}</ol>
      <p><strong>结论</strong>　<FormulaText>{example.answer}</FormulaText></p>
    </details>
    <button className="btn-outline" onClick={onPractice}>去做本节练习</button>
  </section>
}

function Practice({ section, chapter, study }: { section: Section; chapter: Chapter; study: Study }) {
  const [params,setParams] = useSearchParams()
  const [difficulty, setDifficulty] = useState('')
  const [featured, setFeatured] = useState(false)
  const [whole, setWhole] = useState(false)
  const [type, setType] = useState('')
  const [keyword, setKeyword] = useState('')
  const [unfinished, setUnfinished] = useState(false)
  const visual = params.get('view')==='visual'
  const pageSize = 12
  const [limit, setLimit] = useState(pageSize)
  const chapterQuestions = chapter.sections.flatMap(s=>s.exercises)
  const source = whole ? chapterQuestions : section.exercises
  const query = keyword.normalize('NFKC').toLowerCase().trim()
  const mastered = new Set(study.masteredIds)
  const questions = source.filter(q => (!difficulty || q.difficulty === difficulty) && (!featured || q.featured)
    && (!type || q.type === type) && (!unfinished || !mastered.has(q.id)) && (!visual || q.evidence || q.figure)
    && (!query || [q.prompt, ...q.tags].some(text => text.normalize('NFKC').toLowerCase().includes(query))))
  function setVisual(enabled: boolean) {
    const next = new URLSearchParams(params)
    if (enabled) next.set('view','visual')
    else next.delete('view')
    setParams(next,{replace:true})
  }
  function clearFilters() {
    setDifficulty('')
    setFeatured(false)
    setType('')
    setKeyword('')
    setUnfinished(false)
    setVisual(false)
    setLimit(pageSize)
  }
  if (!chapterQuestions.length) return <p className="module-empty">本章暂未收录习题。</p>
  return <><div className="practice-filters" onChange={() => setLimit(pageSize)}><label>范围<select value={whole?'chapter':'section'} onChange={e=>setWhole(e.target.value==='chapter')}>
    <option value="section">本节（{section.exercises.length}）</option><option value="chapter">全章（{chapterQuestions.length}）</option></select></label>
    <DifficultyFilter value={difficulty} change={setDifficulty}/>
    <label>题型<select value={type} onChange={e=>setType(e.target.value)}>
      <option value="">全部题型</option><option value="choice">选择题</option><option value="fill">填空题</option><option value="solution">解答题</option>
    </select></label>
    <label>搜本组题目<input type="search" placeholder="题干或知识点" value={keyword} onChange={e=>setKeyword(e.target.value)}/></label>
    <label className="check-filter"><input type="checkbox" checked={featured} onChange={e => setFeatured(e.target.checked)}/>只看重点习题</label>
    <label className="check-filter"><input type="checkbox" checked={unfinished} onChange={e => setUnfinished(e.target.checked)}/>只看未掌握</label>
    {chapterQuestions.some(q=>q.evidence||q.figure)&&<label className="check-filter"><input type="checkbox" checked={visual} onChange={e=>setVisual(e.target.checked)}/>只看图表题</label>}
    <small aria-live="polite">共 {questions.length} 道</small></div>
    {questions.slice(0,limit).map(q => <ExerciseCard key={q.id} question={q} study={study}/>)}
    {questions.length > limit && <button className="btn-outline" onClick={() => setLimit(value=>value+pageSize)}>再显示 {Math.min(pageSize,questions.length-limit)} 道</button>}
    {!source.length ? <p className="module-empty">本节暂未收录习题，可切换至全章练习。</p> : !questions.length && <p className="module-empty">没有符合筛选条件的题目。<button className="text-link" onClick={clearFilters}>清除筛选</button></p>}
  </>
}

export function ChapterModules({ section, chapter, study, bookUrl }: { section: Section; chapter: Chapter; study: Study; bookUrl: string }) {
  const [params, setParams] = useSearchParams()
  const tab = tabs.find(tab => tab.id === params.get('tab')) ?? tabs[0]
  const buttons = useRef<(HTMLButtonElement | null)[]>([])
  function select(id: string, visual = false) {
    const next = new URLSearchParams(params)
    next.set('tab', id)
    if (visual) next.set('view','visual')
    else if (id!=='practice') next.delete('view')
    setParams(next)
  }
  function goTo(id: string, visual = false) {
    select(id,visual)
    buttons.current[tabs.findIndex(item=>item.id===id)]?.focus()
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
    <section id="module-panel" role="tabpanel" tabIndex={0} aria-labelledby={'tab-'+tab.id}
      className={tab.id==='knowledge'&&section.lessonMap?'lesson-knowledge':undefined}>
      {tab.id === 'knowledge' && (section.knowledge.length ? <>
        {section.lessonMap&&<LessonMap map={section.lessonMap}
          onPractice={section.exercises.some(q=>q.figure||q.evidence)?()=>goTo('practice',true):undefined}/>}
        {section.figure && section.figure.id!==section.lessonMap?.figure?.id && !section.knowledge.some(point=>point.figure) && <MathFigure figure={section.figure}/>}
        {section.animationIds.some(isAnimation) && <div className="chapter-animation-link">
          <button className="btn-fill" onClick={()=>goTo('animations')}>动手试一试 · {section.animationIds.filter(isAnimation).map(id=>animationTopics[id]).join('、')}</button>
        </div>}
        {section.reference&&<p className="lesson-reference"><Link className="text-link" to={section.reference}>查本节的公式与单位</Link></p>}
        {section.conceptNote&&<aside className="chem-study-aid">
          <h3>概念辨析</h3>
          <p><strong><FormulaText>{section.conceptNote.question}</FormulaText></strong></p>
          <p><FormulaText>{section.conceptNote.answer}</FormulaText></p>
          <div className="volume-actions">{section.conceptNote.links.map(({path,label})=><Link key={path} className="btn-outline" to={path}>{label}</Link>)}</div>
        </aside>}
        {section.knowledge.map((k,index) => <div className={'reading'+(k.details?' concept-card':'')} key={k.title}><h3>{k.title}</h3>
          <p className={k.details?'concept-definition':undefined}><FormulaText>{k.explanation}</FormulaText></p>
          {k.figure && k.figure.id!==section.lessonMap?.figure?.id && <MathFigure figure={k.figure} zoomTitle={k.title}/>}
          {index===0&&section.photo&&<PhotoFigure photo={section.photo}/>}
          {k.details&&(section.lessonMap?<ConceptDetails details={k.details}/>:k.details.map(detail=><p key={detail}><FormulaText>{detail}</FormulaText></p>))}
          {k.tip && <aside className="reading tip"><strong>喵博士小贴士</strong><p><FormulaText>{k.tip}</FormulaText></p></aside>}</div>)}
        {section.knowledgeCheck && <section className="guided-example concept-check">
          <h3>用自己的话解释</h3>
          <p><FormulaText>{section.knowledgeCheck.question}</FormulaText></p>
          <details><summary>核对你的解释</summary><p><FormulaText>{section.knowledgeCheck.answer}</FormulaText></p></details>
        </section>}
        {section.workedExample && <GuidedExample example={section.workedExample} onPractice={()=>goTo('practice')}/>}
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
