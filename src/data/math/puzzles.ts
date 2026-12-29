import type { AnimationId } from '../../components/animations/registry'
import type { Challenge } from '../physics/challenges'

export const puzzles: Partial<Record<AnimationId,Challenge>> = {
  'line-region': {
    title:'身高刚好够能进吗？',question:'要求大于 1 且不超过 4，整数有几个？',options:['三个','四个'],correct:0,
    task:'把端点调到 1 和 4，再单独改变左端点的开闭。',
    reason:'2、3、4 都能取，1 不能取。把大于改成大于等于才多出一个。',
  },
  'mirror-path': {
    title:'先去河边再回家',question:'起点与终点离河岸一样远时，最短路线的取水点在哪？',options:['离起点最近处','两个垂足的中点'],correct:1,
    task:'先把起点高度调成 3，移动取水点，再点最短路径核对。',
    reason:'反射后两点高度一正一负且绝对值相等，直线与河岸的交点正好平分水平距离。',
  },
  'polygon-bounds': {
    title:'只用直线能量圆吗？',question:'正六边形顶点都在圆上，周长和直径之比是多少？',options:['3','π'],correct:0,
    task:'从六边形开始，依次切到十二、二十四和九十六边形。',
    reason:'六条边各等于半径，除以两倍半径得到 3。直线弦仍比对应的小弧短。',
  },
  'pascal-array': {
    title:'小球落到中间的路最多吗？',question:'每一步向左下或右下，走四步恰好两次向右，共有几条路线？',options:['四条','六条'],correct:1,
    task:'选第 4 层第 2 个位置，层与位置都从 0 计起。',
    reason:'最后一步右移或左移分别对应上一层的 3 条路线，两类相加就是 6。',
  },
  'survey-height': {
    title:'不爬树也能量高度',question:'同一时刻同一地面，树影是杆影的三倍，树高呢？',options:['三倍','九倍'],correct:0,
    task:'杆高固定 2 m，杆影设 2 m，树影设 6 m。',
    reason:'同一时刻光线平行，直角三角形相似。对应长度比是 3，面积比才是 9。',
  },
  'mean-balance': {
    title:'平均工资涨了，人人都涨了吗？',question:'五个数据中最大的一个增加 10，其余不变，平均数增加多少？',options:['10','2'],correct:1,
    task:'把第五个数从 8 调到 18，看看中位数是否也变。',
    reason:'总数增加 10，平均分给五项，每项增加 2。中间位置仍是第三个数。',
  },
  'circle-line': {
    title:'车轮刚好碰到地面',question:'圆心到直线的距离小于半径，直线与圆共有几个交点？',options:['两个','一个'],correct:0,
    task:'固定半径 5，距离依次取 3、5、6。',
    reason:'垂足在圆内时两侧各有一个交点。到达半径时两点重合，距离再增大便没有交点。',
  },
  'block-views': {
    title:'照片能数清所有积木吗？',question:'主视图、左视图和俯视图相同，积木总数一定相同吗？',options:['一定','不一定'],correct:1,
    task:'保持其他三格为 3 层，把一格从 1 层改为 2 层。',
    reason:'该格仍有积木，俯视不变。每行每列最高仍是 3，正面与侧面也没变，但总数加一。',
  },
  'cube-net': {
    title:'给礼盒装盖子',question:'展开图中有公共边的两面，折起后会相对吗？',options:['不会','会'],correct:0,
    task:'选一条折痕，追踪两侧的面直到完全合上。',
    reason:'折痕始终是公共边。相对面不相交，不能共用这条边。',
  },
  'number-line': {
    title:'电梯上下的距离',question:'从－2 到 3 要走几个单位？',options:['1','5'],correct:1,
    task:'将两点放在零的两侧，数一数间隔。',
    reason:'先走 2 到零，再走 3，共 5 个单位。距离取坐标差的绝对值。',
  },
  'area-product': {
    title:'正方形扩建',question:'边长从 a 增至 a＋1，多出的面积只有 1 吗？',options:['还有两条长条','只有一角'],correct:0,
    task:'在面积图中找一块小正方形和两个长方形。',
    reason:'扩建区有两条长 a 宽 1 的长条加一个单位正方形，共 2a＋1。',
  },
  'linear-graphs': {
    title:'两种会员费',question:'起步价不同、每次价格相同，两种总价会相遇吗？',options:['会','不会'],correct:1,
    task:'让两条线斜率相同而截距不同。',
    reason:'相同次数下总价差始终等于起步价差，所以直线平行。',
  },
  'right-triangle': {
    title:'坡越陡，坡度怎样变？',question:'锐角从 30° 增至 60°，正切怎样变？',options:['增大','减小'],correct:0,
    task:'看对边与邻边的比，注意别误用斜边。',
    reason:'固定水平距离时竖直高度增加，正切从 √3/3 增至 √3。',
  },
  'frequency-lab': {
    title:'骰子会补偿上次结果吗？',question:'公平骰子连续几次没有 6，下一次掷出 6 的概率变大吗？',options:['变大','仍是六分之一'],correct:1,
    task:'分批掷骰，比较短期频率和长期趋势。',
    reason:'独立试验中下一次有六个等可能结果。长期趋稳不要求短期补偿。',
  },
  'parabola': {
    title:'抛物线的左右邻居',question:'距对称轴一样远的两个横坐标，函数值怎样？',options:['相等','互为相反数'],correct:0,
    task:'找顶点，再对比左右相同水平距离处的高度。',
    reason:'顶点式中两侧的差互为相反数，平方后相同，纵坐标相同。',
  },
  'pythagoras': {
    title:'拼图为什么不会少一块？',question:'四个相同三角形在同一外框里重新排列，留白面积会变吗？',options:['变大','不变'],correct:1,
    task:'播放到两种拼法，核对外框和四块三角形。',
    reason:'只要不重叠且不越界，外框面积减去相同四块的面积就是同一个数。',
  },
  'triangle-congruence-lab': {
    title:'两根杆能撑出几种三角形？',question:'已知两边和非夹角，形状一定唯一吗？',options:['可能有两种','一定唯一'],correct:0,
    task:'切换到 SSA 反例，比较两个可选交点。',
    reason:'第三个顶点既要在射线上又要在圆上，两处交点都可行时就有两种形状。',
  },
  'circle-angle-lab': {
    title:'球门看起来有多宽？',question:'沿同一圆上一段弧移动，始终看着弧的两个端点，视角怎样？',options:['不断改变','保持不变'],correct:1,
    task:'移动顶点，先不要跨过固定端点。',
    reason:'同弧所对圆周角相等。跨过端点到另一侧时要改看另一条弧。',
  },
  'inverse-proportion-lab': {
    title:'会变形的等面积花圃',question:'反比例图象上的点远离纵轴时，点与两轴围成的矩形面积怎样变？',options:['固定不变','不断增加'],correct:0,
    task:'沿同一支移动点，比较长宽乘积。',
    reason:'横纵坐标乘积为 k。边长取绝对值，面积始终是 k 的绝对值。',
  },
  'rotation-lab': {
    title:'旋转半周就把坐标变号吗？',question:'把 B(4，1) 绕 (2，0) 旋转 180°，B′ 在哪里？',
    options:['(−4，−1)','(0，−1)'],correct:1,
    task:'先绕原点旋转半周，记下坐标。再选择中心 (2，0)，比较两次的 B′。',
    reason:'转半周后中心是对应点连线的中点。B 与 (0，−1) 的中点恰为 (2，0)。',
  },
  'compass-geometry': {
    title:'半径之和够大就行吗？',question:'AB＝4，以 A、B 为圆心分别画半径为 7 和 2 的圆，能找到公共点吗？',
    options:['能，半径之和大于 4','不能，小圆藏在大圆内'],correct:1,
    task:'先把 AB 调到 4，设定两条半径，再把 AB 依次调到 5、6。观察交点数。',
    reason:'从 A 到小圆上任意一点的距离最多是 4＋2＝6，小于 7。要围成三角形，底边还必须大于两半径之差的绝对值。',
  },
  'parallel-angles': {
    title:'两个角互补，能说明平行吗？',question:'一对同位角是 70° 和 110°，两条被截直线平行吗？',
    options:['平行，因为和是 180°','不平行，因为同位角不相等'],correct:1,
    task:'用同位角模式设置 70° 和 110°。再切换到同旁内角，观察标记的位置和数值。',
    reason:'互补判平行要看同旁内角。若两直线平行，同位角必相等。',
  },
}
