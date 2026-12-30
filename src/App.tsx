import { lazy, Suspense } from 'react'
import { Route, Routes } from 'react-router-dom'
import { Layout } from './components/Layout'
import { Subject } from './pages/Subject'
import { ChapterPage } from './pages/Chapter'
import { NotFound } from './pages/NotFound'
import { AnimationLab } from './pages/AnimationLab'
import { PathPage } from './pages/PathPage'
import { Home } from './pages/Home'
import { Notebook } from './pages/Notebook'
import { ChemistryExplorePage } from './pages/ChemistryExplore'
import { MathFun } from './components/MathReading'
import { PhysicsFun } from './pages/PhysicsFun'
import { PhysicsLife, PhysicsReference } from './pages/PhysicsResources'
import { PhysicsHistory, MathHistory } from './pages/ScienceHistory'
import { ChemistryEquipment, ChemistryEquations, ChemistrySubstances } from './pages/ChemistryReference'
import { ChemistryLab } from './pages/ChemistryLab'
import { ChemistryVideos } from './pages/ChemistryVideos'
import { PeriodicTable } from './pages/PeriodicTable'
import { ExamLibrary } from './pages/ExamLibrary'

const CompareReview=lazy(()=>import('./pages/CompareReview'))
const ReasoningPage=lazy(()=>import('./pages/ReasoningPage'))
const ChemReview=lazy(()=>import('./pages/ChemReview'))
const Graphs=lazy(()=>import('./pages/Graphs'))
const Projects=lazy(()=>import('./pages/Projects'))

export function App() {
  return <Routes><Route element={<Layout/>}>
    <Route index element={<Home/>}/><Route path="subject/:subjectId" element={<Subject/>}/>
    <Route path="subject/:subjectId/book/:bookId" element={<Subject/>}/>
    <Route path="subject/:subjectId/book/:bookId/chapter/:chapterId" element={<ChapterPage/>}/>
    <Route path="subject/chemistry/explore/:moduleId" element={<ChemistryExplorePage/>}/>
    <Route path="reasoning/:subject/:number?" element={<Suspense fallback={<p>正在准备推理题…</p>}><ReasoningPage/></Suspense>}/>
    <Route path="chem-review" element={<Suspense fallback={<p>正在准备回练…</p>}><ChemReview/></Suspense>}/>
    <Route path="graphs/:id?" element={<Suspense fallback={<p>正在准备图表…</p>}><Graphs/></Suspense>}/>
    <Route path="paths" element={<PathPage/>}/>
    <Route path="subject/chemistry/videos" element={<ChemistryVideos/>}/>
    <Route path="subject/chemistry/lab" element={<ChemistryLab/>}/>
    <Route path="subject/chemistry/equations" element={<ChemistryEquations/>}/>
    <Route path="subject/chemistry/substances" element={<ChemistrySubstances/>}/>
    <Route path="subject/chemistry/periodic" element={<PeriodicTable/>}/>
    <Route path="subject/chemistry/equipment" element={<ChemistryEquipment/>}/>
    <Route path="subject/math/fun" element={<MathFun/>}/>
    <Route path="subject/math/history" element={<MathHistory/>}/>
    <Route path="subject/physics/history" element={<PhysicsHistory/>}/>
    <Route path="subject/physics/fun" element={<PhysicsFun/>}/>
    <Route path="subject/physics/life" element={<PhysicsLife/>}/>
    <Route path="subject/physics/reference" element={<PhysicsReference/>}/>
    <Route path="compare" element={<Suspense fallback={<p>正在加载辨析题…</p>}><CompareReview/></Suspense>}/>
    <Route path="projects/:projectId?" element={<Suspense fallback={<p>正在加载探究…</p>}><Projects/></Suspense>}/>
    <Route path="exams" element={<ExamLibrary/>}/>
    <Route path="animations" element={<AnimationLab/>}/><Route path="mistakes" element={<Notebook/>}/>
    <Route path="animations/:animationId" element={<AnimationLab/>}/>
    <Route path="*" element={<NotFound/>}/>
  </Route></Routes>
}
