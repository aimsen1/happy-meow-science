import { addLessons, chapter, sectionContent } from '../outline'
import { pythagorasLessons } from './pythagoras'
import { quadraticLessons } from './quadratic'
import { absoluteExercises, pythagorasExercises } from './exercises'
import { addVolumeLessons } from './volumeLessons'
import { addVolumeExtensions } from './volumeExtensions'
import { extensions as extend7a } from './extend7a'
import { extensions as extend7b } from './extend7b'
import { extensions as extend8a } from './extend8a'
import { extensions as extend8b } from './extend8b'
import { extensions as extend9a } from './extend9a'
import { extensions as extend9b } from './extend9b'
import { geometryBasics } from './geometryBasics'
import { lessons as grade7a } from './grade7a'
import { lessons as grade7b } from './grade7b'
import { lessons as grade8a } from './grade8a'
import { lessons as grade8b } from './grade8b'
import { lessons as grade9a } from './grade9a'
import { lessons as grade9b } from './grade9b'
import { addMathVisualLessons } from './visualLessons'
import { guides as guide7a } from './guide7a'
import { guides as guide7b } from './guide7b'
import { guides as guide8a } from './guide8a'
import { guides as guide8b } from './guide8b'
import { guides as guide9a } from './guide9a'
import { guides as guide9b } from './guide9b'
import { questions as visual7a } from './visual7a'
import { questions as visual7b } from './visual7b'
import { questions as visual8a } from './visual8a'
import { questions as visual8b } from './visual8b'
import { questions as visual9a } from './visual9a'
import { questions as visual9b } from './visual9b'
import { addTextbookLessons } from './textbookLessons'
import { addMathReview } from './reviewLessons'
import { addMathDeepening } from './deepening'

export const math7a = [
  chapter(1, '有理数', ['正数和负数', '有理数', '有理数的加减法', '有理数的乘除法', '有理数的乘方']),
  chapter(2, '整式的加减', ['整式', '整式的加减']),
  chapter(3, '一元一次方程', ['从算式到方程', '解一元一次方程（一）——合并同类项与移项', '解一元一次方程（二）——去括号与去分母', '实际问题与一元一次方程']),
  chapter(4, '几何图形初步', ['几何图形', '直线、射线、线段', '角', '课题学习：设计制作长方体形状的包装纸盒']),
]
export const math7b = [
  chapter(5, '相交线与平行线', ['相交线', '平行线及其判定', '平行线的性质', '平移']),
  chapter(6, '实数', ['平方根', '立方根', '实数']),
  chapter(7, '平面直角坐标系', ['平面直角坐标系', '坐标方法的简单应用']),
  chapter(8, '二元一次方程组', ['二元一次方程组', '消元——解二元一次方程组', '实际问题与二元一次方程组', '三元一次方程组的解法']),
  chapter(9, '不等式与不等式组', ['不等式', '一元一次不等式', '一元一次不等式组']),
  chapter(10, '数据的收集、整理与描述', ['统计调查', '直方图', '课题学习：从数据谈节水']),
]
export const math8a = [
  chapter(11, '三角形', ['与三角形有关的线段', '与三角形有关的角', '多边形及其内角和']),
  chapter(12, '全等三角形', ['全等三角形', '三角形全等的判定', '角的平分线的性质']),
  chapter(13, '轴对称', ['轴对称', '画轴对称图形', '等腰三角形', '课题学习：最短路径问题']),
  chapter(14, '整式的乘法与因式分解', ['整式的乘法', '乘法公式', '因式分解']),
  chapter(15, '分式', ['分式', '分式的运算', '分式方程']),
]
export const math8b = [
  chapter(16, '二次根式', ['二次根式', '二次根式的乘除', '二次根式的加减']),
  chapter(17, '勾股定理', ['勾股定理', '勾股定理的逆定理']),
  chapter(18, '平行四边形', ['平行四边形', '特殊的平行四边形']),
  chapter(19, '一次函数', ['函数', '一次函数', '课题学习：选择方案']),
  chapter(20, '数据的分析', ['数据的集中趋势', '数据的波动程度', '课题学习：体质健康测试中的数据分析']),
]
export const math9a = [
  chapter(21, '一元二次方程', ['一元二次方程', '解一元二次方程', '实际问题与一元二次方程']),
  chapter(22, '二次函数', ['二次函数的图象和性质', '二次函数与一元二次方程', '实际问题与二次函数']),
  chapter(23, '旋转', ['图形的旋转', '中心对称', '课题学习：图案设计']),
  chapter(24, '圆', ['圆的有关性质', '点和圆、直线和圆的位置关系', '正多边形和圆', '弧长和扇形面积']),
  chapter(25, '概率初步', ['随机事件与概率', '用列举法求概率', '用频率估计概率']),
]
export const math9b = [
  chapter(26, '反比例函数', ['反比例函数', '实际问题与反比例函数']),
  chapter(27, '相似', ['图形的相似', '相似三角形', '位似']),
  chapter(28, '锐角三角函数', ['锐角三角函数', '解直角三角形及其应用']),
  chapter(29, '投影与视图', ['投影', '三视图', '课题学习：制作立体模型']),
]

