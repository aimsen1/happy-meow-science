import { Link } from 'react-router-dom'
import { BookOpen, Compass, FlaskConical, Layers3, PawPrint } from 'lucide-react'
import { subjects } from '../data/subjects'
import { StudyIllustration } from '../components/StudyIllustration'
import { SubjectSketch } from '../components/SubjectSketch'
import { books } from '../data/books'
import { catalog, chapterPath } from '../lib/catalog'
import { featuredChapters } from '../data/featured'
import { useStudy } from '../hooks/useStudy'
import { ExperimentPreviews } from '../components/ExperimentPreviews'

export function Home() {
  const study = useStudy()
  const pending = study.mistakeIds.filter(id => !study.masteredIds.includes(id)).length
  const recent = catalog.find(row => row.path === study.recent)
  return <>
    <section className="hero">
      <div className="hero-copy"><div className="hero-kicker"><PawPrint size={16}/> 快乐喵学习空间</div>
        <h1>带着好奇心，<br/><em>探索数理化。</em></h1>
        <p>和喵博士一起，从一个问题开始，发现知识的乐趣。</p>
        <button className="primary" onClick={() => document.getElementById('subjects')?.focus()}><Compass size={17}/>选择学科</button>
      </div><StudyIllustration/>
    </section>
    <section className="subjects" aria-labelledby="subjects">
      <div className="section-heading"><div className="section-title"><Layers3/><h2 id="subjects" tabIndex={-1}>学科学习</h2></div><span>{subjects.length} 门学科 · {books.length} 册教材</span></div>
      <div className="subject-grid">{subjects.map(s => {
        const volumes = books.filter(book => book.subject === s.id)
        const rows = catalog.filter(row => row.book.subject === s.id)
        const percent = Math.round(100 * rows.filter(row => study.completed.includes(row.path)).length / rows.length)
        return <Link className={'subject-card ' + s.id} key={s.id} to={'/subject/'+s.id}>
        <div className="card-top"><span className="english">{s.english}</span><h3>{s.name}</h3><p>{s.description}</p><SubjectSketch subject={s.id}/></div>
        <div className="card-bottom"><span><BookOpen size={15}/>{s.grades}</span><span>{volumes.length} 册 · {volumes.reduce((n, b) => n+b.chapters.length, 0)} 章</span></div>
        <div className="progress-line"><progress max={100} value={percent} aria-label={s.name+'学习进度'}/><span>{percent}%</span></div>
      </Link>})}</div>
    </section>
    {recent && <div className="recent"><BookOpen size={19}/><div><small>最近学习 · {recent.label}</small><Link to={recent.path}>继续学习《{recent.section.title}》</Link></div></div>}
    <div className="quick-grid"><Link to="/animations"><span className="quick-icon"><FlaskConical/></span><div><h3>动画实验室</h3><p>用图像与实验理解抽象概念</p></div></Link>
    <Link to="/mistakes"><span className="quick-icon amber"><BookOpen/></span><div><h3>我的错题本</h3><p>{pending} 道待复习错题</p></div></Link></div>
    <ExperimentPreviews/>
    <section className="featured-chapters"><h2>精选章节</h2><div className="subject-grid">{featuredChapters.map(ref=>{
      const book=books.find(b=>b.id===ref.bookId)!
      const chapter=book.chapters.find(c=>c.id===ref.chapterId)!
      return <Link key={book.id+chapter.id} to={chapterPath(book,chapter)} className="book-volume">
        <small>{subjects.find(s=>s.id===book.subject)?.name} · {book.title}</small><h3>{chapter.title}</h3>
        <span>{chapter.sections.length} 节 · {chapter.sections.reduce((n,s)=>n+s.exercises.length,0)} 道分层习题</span>
      </Link>
    })}</div></section>
  </>
}
