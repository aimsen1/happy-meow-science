import { EssentialsPanel } from './EssentialsPanel'
import { catalog as lessonCatalog } from '../lib/catalog'
import { ProjectLinks } from '../components/ProjectLinks'
import { lazy, Suspense, useRef, useState } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import type { Chapter, KnowledgePoint, Section, WorkedExample } from '../types/curriculum'
import type { Study } from '../lib/study'
import { Experiment } from './animations/Experiment'
import { isAnimation } from './animations/registry'
import { FormulaText } from './FormulaText'
import { DifficultyFilter, ExerciseCard } from './ExerciseCard'
import { DiagnosisPanel } from './Diagnosis'
import { MathFigure } from './MathFigure'
import { PhotoFigure } from './PhotoFigure'
import { MathReading } from './MathReading'
import { PhysicsNotebook } from './PhysicsNotebook'
import { ChemistryReading } from './ChemistryReading'
import { ChemistryReasoning } from './ChemistryReasoning'
import { ConceptDetails, LessonMap } from './LessonMap'
import { TransferPanel } from './TransferPanel'
import { ConceptComparisons } from './ConceptComparisons'
import { ExerciseEvidenceView } from './ExerciseEvidenceView'
import { animationTopics } from '../data/animationTopics'

const Recall=lazy(()=>import('./Recall').then(module=>({default:module.Recall})))

const tabs = [
  { id: 'knowledge', name: '核心知识点' }, { id: 'exams', name: '高频考点' }, { id: 'pitfalls', name: '易错题型' },
  { id: 'practice', name: '分层习题' }, { id: 'animations', name: '本节动画' },
]

function GuidedExample({example, onPractice, showSteps, practiceLabel = '去做本节练习', title = '跟做例题'}: {
  example: WorkedExample; onPractice?: () => void; showSteps?: boolean; practiceLabel?: string; title?: string
}) {
  return <section className="guided-example">
    <h3>{title}</h3>
    <p><FormulaText>{example.prompt}</FormulaText></p>
    {example.evidence && <ExerciseEvidenceView evidence={example.evidence} example/>}
    <details><summary>给我一个思路</summary><p><FormulaText>{example.strategy}</FormulaText></p></details>
    <details open={showSteps}><summary>看分步推理</summary>
      <ol>{example.steps.map((step,index)=><li key={index}><FormulaText>{step}</FormulaText></li>)}</ol>
      <p><strong>结论</strong>　<FormulaText>{example.answer}</FormulaText></p>
    </details>
    {onPractice&&<button className="btn-outline" onClick={onPractice}>{practiceLabel}</button>}
  </section>
}

