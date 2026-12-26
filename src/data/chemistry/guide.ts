import type { Chapter, KnowledgePoint } from '../../types/curriculum'
import { chemistryCases } from './reasoning'

type Concept = [title: string, definition: string, reasoning: string, example: string, picture?: [id: string, caption: string]]
interface LessonGuide {
  memory: string
  check: [question: string, answer: string]
  concepts: Concept[]
}
export type ChemistryGuides = Record<string, Record<string, LessonGuide>>

const extraConceptFigures: Record<string, [id: string, caption: string]> = {
  'ch-1/s-1/2': ['prop-compare', '物理性质无需发生化学变化即可测出，化学性质必须在化学变化中表现。'],
  'ch-1/s-1/4': ['energy-change', '放热和吸热描述热量传递的方向。温度还受散热、外部加热等影响，判断化学变化要找新物质。'],
  'ch-1/s-3/0': ['lab-safety', '牢记三项高频规范：滴管竖直悬空、酒精灯用灯帽盖灭、试管口切勿朝向人。'],
  'ch-2/s-1/2': ['air-experiment', '红磷燃烧消耗氧气，产物冷却后为固体。装置恢复原温后，压强差使水进入瓶内，进水体积约为原空气体积的五分之一。'],
  'ch-2/s-2/2': ['reaction-types', '化合反应“多变一”，分解反应“一变多”，均按反应物与生成物的种数区分。'],
  'ch-4/s-2/2': ['hard-soft-water', '加入等量肥皂水振荡，泡沫丰富为软水，浮渣多而泡沫少为硬水。'],
  'ch-4/s-4/1': ['valence-cross', '由常见离子电荷数交叉写下标，再约成最简整数比。铝离子与氧离子按 2∶3 组合，正负电荷恰好抵消。'],
  'ch-6/s-3/0': ['carbon-cycle', '绿色植物光合作用吸收二氧化碳，呼吸与化石燃料燃烧释放二氧化碳。'],
  'ch-7/s-1/4': ['extinguish-ways', '破坏燃烧三条件之一即可灭火；注意只能降低温度而不能降低着火点。'],
  'ch-8/s-2/1': ['metal-acid-rate', '图示同温、酸浓度相同、金属表面积和表面处理相近时的典型现象。气泡快慢还受实验条件影响，判断活动性要结合置换证据。'],
  'ch-10/s-1/4': ['acid-dilution', '稀释浓硫酸必须将浓硫酸沿杯壁慢慢倒入水中并不断搅拌，切忌把水倒入浓硫酸。'],
  'ch-10/s-2/1': ['neutralization-ions', '酸碱中和的微观实质是氢离子与氢氧根离子结合成水分子，钠离子与氯离子不变。'],
  'ch-11/s-1/4': ['double-replacement', '初中常见的溶液反应中，先判断能否交换成分，再检查是否生成沉淀、气体或水。'],
  'ch-11/s-2/0': ['fertilizer-npk', '按口诀区分三大化肥：氮促茎叶、磷促根系发育、钾增强抗倒伏能力；铵态氮肥遇碱放出氨气。'],
  'ch-12/s-1/2': ['nutrients-six', '六大营养素分为供能类（糖类、油脂、蛋白质）与非供能调节类（水、无机盐、维生素）。'],
  'ch-12/s-3/2': ['polymer-structure', '聚乙烯受热可软化，已固化的电木有密集交联，不能再熔融成型。不能只凭一条分子链的形状给所有材料分类。'],
}

export function applyChemistryGuides(chapters: Chapter[], guides: ChemistryGuides) {
  for (const chapter of chapters) {
    for (const section of chapter.sections) {
      const guide = guides[chapter.id]?.[section.id]
      if (!guide) throw new Error('缺少化学精讲：' + chapter.title + ' / ' + section.title)
      section.knowledge = guide.concepts.map(([title, explanation, reasoning, example, picture], index): KnowledgePoint => {
        const pic = picture ?? extraConceptFigures[chapter.id + '/' + section.id + '/' + index]
        return {
          title, explanation, details: [reasoning, example],
          figure: pic ? { id: 'chemistry-' + pic[0], caption: pic[1] } : undefined,
          tip: index === 0 ? guide.memory : undefined,
        }
      })
      const caseId = chapter.number + '/' + section.id.slice(2)
      section.chemistryCase = chemistryCases[caseId]
      if (!section.chemistryCase) throw new Error('缺少化学推理题 ' + caseId)
      const [question, answer] = guide.check
      section.knowledgeCheck = { question, answer }
    }
  }
}
