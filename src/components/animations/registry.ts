import { lazy, type ComponentType, type LazyExoticComponent } from 'react'
import { animationTopics } from '../../data/animationTopics'
import type { SubjectId } from '../../types/curriculum'

export type AnimationId = keyof typeof animationTopics
interface Entry { subject: SubjectId; Component: LazyExoticComponent<ComponentType> }
export const registry = {
  'cube-net': {subject:'math', Component:lazy(()=>import('./CubeNet').then(m=>({default:m.CubeNet})))},
  'number-line': {subject:'math', Component:lazy(()=>import('./NumberLine').then(m=>({default:m.NumberLine})))},
  'area-product': {subject:'math', Component:lazy(()=>import('./AreaProduct').then(m=>({default:m.AreaProduct})))},
  'linear-graphs': {subject:'math', Component:lazy(()=>import('./LinearGraphs').then(m=>({default:m.LinearGraphs})))},
  'right-triangle': {subject:'math', Component:lazy(()=>import('./RightTriangle').then(m=>({default:m.RightTriangle})))},
  'frequency-lab': {subject:'math', Component:lazy(()=>import('./FrequencyLab').then(m=>({default:m.FrequencyLab})))},
  parabola: {subject:'math', Component:lazy(()=>import('./Parabola').then(m=>({default:m.Parabola})))},
  pythagoras: {subject:'math', Component:lazy(()=>import('./Pythagoras').then(m=>({default:m.Pythagoras})))},
  lens: {subject:'physics', Component:lazy(()=>import('./Lens').then(m=>({default:m.Lens})))},
  circuit: {subject:'physics', Component:lazy(()=>import('./Circuit').then(m=>({default:m.Circuit})))},
  atom: {subject:'chemistry', Component:lazy(()=>import('./Atom').then(m=>({default:m.Atom})))},
  conservation: {subject:'chemistry', Component:lazy(()=>import('./Conservation').then(m=>({default:m.Conservation})))},
} satisfies Record<AnimationId,Entry>
export function isAnimation(id:string):id is AnimationId {return Object.hasOwn(registry,id)}
