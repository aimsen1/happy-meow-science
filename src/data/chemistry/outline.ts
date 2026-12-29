import { addLessons, chapter, sectionContent } from '../outline'
import { particleLessons } from './particles'
import { equationLessons } from './equations'
import { conservationExercises } from './exercises'
import { addVolumeLessons } from '../subjectLessons'
import { lessons as intro } from './grade9aIntro'
import { lessons as materials } from './grade9aMaterials'
import { lessons as applications } from './grade9b'
import { lessons as activities } from './activities'
import { applyChemistryGuides } from './guide'
import { addLessonMaps } from '../lessonMaps'
import { maps as foundationsMaps } from './map9a'
import { maps as applicationsMaps } from './map9b'
import { guides as introGuides } from './guideIntro'
import { guides as waterGuides } from './guideWater'
import { guides as carbonGuides } from './guideCarbon'
import { guides as solutionGuides } from './guideSolution'
import { guides as lifeGuides } from './guideLife'
import { addChemistryConceptNotes } from './conceptNotes'
import { addChemistryConceptComparisons } from './conceptComparisons'
import { addChemistryEvidenceReview } from './evidenceReview'
import { addChemistryLessonPhotos } from './lessonPhotos'

export const chemistry9a = [
  chapter(1, '走进化学世界', ['物质的变化和性质', '化学是一门以实验为基础的科学', '走进化学实验室']),
  chapter(2, '我们周围的空气', ['空气', '氧气', '制取氧气', '实验活动 1 · 氧气的实验室制取与性质']),
  chapter(3, '物质构成的奥秘', ['分子和原子', '原子的结构', '元素']),
  chapter(4, '自然界的水', ['爱护水资源', '水的净化', '水的组成', '化学式与化合价']),
  chapter(5, '化学方程式', ['质量守恒定律', '如何正确书写化学方程式', '利用化学方程式的简单计算']),
  chapter(6, '碳和碳的氧化物', ['金刚石、石墨和C₆₀', '二氧化碳制取的研究', '二氧化碳和一氧化碳', '实验活动 2 · 二氧化碳的实验室制取与性质']),
  chapter(7, '燃料及其利用', ['燃烧和灭火', '燃料的合理利用与开发', '实验活动 3 · 燃烧的条件']),
]
export const chemistry9b = [
  chapter(8, '金属和金属材料', ['金属材料', '金属的化学性质', '金属资源的利用和保护', '实验活动 4 · 金属的物理性质和某些化学性质']),
  chapter(9, '溶液', ['溶液的形成', '溶解度', '溶液的浓度', '实验活动 5 · 一定溶质质量分数的氯化钠溶液的配制']),
  chapter(10, '酸和碱', ['常见的酸和碱', '酸和碱的中和反应', '实验活动 6 · 酸、碱的化学性质', '实验活动 7 · 溶液酸碱性的检验']),
  chapter(11, '盐 化肥', ['生活中常见的盐', '化学肥料', '实验活动 8 · 粗盐中难溶性杂质的去除']),
  chapter(12, '化学与生活', ['人类重要的营养物质', '化学元素与人体健康', '有机合成材料']),
]

sectionContent(chemistry9a[2].sections[1], '核外电子与离子', '原子得失电子形成离子，原子核内的质子数保持不变。', '把得到电子写成正离子', '电子带负电，得到电子后负电荷变多。', '氯原子得到一个电子形成氯离子。')
sectionContent(chemistry9a[4].sections[0], '原子种类和数目守恒', '化学反应中原子重新组合，参加反应的各物质质量总和等于生成物质量总和。', '漏算逸出的气体', '把离开容器的气体也计入生成物。', '电解水时，氢、氧原子的个数在反应前后分别相等。')
sectionContent(chemistry9b[1].sections[2], '溶质质量分数', '用溶质质量除以溶液总质量，再写成百分数。', '把溶剂质量当分母', '先把溶质和溶剂质量相加。', '5 g 食盐完全溶于 95 g 水，所得溶液的溶质质量分数为 5%。')
chemistry9a[2].sections[1].animationIds.push('atom')
addLessons(chemistry9a[2], particleLessons)
addLessons(chemistry9a[4], equationLessons)
chemistry9a[4].sections[0].animationIds.push('conservation')

chemistry9a[4].sections[0].exercises.push(...conservationExercises)
chemistry9a[4].sections[0].examPoints.push({ title: '由守恒关系推断未知化学式', frequency: 4, method: '逐种元素清点两侧原子，注意化学计量数会乘到整个化学式。' })
chemistry9a[4].sections[0].knowledge[0].tip = '只计算实际参加反应的质量，剩余反应物要扣除。'

const curriculum = { ...intro, ...materials, ...applications }
for (const chapters of [chemistry9a, chemistry9b]) {
  addVolumeLessons('chemistry', chapters, Object.fromEntries(chapters.map(ch => [
    ch.number, [...curriculum[ch.number as keyof typeof curriculum], ...(activities[ch.number as keyof typeof activities] ?? [])],
  ])))
}
applyChemistryGuides([...chemistry9a,...chemistry9b], {
  ...introGuides, ...waterGuides, ...carbonGuides, ...solutionGuides, ...lifeGuides,
})
addLessonMaps('chemistry', [...chemistry9a,...chemistry9b], {...foundationsMaps,...applicationsMaps})
addChemistryConceptNotes([...chemistry9a,...chemistry9b])
addChemistryConceptComparisons([...chemistry9a,...chemistry9b])
addChemistryEvidenceReview([...chemistry9a,...chemistry9b])
addChemistryLessonPhotos([...chemistry9a,...chemistry9b])
chemistry9a[2].sections[0].animationIds.push('atom')
chemistry9a[3].sections[2].animationIds.push('conservation')
chemistry9a[4].sections[1].animationIds.push('conservation')
chemistry9a[0].sections[1].animationIds.push('chromatography-lab')
for (const i of [2,3]) chemistry9a[1].sections[i].animationIds.push('gas-prep-lab')
for (const i of [1,3]) chemistry9a[5].sections[i].animationIds.push('gas-prep-lab')
for (const i of [1,2]) chemistry9b[1].sections[i].animationIds.push('solubility-lab')
for (const i of [1,2,3]) chemistry9b[2].sections[i].animationIds.push('neutralization-lab')
for (const i of [0,1,3]) chemistry9b[2].sections[i].animationIds.push('indicator-lab')
for (const i of [2,3]) chemistry9b[1].sections[i].animationIds.push('dilution-lab')
for (const section of chemistry9a[4].sections) section.animationIds.push('balance-lab')

chemistry9a[2].sections[0].animationIds.push('mass-ratios')
chemistry9a[3].sections[3].animationIds.push('mass-ratios')
chemistry9a[5].sections[2].animationIds.push('mass-ratios')

chemistry9a[0].sections[1].animationIds.push('gas-volume')
chemistry9a[2].sections[0].animationIds.push('gas-volume')
