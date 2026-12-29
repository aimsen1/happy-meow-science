import { PracticePicks } from '../components/PracticePicks'
import { Link } from 'react-router-dom'
import { BookMarked, BookOpen, Compass, FileText, FlaskConical, Layers3 } from 'lucide-react'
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
      <div className="hero-copy">
        <p className="hero-kicker">七至九年级</p>
        <h1>初中数理化，<br/><em>从看懂到会做</em></h1>
        <p>按课时学知识，动手做实验，再用中考真题检验掌握情况。</p>
        <div className="hero-actions">
          <button className="primary" onClick={() => document.getElementById('subjects')?.focus()}><Compass size={17}/>开始学习</button>
          <Link className="btn-outline" to="/projects"><BookOpen size={17}/>生活探究</Link>
          <Link className="btn-outline" to="/exams"><FileText size={17}/>查中考真题</Link>
        </div>
      </div><StudyIllustration/>
    </section>
    {recent && <div className="recent"><BookOpen size={19}/><div><small>最近学习 · {recent.label}</small><Link to={recent.path}>继续学习《{recent.section.title}》</Link></div></div>}
    <section className="subjects" aria-labelledby="subjects">
      <div className="section-heading"><div className="section-title"><Layers3/><h2 id="subjects" tabIndex={-1}>学科学习</h2></div><span>{subjects.length} 门学科 · {books.length} 册教材</span></div>
      <div className="subject-grid">{subjects.map(s => {
        const volumes = books.filter(book => book.subject === s.id)
        const rows = catalog.filter(row => row.book.subject === s.id)
        const percent = Math.round(100 * rows.filter(row => study.completed.includes(row.path)).length / rows.length)
        return <Link className={'subject-card ' + s.id} key={s.id} to={'/subject/'+s.id}>
        <div className="card-top"><h3>{s.name}</h3><p>{s.description}</p><SubjectSketch subject={s.id}/></div>
        <div className="card-bottom"><span><BookOpen size={15}/>{s.grades}</span><span>{volumes.length} 册 · {volumes.reduce((n, b) => n+b.chapters.length, 0)} 章</span></div>
        <div className="progress-line"><progress max={100} value={percent} aria-label={s.name+'学习进度'}/><span>{percent}%</span></div>
      </Link>})}</div>
    </section>
    <section className="home-tools" aria-labelledby="tool-heading">
      <h2 id="tool-heading">实验与练习</h2>
      <div className="quick-grid">
        <Link to="/animations"><span className="quick-icon"><FlaskConical/></span><div><h3>动画实验室</h3><p>调整参数，观察图像和实验变化</p></div></Link>
        <Link to="/exams"><span className="quick-icon blue"><FileText/></span><div><h3>中考真题</h3><p>按年份、地区和学科查找试卷</p></div></Link>
        <Link to={pending ? "/mistakes?status=pending" : "/mistakes"}><span className="quick-icon amber"><BookMarked/></span><div><h3>我的错题本</h3><p>{pending} 道待复习错题</p></div></Link>
      </div>
    </section>
    <PracticePicks study={study}/>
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
