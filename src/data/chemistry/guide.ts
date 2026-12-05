import type { Chapter, KnowledgePoint } from '../../types/curriculum'

type Concept = [title: string, definition: string, reasoning: string, example: string, picture?: [id: string, caption: string]]
interface LessonGuide {
  memory: string
  check: [question: string, answer: string]
  concepts: Concept[]
}
export type ChemistryGuides = Record<string, Record<string, LessonGuide>>

const extraConceptFigures: Record<string, [id: string, caption: string]> = {
  'ch-1/s-1/2': ['prop-compare', '物理性质无需发生化学变化即可测出，化学性质必须在化学变化中表现。'],
  'ch-1/s-1/4': ['energy-change', '放热反应使体系温度升高，吸热反应需持续供热；判反应仍看是否生成新物质。'],
  'ch-1/s-3/0': ['lab-safety', '牢记三项高频规范：滴管竖直悬空、酒精灯用灯帽盖灭、试管口切勿朝向人。'],
  'ch-2/s-1/2': ['air-experiment', '红磷耗尽瓶内氧气并冷却后，大气压将水压入集气瓶约占原空气体积的 1/5。'],
  'ch-2/s-2/2': ['reaction-types', '化合反应“多变一”，分解反应“一变多”，均按反应物与生成物的种数区分。'],
  'ch-4/s-2/2': ['hard-soft-water', '加入等量肥皂水振荡，泡沫丰富为软水，浮渣多而泡沫少为硬水。'],
  'ch-4/s-4/1': ['valence-cross', '用化合价绝对值十字交叉写出下标，并检验正负化合价代数和为零。'],
  'ch-6/s-3/0': ['carbon-cycle', '绿色植物光合作用吸收二氧化碳，呼吸与化石燃料燃烧释放二氧化碳。'],
  'ch-7/s-1/4': ['extinguish-ways', '破坏燃烧三条件之一即可灭火；注意只能降低温度而不能降低着火点。'],
  'ch-8/s-2/1': ['metal-acid-rate', '等浓度稀盐酸中气泡剧烈程度直观反映金属活动性：Mg > Zn > Fe > (H) > Cu。'],
  'ch-10/s-1/4': ['acid-dilution', '稀释浓硫酸必须将浓硫酸沿杯壁慢慢倒入水中并不断搅拌，切忌把水倒入浓硫酸。'],
  'ch-10/s-2/1': ['neutralization-ions', '酸碱中和的微观实质是氢离子与氢氧根离子结合成水分子，钠离子与氯离子不变。'],
  'ch-11/s-1/4': ['double-replacement', '复分解反应互相交换成分，生成沉淀、气体或水三者之一时反应才能发生。'],
  'ch-11/s-2/0': ['fertilizer-npk', '按口诀区分三大化肥：氮促茎叶、磷促根果、钾壮茎杆；铵态氮肥遇碱放出氨气。'],
  'ch-12/s-1/2': ['nutrients-six', '六大营养素分为供能类（糖类、油脂、蛋白质）与非供能调节类（水、无机盐、维生素）。'],
  'ch-12/s-3/2': ['polymer-structure', '链状结构的高分子具有热塑性（可受热重塑），网状结构具有热固性（受热不熔）。'],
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
      const [question, answer] = guide.check
      section.knowledgeCheck = { question, answer }
    }
  }
}