function KnowledgeCards({points,section,onInquiry,showOutline=false}:{points:KnowledgePoint[];section:Section;onInquiry?:()=>void;showOutline?:boolean}) {
  const [allExpanded, setAllExpanded] = useState<boolean | null>(null)
  const hasDetailCards = showOutline && points.length >= 3 && section.lessonMap && points.some(point => point.details && !point.inquiry)
  return <>
    {hasDetailCards && <nav tabIndex={-1} className="concept-outline" aria-label="本节核心概念速览">
      <div className="concept-outline-head">
        <strong>本节核心概念（{points.length} 项）</strong>
        <button type="button" className="btn-outline concept-toggle-all" onClick={() => setAllExpanded(prev => prev === true ? false : true)}>
          {allExpanded === true ? '收起全部详解' : '展开全部详解'}
        </button>
      </div>
      <div className="concept-pills">
        {points.map((point, index) => <button type="button" key={point.title + '-' + index} className="concept-pill"
          onClick={() => document.getElementById('concept-card-' + index)?.scrollIntoView({ behavior: 'smooth', block: 'start' })}>
          <span>{String(index + 1).padStart(2, '0')}</span>{point.title}
        </button>)}
      </div>
    </nav>}
    {points.map((point,index) => <div id={'concept-card-' + index} className={'reading'+(point.details?' concept-card':'')+(point.inquiry?' inquiry-card':'')} key={point.title+'-'+index}>
      {point.inquiry&&<span className="inquiry-label">理解与应用</span>}
      <h3 className={point.details&&!point.inquiry?'concept-heading':undefined}>
        {point.details&&!point.inquiry&&<span className="concept-index" aria-hidden="true">{String(index+1).padStart(2,'0')}</span>}
        {point.title}
      </h3>
      <p className={point.details?'concept-definition':undefined}><FormulaText>{point.explanation}</FormulaText></p>
      {point.figure && point.figure.id!==section.lessonMap?.figure?.id && <MathFigure figure={point.figure} zoomTitle={point.title}/>}
      {index===0&&section.photo&&<PhotoFigure photo={section.photo}/>}
      {point.details&&(section.lessonMap?<ConceptDetails details={point.details} expanded={point.inquiry} openState={point.inquiry ? undefined : allExpanded}/>:point.details.map(detail=><p key={detail}><FormulaText>{detail}</FormulaText></p>))}
      {point.inquiry&&onInquiry&&<button className="btn-outline" onClick={onInquiry}>做本节探究与应用题</button>}
      {point.tip && <aside className="reading tip"><strong>喵博士小贴士</strong><p><FormulaText>{point.tip}</FormulaText></p></aside>}
    </div>)}
  </>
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
  const inquiry = params.get('focus')==='inquiry'
  const pageSize = 12
  const [limit, setLimit] = useState(pageSize)
  const chapterQuestions = chapter.sections.flatMap(s=>s.exercises)
  const source = whole ? chapterQuestions : section.exercises
  const query = keyword.normalize('NFKC').toLowerCase().trim()
  const mastered = new Set(study.masteredIds)
  const questions = source.filter(q => (!difficulty || q.difficulty === difficulty) && (!featured || q.featured)
    && (!type || q.type === type) && (!unfinished || !mastered.has(q.id)) && (!visual || q.evidence || q.figure) && (!inquiry || q.inquiry)
    && (!query || [q.prompt, ...q.tags].some(text => text.normalize('NFKC').toLowerCase().includes(query))))
  function setFilter(key: 'view' | 'focus', value?: 'visual' | 'inquiry') {
    const next = new URLSearchParams(params)
    if (value) next.set(key,value)
    else next.delete(key)
    setParams(next,{replace:true})
  }
  function clearFilters() {
    setDifficulty('')
    setFeatured(false)
    setType('')
    setKeyword('')
    setUnfinished(false)
    const next = new URLSearchParams(params)
    next.delete('view')
    next.delete('focus')
    setParams(next,{replace:true})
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
    {chapterQuestions.some(q=>q.evidence||q.figure)&&<label className="check-filter"><input type="checkbox" checked={visual} onChange={e=>setFilter('view',e.target.checked?'visual':undefined)}/>只看图表题</label>}
    {chapterQuestions.some(q=>q.inquiry)&&<label className="check-filter"><input type="checkbox" checked={inquiry} onChange={e=>setFilter('focus',e.target.checked?'inquiry':undefined)}/>只看探究与应用题</label>}
    <small aria-live="polite">共 {questions.length} 道</small></div>
    {questions.slice(0,limit).map(q => <ExerciseCard key={q.id} question={q} study={study}/>)}
    {questions.length > limit && <button className="btn-outline" onClick={() => setLimit(value=>value+pageSize)}>再显示 {Math.min(pageSize,questions.length-limit)} 道</button>}
    {!source.length ? <p className="module-empty">本节暂未收录习题，可切换至全章练习。</p> : !questions.length && <p className="module-empty">没有符合筛选条件的题目。<button className="text-link" onClick={clearFilters}>清除筛选</button></p>}
  </>
}

export function ChapterModules({ section, chapter, study, bookUrl }: { section: Section; chapter: Chapter; study: Study; bookUrl: string }) {
  const [params, setParams] = useSearchParams()
  const tab = tabs.find(tab => tab.id === params.get('tab')) ?? tabs[0]
  const currentLesson=lessonCatalog.find(r=>r.section===section)
  const corePoints = section.knowledge.filter(point => point.core)
  const buttons = useRef<(HTMLButtonElement | null)[]>([])
  function select(id: string, filter?: 'visual' | 'inquiry') {
    const next = new URLSearchParams(params)
    next.set('tab', id)
    if (filter || id!=='practice') {
      next.delete('view')
      next.delete('focus')
    }
    if (filter==='visual') next.set('view','visual')
    if (filter==='inquiry') next.set('focus','inquiry')
    setParams(next)
  }
  function goTo(id: string, filter?: 'visual' | 'inquiry') {
    select(id,filter)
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
        {currentLesson?.essentials && <><EssentialsPanel key={currentLesson.path} items={currentLesson.essentials} check={currentLesson.check} prompt={currentLesson.prompt}/>
          <Link className="text-link" to={'/compare?subject='+currentLesson.book.subject+'&chapter='+chapter.number+'&mode=read'}>连读本章必记</Link></>}
        <Suspense fallback={<p>正在加载自测卡…</p>}><Recall section={section} onPractice={()=>goTo('practice')}/></Suspense>
        {bookUrl.startsWith('/subject/math/') && <MathReading number={chapter.number+'.'+section.id.slice(2)} ids={section.animationIds}/>}
        {bookUrl.startsWith('/subject/physics/') && <PhysicsNotebook key={'notes-'+chapter.id+section.id} number={chapter.number+'.'+section.id.slice(2)} ids={section.animationIds}/>}
        {section.chemistryCase && <nav className="chem-jumps" aria-label="本节学习导航">
          {[
            ['.reading-lesson', '课本逐点读'], ['.lesson-map', '本节重点'], ['.chem-reasoning', '推理练习'],
            ['.concept-outline', '概念精讲'], ['.concept-check', '课末自检'],
          ].map(([selector, label]) => <button type="button" key={selector} onClick={event => {
            const target = event.currentTarget.closest('#module-panel')?.querySelector<HTMLElement>(selector)
            target?.focus({ preventScroll: true })
            target?.scrollIntoView({ block: 'start' })
          }}>{label}</button>)}
        </nav>}
        {section.chemistryCase && <ChemistryReading key={'reading-' + chapter.id + section.id} chapter={chapter.number} section={section.id}/>}
        {section.lessonMap&&<LessonMap map={section.lessonMap}
          onPractice={!section.visualExample&&section.exercises.some(q=>q.figure||q.evidence)?()=>goTo('practice','visual'):undefined}/>}
        {section.chemistryCase && <ChemistryReasoning key={chapter.id + section.id} number={chapter.number+'.'+section.id.slice(2)} activity={section.chemistryCase}/>}
        {section.visualExample && <GuidedExample example={section.visualExample} title="跟做图解例题"
          practiceLabel="做本节图表题" onPractice={()=>goTo('practice','visual')}/>}
        {section.figure && section.figure.id!==section.lessonMap?.figure?.id && !section.knowledge.some(point=>point.figure) && <MathFigure figure={section.figure}/>}
        {section.animationIds.some(isAnimation) && <div className="chapter-animation-link">
          <button className="btn-fill" onClick={()=>goTo('animations')}>动手试一试 · {section.animationIds.filter(isAnimation).map(id=>animationTopics[id]).join('、')}</button>
        </div>}
        {section.reference&&<p className="lesson-reference"><Link className="text-link" to={section.reference}>查本节的公式与单位</Link></p>}
        <TransferPanel path={bookUrl+'/chapter/'+chapter.id+'?section='+section.id}/>
        <ProjectLinks lesson={bookUrl+'/chapter/'+chapter.id+'?section='+section.id}/>
        {section.conceptComparisons&&<ConceptComparisons comparisons={section.conceptComparisons}/>}
        {section.conceptNote&&<aside className="chem-study-aid">
          <h3>联系实验与资料</h3>
          <p><strong><FormulaText>{section.conceptNote.question}</FormulaText></strong></p>
          <p><FormulaText>{section.conceptNote.answer}</FormulaText></p>
          <div className="volume-actions">{section.conceptNote.links.map(({path,label})=><Link key={path} className="btn-outline" to={path}>{label}</Link>)}</div>
        </aside>}
        {corePoints.length > 0 ? <>
          <section className="textbook-knowledge" aria-labelledby="textbook-knowledge-heading">
            <h3 id="textbook-knowledge-heading">教材知识精讲</h3>
            <ol>{corePoints.map(point=><li key={point.title}>
              <h4><FormulaText>{point.title}</FormulaText></h4>
              <p><FormulaText>{point.explanation}</FormulaText></p>
              {point.details?.map(example => <details className="concept-more" key={example}>
                <summary>看具体例子</summary><p><FormulaText>{example}</FormulaText></p>
              </details>)}
            </li>)}</ol>
          </section>
          {section.workedExample && <GuidedExample example={section.workedExample} showSteps
            onPractice={section.followUpExample?undefined:()=>goTo('practice')}/>}
          {section.followUpExample && <GuidedExample title="再看一例" example={section.followUpExample}
            onPractice={()=>goTo('practice')}/>}
          <details className="supplemental-knowledge">
            <summary>更多讲解、联想与例子</summary>
            <KnowledgeCards points={section.knowledge.filter(point=>!point.core)} section={section}/>
          </details>
        </> : <KnowledgeCards points={section.knowledge} section={section} showOutline onInquiry={()=>goTo('practice','inquiry')}/>}
        {section.knowledgeCheck && <section tabIndex={-1} className="guided-example concept-check">
          <h3>用自己的话解释</h3>
          <p><FormulaText>{section.knowledgeCheck.question}</FormulaText></p>
          <details><summary>核对你的解释</summary><p><FormulaText>{section.knowledgeCheck.answer}</FormulaText></p></details>
        </section>}
        {corePoints.length===0 && section.workedExample && <GuidedExample example={section.workedExample} onPractice={()=>goTo('practice')}/>}
      </>
        : <p className="module-empty">本节已收录目录。<Link className="text-link" to={bookUrl}>查看本册电子教材</Link></p>)}
      {tab.id === 'exams' && (section.examPoints.length ? section.examPoints.map(point => <div className="reading tip" key={point.title}>
        <h3>{point.title}</h3><small aria-label={'考频参考 '+point.frequency+' 星'}>考频参考 {'★'.repeat(point.frequency)}{'☆'.repeat(5-point.frequency)}</small>
        <p><strong>解题方法</strong>　<FormulaText>{point.method}</FormulaText></p></div>) : <p className="module-empty">本节暂未收录高频考点。</p>)}
      {tab.id === 'pitfalls' && <><DiagnosisPanel chapter={chapter}/>{section.conceptComparisons&&<ConceptComparisons comparisons={section.conceptComparisons}/>}
        {section.pitfalls.length ? section.pitfalls.map(p => <dl className="pitfall" key={p.cause}>
        <dt>常见错因</dt><dd><FormulaText>{p.cause}</FormulaText></dd><dt>避坑指南</dt><dd><FormulaText>{p.guide}</FormulaText></dd>
        <dt>典型例题</dt><dd><FormulaText>{p.example}</FormulaText></dd></dl>) : !section.conceptComparisons&&<p className="module-empty">本节暂未收录易错题型。</p>}</>}
      {tab.id === 'practice' && <Practice section={section} chapter={chapter} study={study}/>}
      {tab.id === 'animations' && (section.animationIds.length ? section.animationIds.filter(isAnimation).map(id=><Experiment key={id} id={id}/>) : <p className="module-empty">本节暂无关联动画。</p>)}
    </section></>
}
