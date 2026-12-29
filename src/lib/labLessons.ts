import { catalog } from './catalog'
import type { AnimationId } from '../components/animations/registry'

// 多课共用的实验按教学目标选主课，其余课仍按教材顺序展示。
export const focusLessons:Record<string,string>={
  'gas-volume':'化学是一门以实验为基础的科学',
  'light-delay':'光的直线传播',
  'parallel-angles':'平行线及其判定',
  'mass-ratios':'化学式与化合价',
  'number-line':'有理数',
  'area-product':'乘法公式',
  'linear-graphs':'一次函数',
  'frequency-lab':'用频率估计概率',
  'triangle-congruence-lab':'三角形全等的判定',
  'line-region':'一元一次不等式组',
  'mirror-path':'课题学习：最短路径问题',
  'polygon-bounds':'正多边形和圆',
  'pascal-array':'用列举法求概率',
  'mean-balance':'数据的集中趋势',
  'circle-line':'点和圆、直线和圆的位置关系',
  'block-views':'三视图',
  lens:'凸透镜成像的规律',
  circuit:'欧姆定律在串、并联电路中的应用',
  'motion-lab':'运动的快慢',
  'echo-lab':'声的利用',
  'friction-lab':'摩擦力',
  'pulley-lab':'机械效率',
  'calorimetry-lab':'比热容',
  'joule-lab':'焦耳定律',
  'compass-lab':'电生磁',
  atom:'原子的结构',
  conservation:'质量守恒定律',
  'indicator-lab':'实验活动 7 · 溶液酸碱性的检验',
  'balance-lab':'如何正确书写化学方程式',
}

export function lessonsForLab(id:AnimationId){
  const rows=catalog.filter(row=>row.section.animationIds.includes(id))
  const primary=rows.findIndex(row=>row.section.title===focusLessons[id])
  if(primary>0) rows.unshift(...rows.splice(primary,1))
  return rows
}
