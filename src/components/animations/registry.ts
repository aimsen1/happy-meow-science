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
  'triangle-congruence-lab': {subject:'math', Component:lazy(()=>import('./TriangleCongruenceLab').then(m=>({default:m.TriangleCongruenceLab})))},
  'circle-angle-lab': {subject:'math', Component:lazy(()=>import('./CircleAngleLab').then(m=>({default:m.CircleAngleLab})))},
  'inverse-proportion-lab': {subject:'math', Component:lazy(()=>import('./InverseProportionLab').then(m=>({default:m.InverseProportionLab})))},
  'circuit-workbench': {subject:'physics', Component:lazy(()=>import('./CircuitWorkbench').then(m=>({default:m.CircuitWorkbench})))},
  'optics-workbench': {subject:'physics', Component:lazy(()=>import('./OpticsWorkbench').then(m=>({default:m.OpticsWorkbench})))},
  lens: {subject:'physics', Component:lazy(()=>import('./Lens').then(m=>({default:m.Lens})))},
  circuit: {subject:'physics', Component:lazy(()=>import('./Circuit').then(m=>({default:m.Circuit})))},
  'motion-lab': {subject:'physics', Component:lazy(()=>import('./PhysicsExperiments').then(m=>({default:m.MotionLab})))},
  'sound-lab': {subject:'physics', Component:lazy(()=>import('./SoundLab').then(m=>({default:m.SoundLab})))},
  'buoyancy-lab': {subject:'physics', Component:lazy(()=>import('./PhysicsExperiments').then(m=>({default:m.BuoyancyLab})))},
  'lever-lab': {subject:'physics', Component:lazy(()=>import('./PhysicsExperiments').then(m=>({default:m.LeverLab})))},
  'density-lab': {subject:'physics', Component:lazy(()=>import('./DensityLab').then(m=>({default:m.DensityLab})))},
  'pressure-lab': {subject:'physics', Component:lazy(()=>import('./PressureLab').then(m=>({default:m.PressureLab})))},
  'melting-lab': {subject:'physics', Component:lazy(()=>import('./MeltingLab').then(m=>({default:m.MeltingLab})))},
  atom: {subject:'chemistry', Component:lazy(()=>import('./Atom').then(m=>({default:m.Atom})))},
  conservation: {subject:'chemistry', Component:lazy(()=>import('./Conservation').then(m=>({default:m.Conservation})))},
  'indicator-lab': {subject:'chemistry', Component:lazy(()=>import('./ChemistryExperiments').then(m=>({default:m.IndicatorLab})))},
  'chromatography-lab': {subject:'chemistry', Component:lazy(()=>import('./ChemistryExperiments').then(m=>({default:m.ChromatographyLab})))},
  'dilution-lab': {subject:'chemistry', Component:lazy(()=>import('./ChemistryExperiments').then(m=>({default:m.DilutionLab})))},
  'gas-prep-lab': {subject:'chemistry', Component:lazy(()=>import('./GasPrepLab').then(m=>({default:m.GasPrepLab})))},
  'solubility-lab': {subject:'chemistry', Component:lazy(()=>import('./SolubilityLab').then(m=>({default:m.SolubilityLab})))},
  'neutralization-lab': {subject:'chemistry', Component:lazy(()=>import('./NeutralizationLab').then(m=>({default:m.NeutralizationLab})))},
} satisfies Record<AnimationId,Entry>
export function isAnimation(id:string):id is AnimationId {return Object.hasOwn(registry,id)}
