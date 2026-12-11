import { ArrowRight, BookOpen, FlaskConical } from 'lucide-react'
import { Link, NavLink, useParams } from 'react-router-dom'
import { chemistryExploreIndex } from '../data/chemistry/explore'
import { FormulaText } from '../components/FormulaText'
import { MathFigure } from '../components/MathFigure'
import { NotFound } from './NotFound'
import { ChemistryLife } from './ChemistryLife'
import { HistoryTimeline } from './ScienceHistory'
import './chemistryExplore.css'

const root = '/subject/chemistry/explore/'

export function ChemistryExploreLinks() {
  return <section className="chemistry-explore"><h2>化学拓展</h2><div className="chemistry-explore-links">
    {chemistryExploreIndex.map(([id,module])=><Link key={id} to={root+id} className="book-volume">
      <h3>{module.title} <ArrowRight aria-hidden="true" size={18}/></h3><p>{module.description}</p>
    </Link>)}
  </div></section>
}

export function ChemistryExplorePage() {
  const { moduleId } = useParams()
  const module = chemistryExploreIndex.find(([id])=>id===moduleId)?.[1]
  if (!module) return <NotFound/>
  return <section className={'chemistry-explore'+(moduleId==='life'?' chemistry-life':moduleId==='history'?' science-history-page':'')}>
    <Link className="text-link" to="/subject/chemistry">返回化学教材</Link><h1>{module.title}</h1>{moduleId!=='history'&&<p>{module.description}</p>}
    <nav className="chemistry-explore-nav volume-actions" aria-label="化学拓展模块">
      {chemistryExploreIndex.map(([id,item])=><NavLink className="btn-outline" key={id} to={root+id}>{item.title}</NavLink>)}
    </nav>
    {moduleId==='life'?<ChemistryLife/>:moduleId==='history'?<HistoryTimeline subject="chemistry"/>:<>
    <nav className="chemistry-story-index" aria-label="本模块目录">
      <h2>本模块目录</h2>
      <ol>{module.articles.map((article,index)=><li key={article.title}>
        <button type="button" className="text-link" onClick={()=>{
          const heading = document.getElementById('chem-story-'+index)
          heading?.focus({preventScroll:true})
          heading?.scrollIntoView?.({block:'start'})
        }}>{article.title}</button>
      </li>)}</ol>
    </nav>
    <div className="chemistry-articles">{module.articles.map((article, index)=>{
      const [book,chapter,section,label] = article.lesson
      return <article className="book-volume chemistry-article" key={article.title}>
        <h2 id={'chem-story-'+index} tabIndex={-1}>{article.title}</h2>
        <div className="chemistry-story-grid">
          <div>{article.paragraphs.map(paragraph=><p key={paragraph}><FormulaText>{paragraph}</FormulaText></p>)}</div>
          <MathFigure figure={article.figure} zoomTitle={article.title}/>
        </div>
        <div className="chemistry-story-grid chemistry-story-context">
          <div><h3>{article.context.title}</h3><p><FormulaText>{article.context.explanation}</FormulaText></p></div>
          <MathFigure figure={article.context.figure} zoomTitle={article.context.title}/>
        </div>
        <details className="guided-example"><summary>{article.question}</summary><p><FormulaText>{article.answer}</FormulaText></p></details>
        <div className="volume-actions">
          <Link className="btn-outline" to={'/subject/chemistry/book/'+book+'/chapter/ch-'+chapter+'?section=s-'+section}><BookOpen size={16}/>{label}</Link>
          {article.experiment && <Link className="btn-fill" to={'/animations/'+article.experiment}><FlaskConical size={16}/>打开互动实验</Link>}
        </div>
        {article.source && <p className="chemistry-source"><a className="text-link" href={article.source.url} target="_blank" rel="noreferrer">{article.source.label}</a></p>}
      </article>
    })}</div></>}
  </section>
}
