import { BookMarked, BookOpen, FlaskConical } from 'lucide-react'
import { Link, Route, Routes, useParams } from 'react-router-dom'
import { Layout } from './components/Layout'
import { SubjectSketch } from './components/SubjectSketch'
import { FormulaText } from './components/FormulaText'
import { subjects, subjectExamples } from './data/subjects'
import { Home } from './pages/Home'

function Subject() {
  const { subjectId } = useParams()
  const subject = subjects.find(item => item.id === subjectId)
  if (!subject) return <NotFound/>
  return <section className={'destination subject-card ' + subject.id}>
    <div className="card-top"><span className="english">{subject.english}</span><h1>{subject.name}</h1><p>{subject.description}</p><SubjectSketch subject={subject.id}/></div>
    <div className="destination-body"><p><BookOpen size={18}/> {subject.grades} · {subject.volumes} 册教材</p><h2>学习主题</h2><ul>{subject.topics.map(topic => <li key={topic}>{topic}</li>)}</ul>
      <aside className="formula-note"><h3>喵博士小贴士</h3><FormulaText>{subjectExamples[subject.id]}</FormulaText></aside><Link to="/">返回学习首页</Link></div>
  </section>
}
function Resource({ notebook }: { notebook?: boolean }) {
  return <section className="resource">{notebook ? <BookMarked/> : <FlaskConical/>}<h1>{notebook ? '我的错题本' : '动画实验室'}</h1>
    <p>{notebook ? '错题本还是空的，喵。' : '互动实验将随对应章节陆续开放。'}</p><Link to="/">返回学习首页</Link></section>
}
function NotFound() {
  return <section className="resource"><h1>没有找到这个页面</h1><Link to="/">返回学习首页</Link></section>
}
export function App() {
  return <Routes><Route element={<Layout/>}>
    <Route index element={<Home/>}/><Route path="subject/:subjectId" element={<Subject/>}/>
    <Route path="animations" element={<Resource/>}/><Route path="mistakes" element={<Resource notebook/>}/>
    <Route path="*" element={<NotFound/>}/>
  </Route></Routes>
}
