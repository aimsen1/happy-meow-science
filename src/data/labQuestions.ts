import type { AnimationId } from '../components/animations/registry'

// 条件列排在读数前面。控制项表示记录中可区分的输入，不推断未记录的变量。
export const labQuestions = {
  'circle-angle-lab':[2,'保持圆心角不变，让 P 分别在弦的两侧。两个圆周角的和是多少？如果两次都在同一段弧上呢？'],
  'inverse-proportion-lab':[2,'固定 k，改变 x。用两组数据比较矩形与三角形的面积。为什么换到另一支也可以验证？'],
  'triangle-congruence-lab':[2,'观察能构成的三角形个数。给定条件能否唯一确定形状和大小？先看两边的夹角是否已知。'],
  'pressure-lab':[3,'保持液体种类与深度不变，只转动探头。再固定方向改变深度。哪一次液面差改变了？'],
  'melting-lab':[3,'同一种样品以相同功率持续加热。能找到温度相同、状态或熔化进程不同的两个时刻吗？'],
  'gas-prep-lab':[3,'选同一种气体、同一个发生装置，只换收集方法。哪种方法适用？用气体的溶解性和相对空气的密度解释。'],
  'solubility-lab':[3,'固定溶质种类和加入量，比较温度不同时的溶解度与实际溶解量。饱和后再加溶质会怎样？'],
  'neutralization-lab':[1,'分别记录 9.9、10 和 10.1 mL 三个点。比较 pH、显色与溶质，能否只凭无色判定恰好中和？'],
  'echo-lab':[2,'保持声速不变，让距离加倍。回声等待时间怎样变化？反推距离时，为什么要除以 2？'],
  'pinhole-lab':[2,'固定物距，让屏距加倍。像高与屏距的比值是否相同？这两次的像朝向有变化吗？'],
  'spring-lab':[2,'固定劲度系数，比较两次非零拉力与伸长量的比。换一根弹簧还能直接沿用这个比吗？'],
  'friction-lab':[2,'保持压力相同，改变动摩擦因数。为什么匀速拉动时可以把测力计示数看成滑动摩擦力大小？'],
  'pulley-lab':[2,'保持动滑轮重力不变，改变货物重力。效率提高时，所需的力也一定减小吗？'],
  'calorimetry-lab':[2,'吸收相同热量、质量相等时，比热容较大的物质温升怎样？温升能直接告诉你末温吗？'],
  'joule-lab':[2,'电阻和通电时间不变，让电流从 1 A 变为 2 A。热量变成原来的几倍？'],
  'compass-lab':[2,'保持线针间距不变，让电流大小不变、方向相反。偏角的正负与绝对值各有什么变化？'],
  'line-region':[2,'把某一端点从不包含改为包含。如果该端点不满足另一个条件，整数解的个数会改变吗？'],
  'mirror-path':[2,'保持岸距不变，比较取水点移动前后的总路程。为什么把一个端点反射到对岸可以找到最短路线？'],
  'polygon-bounds':[1,'将边数加倍。比较两次上界与下界之差，为什么保留位数会限制你观察到的变化？'],
  'pascal-array':[2,'固定层数，选择关于中线对称的两个位置。交换两种走法后，路径数会改变吗？'],
  'survey-height':[2,'固定杆影，只改变树影。计算树高与树影长之比，为什么要在同一时刻测两条影子？'],
  'mean-balance':[2,'只把最大的数增大 5，均值和中位数各变了多少？用数据总和的变化解释。'],
  'circle-line':[2,'固定半径，让圆心到直线的距离从小于半径变为等于半径。弦长和交点个数各怎样变化？'],
  'block-views':[4,'只改变一摞积木的高度。能否让方块总数变化、主视图和左视图却都不变？'],
  'compass-geometry': [3,'固定 AB 为 6，两条半径同时从 4 改到 6。哪一步让等腰三角形成为等边三角形？'],
  'incline-timing': [2,'固定计时段，只改变初速度。前三秒末的累计路程之比还会是 1∶4∶9 吗？'],
  'mass-ratios': [2,'固定二氧化碳的分子数，把一氧化碳分子数加倍。折算前后的氧质量比分别怎样变？'],
} as const satisfies Partial<Record<AnimationId,readonly [number,string]>>

export type NoteId = keyof typeof labQuestions

export function labQuestion(id:AnimationId) {
  return Object.hasOwn(labQuestions,id) ? labQuestions[id as NoteId][1] : undefined
}
