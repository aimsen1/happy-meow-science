import { lazy, type ComponentType, type LazyExoticComponent } from 'react'
import { animationTopics } from '../../data/animationTopics'
import type { ModelId } from '../../data/physics/models'
import type { SubjectId } from '../../types/curriculum'

export type AnimationId = keyof typeof animationTopics
interface Entry { subject: SubjectId; Component: LazyExoticComponent<ComponentType> }

function bench(id: ModelId) {
  return {subject:'physics', Component:lazy(()=>import('./PhysicsBench').then(m=>({default: m.createLab(id)})))} as const
}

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
  'line-region': {subject:'math',Component:lazy(()=>import('./MathStudio').then(m=>({default:m.studio('line-region')})))},
  'mirror-path': {subject:'math',Component:lazy(()=>import('./MathStudio').then(m=>({default:m.studio('mirror-path')})))},
  'polygon-bounds': {subject:'math',Component:lazy(()=>import('./MathStudio').then(m=>({default:m.studio('polygon-bounds')})))},
  'pascal-array': {subject:'math',Component:lazy(()=>import('./MathStudio').then(m=>({default:m.studio('pascal-array')})))},
  'survey-height': {subject:'math',Component:lazy(()=>import('./MathStudio').then(m=>({default:m.studio('survey-height')})))},
  'mean-balance': {subject:'math',Component:lazy(()=>import('./MathStudio').then(m=>({default:m.studio('mean-balance')})))},
  'circle-line': {subject:'math',Component:lazy(()=>import('./MathStudio').then(m=>({default:m.studio('circle-line')})))},
  'block-views': {subject:'math',Component:lazy(()=>import('./MathStudio').then(m=>({default:m.studio('block-views')})))},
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
  'echo-lab': bench('echo-lab'),
  'pinhole-lab': bench('pinhole-lab'),
  'spring-lab': bench('spring-lab'),
  'friction-lab': bench('friction-lab'),
  'pulley-lab': bench('pulley-lab'),
  'calorimetry-lab': bench('calorimetry-lab'),
  'joule-lab': bench('joule-lab'),
  'compass-lab': bench('compass-lab'),
  atom: {subject:'chemistry', Component:lazy(()=>import('./Atom').then(m=>({default:m.Atom})))},
  conservation: {subject:'chemistry', Component:lazy(()=>import('./Conservation').then(m=>({default:m.Conservation})))},
  'indicator-lab': {subject:'chemistry', Component:lazy(()=>import('./ChemistryExperiments').then(m=>({default:m.IndicatorLab})))},
  'chromatography-lab': {subject:'chemistry', Component:lazy(()=>import('./ChemistryExperiments').then(m=>({default:m.ChromatographyLab})))},
  'dilution-lab': {subject:'chemistry', Component:lazy(()=>import('./ChemistryExperiments').then(m=>({default:m.DilutionLab})))},
  'gas-prep-lab': {subject:'chemistry', Component:lazy(()=>import('./GasPrepLab').then(m=>({default:m.GasPrepLab})))},
  'solubility-lab': {subject:'chemistry', Component:lazy(()=>import('./SolubilityLab').then(m=>({default:m.SolubilityLab})))},
  'neutralization-lab': {subject:'chemistry', Component:lazy(()=>import('./NeutralizationLab').then(m=>({default:m.NeutralizationLab})))},
  'rotation-lab': {subject:'math',Component:lazy(()=>import('./RotationLab'))},
  'induction-lab': {subject:'physics',Component:lazy(()=>import('./InductionLab'))},
  'balance-lab': {subject:'chemistry',Component:lazy(()=>import('./BalanceLab'))},
  'compass-geometry': {subject:'math',Component:lazy(()=>import('./CompassGeometry'))},
  'incline-timing': {subject:'physics',Component:lazy(()=>import('./InclineTiming'))},
  'mass-ratios': {subject:'chemistry',Component:lazy(()=>import('./MassRatios'))},
  'parallel-angles': {subject:'math',Component:lazy(()=>import('./ParallelAngles'))},
  'light-delay': {subject:'physics',Component:lazy(()=>import('./LightDelay'))},
  'gas-volume': {subject:'chemistry',Component:lazy(()=>import('./GasVolume'))},
} satisfies Record<AnimationId,Entry>
export function isAnimation(id:string):id is AnimationId {return Object.hasOwn(registry,id)}
