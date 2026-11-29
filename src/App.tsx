import { FlaskConical } from 'lucide-react'
import { Link, Route, Routes } from 'react-router-dom'
import { Layout } from './components/Layout'
import { Subject } from './pages/Subject'
import { ChapterPage } from './pages/Chapter'
import { NotFound } from './pages/NotFound'
import { ExperimentPreviews } from './components/ExperimentPreviews'
import { Home } from './pages/Home'
import { Notebook } from './pages/Notebook'

function AnimationLab() {
  return <section className="resource"><FlaskConical/><h1>动画实验室</h1>
    <p>互动实验开放前，可以先阅读对应小节。</p><ExperimentPreviews all/><Link to="/">返回学习首页</Link></section>
}
export function App() {
  return <Routes><Route element={<Layout/>}>
    <Route index element={<Home/>}/><Route path="subject/:subjectId" element={<Subject/>}/>
    <Route path="subject/:subjectId/book/:bookId" element={<Subject/>}/>
    <Route path="subject/:subjectId/book/:bookId/chapter/:chapterId" element={<ChapterPage/>}/>
    <Route path="animations" element={<AnimationLab/>}/><Route path="mistakes" element={<Notebook/>}/>
    <Route path="*" element={<NotFound/>}/>
  </Route></Routes>
}