sectionContent(math7a[0].sections[1], '绝对值', '绝对值表示数轴上对应点到原点的距离。', '把绝对值算成负数', '距离总是大于或等于零。', '$|-3|=3$。')
sectionContent(math7b[4].sections[0], '不等式的性质', '两边同时乘或除以同一个负数，不等号方向改变。', '除以负数时忘记变号', '先看除数的符号，再决定不等号的方向。', '$-2x>6$ 的解是 $x<-3$。')
sectionContent(math8a[1].sections[1], '全等判定', '边角边要求两对对应边和它们的夹角分别相等。', '把非夹角当成夹角', '圈出已知两边的公共顶点。', '已知 AB、AC 时，它们的夹角是 ∠BAC。')
sectionContent(math8b[1].sections[0], '直角边与斜边', '直角三角形两直角边的平方和等于斜边的平方。', '把直角边误作斜边', '先找直角，再找直角的对边。', '两直角边长为 3、4 时，斜边长为 5。')
sectionContent(math9a[1].sections[0], '顶点式与对称轴', '当 $a≠0$ 时，$y=a(x-h)^2+k$ 的顶点为 $(h,k)$。', '顶点横坐标符号看反', '让平方项里的括号等于零，再读出横坐标。', '$y=(x+2)^2-1$ 的对称轴为 $x=-2$。')
sectionContent(math9b[0].sections[0], '反比例关系', '反比例函数中，自变量与函数值的积是非零常数。', '把两个分支连成一条曲线', '自变量不能取零，应分支描点。', '$y=6/x$ 的图象分布在第一、第三象限。')
math8b[1].sections[0].animationIds.push('pythagoras')
addLessons(math8b[1], pythagorasLessons)
addLessons(math9a[1], quadraticLessons)
math9a[1].sections[0].animationIds.push('parabola')
math9a[1].sections[1].animationIds.push('parabola')

math7a[0].sections[1].exercises.push(...absoluteExercises)
math7a[0].sections[1].examPoints.push({ title: '由绝对值求原数', frequency: 4, method: '先列出数轴上两个候选位置，再利用正负条件筛选。' })
math7a[0].sections[1].knowledge[0].tip = '先画数轴，再读距离。'

math8b[1].sections[0].exercises.push(...pythagorasExercises)
math8b[1].sections[0].examPoints.push({ title: '把生活情境转化为直角三角形', frequency: 4, method: '标出直角与斜边，统一长度单位后列平方关系。' })
math8b[1].sections[0].knowledge[0].tip = '直角对斜边，斜边的平方单独放在等号一边。'

addVolumeLessons(math7a, grade7a)
addVolumeLessons(math7b, grade7b)
addVolumeLessons(math8a, grade8a)
addVolumeLessons(math8b, grade8b)
addVolumeLessons(math9a, grade9a)
addVolumeLessons(math9b, grade9b)

addLessons(math7a[3], geometryBasics)
for (const section of [math7a[3].sections[0], math7a[3].sections[3]]) {
  section.animationIds.push('cube-net')
}
math7a[3].sections[0].figure = {
  id: 'labeled-cube-net',
  caption: '以 B 为底面。A、C、E、F 绕各自与 B 的公共边折起，D 随 C 转动后再折下来盖住顶面。',
}

addVolumeExtensions(math7a, extend7a)
addVolumeExtensions(math7b, extend7b)
addVolumeExtensions(math8a, extend8a)
addVolumeExtensions(math8b, extend8b)
addVolumeExtensions(math9a, extend9a)
addVolumeExtensions(math9b, extend9b)

addMathVisualLessons(
  [...math7a,...math7b,...math8a,...math8b,...math9a,...math9b],
  {...guide7a,...guide7b,...guide8a,...guide8b,...guide9a,...guide9b},
  {...visual7a,...visual7b,...visual8a,...visual8b,...visual9a,...visual9b},
)
const studioLinks: Record<string,string> = {
  '9.1':'line-region',
  '9.2':'line-region',
  '9.3':'line-region',
  '13.1':'mirror-path',
  '13.4':'mirror-path',
  '11.3':'polygon-bounds',
  '24.3':'polygon-bounds',
  '24.4':'polygon-bounds',
  '14.2':'pascal-array',
  '25.2':'pascal-array',
  '27.2':'survey-height',
  '28.2':'survey-height',
  '10.1':'mean-balance',
  '20.1':'mean-balance',
  '20.2':'mean-balance',
  '17.1':'circle-line',
  '24.2':'circle-line',
  '4.1':'block-views',
  '29.1':'block-views',
  '29.2':'block-views',
  '29.3':'block-views',
}
for (const chapter of [...math7a,...math7b,...math8a,...math8b,...math9a,...math9b]) {
  chapter.sections.forEach((section,i)=>{
    const studio=studioLinks[chapter.number+'.'+(i+1)]
    if(studio)section.animationIds.push(studio)
  })
}

addTextbookLessons([...math7a,...math7b,...math8a,...math8b,...math9a,...math9b])
addMathReview([...math7a,...math7b,...math8a,...math8b,...math9a,...math9b])
addMathDeepening([...math7a,...math7b,...math8a,...math8b,...math9a,...math9b])

for (const section of math7a[0].sections.slice(0,3)) section.animationIds.push('number-line')
for (const section of math8a[3].sections) section.animationIds.push('area-product')
for (const section of [math7b[3].sections[0], ...math8b[3].sections]) section.animationIds.push('linear-graphs')
for (const section of math9b[2].sections) section.animationIds.push('right-triangle')
for (const section of math9a[4].sections) section.animationIds.push('frequency-lab')
for (const section of [math8a[1].sections[0], math8a[1].sections[1]]) section.animationIds.push('triangle-congruence-lab')
math9a[3].sections[0].animationIds.push('circle-angle-lab')
for (const section of math9b[0].sections) section.animationIds.push('inverse-proportion-lab')
for (const section of math9a[2].sections) section.animationIds.push('rotation-lab')

math8a[2].sections[2].animationIds.push('compass-geometry')

math7b[0].sections[1].animationIds.push('parallel-angles')
math7b[0].sections[2].animationIds.push('parallel-angles')
math9b[0].sections[1].animationIds.push('gas-volume')
