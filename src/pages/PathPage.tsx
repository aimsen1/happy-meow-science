import { lazy, Suspense } from 'react'

const Paths=lazy(()=>import('./ConceptPaths'))

export function PathPage(){
  return <Suspense fallback={<p>正在加载学习路径…</p>}><Paths/></Suspense>
}
