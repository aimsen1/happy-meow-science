import { Route, Routes } from 'react-router-dom'
import { Layout } from './components/Layout'
import { Subject } from './pages/Subject'
import { ChapterPage } from './pages/Chapter'
import { NotFound } from './pages/NotFound'
import { AnimationLab } from './pages/AnimationLab'
import { Home } from './pages/Home'
import { Notebook } from './pages/Notebook'
import { ChemistryExplorePage } from './pages/ChemistryExplore'
import { PhysicsLife, PhysicsReference } from './pages/PhysicsResources'

export function App() {
  return <Routes><Route element={<Layout/>}>
    <Route index element={<Home/>}/><Route path="subject/:subjectId" element={<Subject/>}/>
    <Route path="subject/:subjectId/book/:bookId" element={<Subject/>}/>
    <Route path="subject/:subjectId/book/:bookId/chapter/:chapterId" element={<ChapterPage/>}/>
    <Route path="subject/chemistry/explore/:moduleId" element={<ChemistryExplorePage/>}/>
    <Route path="subject/physics/life" element={<PhysicsLife/>}/>
    <Route path="subject/physics/reference" element={<PhysicsReference/>}/>
    <Route path="animations" element={<AnimationLab/>}/><Route path="mistakes" element={<Notebook/>}/>
    <Route path="animations/:animationId" element={<AnimationLab/>}/>
    <Route path="*" element={<NotFound/>}/>
  </Route></Routes>
}
