import { BookMarked, FlaskConical } from 'lucide-react'
import { Link, Route, Routes } from 'react-router-dom'
import { Layout } from './components/Layout'
import { Subject } from './pages/Subject'
import { ChapterPage } from './pages/Chapter'
import { NotFound } from './pages/NotFound'
import { ExperimentPreviews } from './components/ExperimentPreviews'
import { Home } from './pages/Home'

function Resource({ notebook }: { notebook?: boolean }) {
  return <section className="resource">{notebook ? <BookMarked/> : <FlaskConical/>}<h1>{notebook ? '我的错题本' : '动画实验室'}</h1>
    <p>{notebook ? '错题本还是空的，喵。' : '互动实验开放前，可以先阅读对应小节。'}</p>{!notebook && <ExperimentPreviews all/>}<Link to="/">返回学习首页</Link></section>
}
export function App() {
  return <Routes><Route element={<Layout/>}>
    <Route index element={<Home/>}/><Route path="subject/:subjectId" element={<Subject/>}/>
    <Route path="subject/:subjectId/book/:bookId" element={<Subject/>}/>
    <Route path="subject/:subjectId/book/:bookId/chapter/:chapterId" element={<ChapterPage/>}/>
    <Route path="animations" element={<Resource/>}/><Route path="mistakes" element={<Resource notebook/>}/>
    <Route path="*" element={<NotFound/>}/>
  </Route></Routes>
}
