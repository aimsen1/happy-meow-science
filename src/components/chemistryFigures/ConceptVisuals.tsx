import type { ReactNode } from 'react'
import { arrow, atom, box, colorBox, cup, ink, row, text } from './shared'

export const conceptVisualFigures: Record<string, ReactNode> = {
  'prop-compare': <>
    {box(18, 18, 158, 128, 'fig-fill')}{box(208, 18, 158, 128, 'fig-shade')}
    {colorBox(18, 18, 158, 28, 'blue')}{colorBox(208, 18, 158, 28, 'red')}
    {text(97, 37, '物理性质')}{text(287, 37, '化学性质')}
    {text(97, 68, '不需化学变化即可测')}{text(287, 68, '须在化学变化中表现')}
    {text(97, 94, '颜色 · 状态 · 气味')}{text(287, 94, '可燃性 · 助燃性')}
    {text(97, 118, '熔沸点 · 密度 · 溶解性')}{text(287, 118, '氧化性 · 酸碱性')}
    {text(192, 170, '关键区分：是否需要生成新物质才能检验')}
  </>,

  'energy-change': <>
    {box(20, 22, 156, 122, 'fig-fill')}{box(208, 22, 156, 122, 'fig-shade')}
    {colorBox(44, 40, 108, 26, 'red')}{text(98, 58, '放热反应')}
    {text(98, 92, '释放热量 → 温度升高')}{text(98, 118, '例：燃烧、生石灰遇水')}
    {colorBox(232, 40, 108, 26, 'blue')}{text(286, 58, '吸热反应')}
    {text(286, 92, '吸收热量 → 持续供热')}{text(286, 118, '例：C + CO₂ 高温反应')}
    {text(192, 169, '放热或吸热只是伴随现象，判反应仍看新物质')}
  </>,

  'lab-safety': <>
    {box(16, 20, 108, 126, 'fig-fill')}{box(138, 20, 108, 126, 'fig-fill')}{box(260, 20, 108, 126, 'fig-fill')}
    {/* Dropper */}
    {colorBox(62, 30, 16, 16, 'red')}{ink('M66 46v28l4 10 4-10V46')}{atom(70, 96, 3.5, 'water')}
    {ink('M54 106v26h32v-26')}{text(70, 164, '滴管竖直悬空')}
    {/* Alcohol lamp cap */}
    {ink('M174 128l8-28h20l8 28z', 'fig-shade')}{ink('M186 96l6-10 6 10z', 'fig-accent')}
    {box(182, 54, 20, 22, 'fig-shade')}{arrow(192, 78, 192, 92)}{text(192, 164, '灯帽盖灭禁嘴吹')}
    {/* Test tube tilt */}
    {ink('M286 120l44-44a8 8 0 0 1 11 11l-44 44z', 'fig-shade')}{arrow(336, 70, 354, 52, 'fig-second')}
    {text(314, 164, '管口切勿朝向人')}
  </>,

  'air-experiment': <>
    {box(34, 28, 116, 116, 'fig-fill')}{colorBox(36, 118, 112, 24, 'water')}
    {[56, 74, 92, 110].map(y => <g key={y}>{ink('M36 ' + y + 'h14')}</g>)}
    {text(92, 82, '红磷耗尽 O₂')}{text(92, 164, '反应冷却后')}
    {arrow(160, 86, 214, 86)}
    {box(226, 28, 116, 116, 'fig-fill')}{colorBox(228, 96, 112, 46, 'water')}
    {[56, 74, 92, 110].map(y => <g key={y}>{ink('M228 ' + y + 'h14')}</g>)}
    {text(284, 72, '水面上升约 1/5')}{text(284, 164, '压强差压入水')}
  </>,

  'reaction-types': <>
    {box(18, 22, 160, 122, 'fig-fill')}{box(206, 22, 160, 122, 'fig-shade')}
    {text(98, 42, '化合反应（多变一）')}{atom(46, 86, 11, 'blue', 'A')}{text(66, 90, '+')}{atom(86, 86, 11, 'red', 'B')}
    {arrow(102, 86, 128, 86)}{atom(144, 86, 10, 'blue')}{atom(158, 86, 10, 'red')}
    {text(98, 126, '例：C + O₂ → CO₂')}
    {text(286, 42, '分解反应（一变多）')}{atom(230, 86, 10, 'green')}{atom(244, 86, 10, 'gold')}
    {arrow(258, 86, 284, 86)}{atom(304, 86, 11, 'green', 'A')}{text(324, 90, '+')}{atom(344, 86, 11, 'gold', 'B')}
    {text(286, 126, '例：2H₂O → 2H₂ + O₂')}
    {text(192, 169, '按反应物与生成物的种数判断，与是否需要加热无关')}
  </>,

  'valence-cross': <>
    {box(28, 20, 328, 128, 'fig-fill')}
    {text(124, 50, '+3')}{text(258, 50, '−2')}
    <text x="124" y="84" style={{ fontSize: 22, fontWeight: 700 }}>Al</text>
    <text x="258" y="84" style={{ fontSize: 22, fontWeight: 700 }}>O</text>
    {arrow(138, 60, 242, 114, 'fig-accent')}{arrow(244, 60, 140, 114, 'fig-second')}
    <text x="192" y="132" style={{ fontSize: 20, fontWeight: 700 }}>Al₂O₃</text>
    {text(192, 168, '正价在前、负价在后，化合价代数和：(+3)×2 + (−2)×3 = 0')}
  </>,

  'hard-soft-water': <>
    {cup(48, 34, 108, 92, .62, 'water')}{cup(228, 34, 108, 92, .62, 'water')}
    {[66, 86, 106, 126].map(x => <g key={x}>{atom(x, 62, 7, 'blue')}</g>)}
    {[248, 272, 298, 316].map(x => <g key={x}>{colorBox(x, 60, 12, 8, 'mineral')}</g>)}
    {text(102, 148, '软水：泡沫丰富')}{text(282, 148, '硬水：浮渣多、泡沫少')}
    {text(192, 173, '鉴别加肥皂水；生活中煮沸、实验室蒸馏可降低硬度')}
  </>,

  'extinguish-ways': <>
    {row([
      ['灭火原理', '破坏条件', '常见实例'],
      ['清除可燃物', '隔离燃料', '森林砍隔离带'],
      ['隔绝氧气', '断绝空气', '油锅盖锅盖'],
      ['降温至着火点下', '带走热量', '用水扑灭木材'],
    ], [118, 94, 144], 16, 36)}
    {text(192, 173, '着火点是物质固有属性，只能降低温度而非降低着火点')}
  </>,

  'metal-acid-rate': <>
    {[34, 124, 214, 304].map((x, i) => <g key={x}>
      {cup(x, 38, 62, 88, .6, i === 2 ? 'green' : 'water')}
      {colorBox(x + 18, 112, 26, 10, 'mineral')}
      {Array.from({ length: [5, 3, 1, 0][i] }, (_, k) => <g key={k}>{atom(x + 22 + (k % 2) * 14, 100 - k * 11, 3.5, 'blue')}</g>)}
      {text(x + 31, 148, ['Mg 剧烈', 'Zn 较快', 'Fe 较慢', 'Cu 无气泡'][i])}
    </g>)}
    {text(192, 173, '等浓度稀盐酸中，气泡速率反映活动性：Mg > Zn > Fe > (H) > Cu')}
  </>,

  'acid-dilution': <>
    {cup(196, 56, 120, 88, .6, 'water')}
    {ink('M152 24l24 24-8 8-24-24z', 'fig-shade')}{ink('M176 48q30 22 44 56', 'fig-accent')}
    {ink('M272 28l-24 94', 'fig-second')}
    {text(114, 44, '浓硫酸沿杯壁慢倒')}{text(256, 122, '水中散热')}{text(320, 46, '玻璃棒搅拌')}
    {text(192, 169, '酸入水、沿杯壁、慢慢倒、不断搅（切忌将水倒入浓硫酸）')}
  </>,

  'neutralization-ions': <>
    {box(16, 22, 152, 118, 'fig-fill')}{box(216, 22, 152, 118, 'fig-shade')}
    {atom(54, 62, 12, 'blue', 'Na⁺')}{atom(120, 62, 13, 'red', 'OH⁻')}
    {atom(54, 108, 11, 'gold', 'H⁺')}{atom(120, 108, 12, 'green', 'Cl⁻')}
    {arrow(174, 82, 210, 82)}
    {atom(254, 62, 12, 'blue', 'Na⁺')}{atom(324, 62, 12, 'green', 'Cl⁻')}
    {colorBox(254, 96, 76, 28, 'water')}{text(292, 115, 'H₂O')}
    {text(192, 168, '实质：H⁺ + OH⁻ = H₂O，Na⁺ 与 Cl⁻ 在反应前后未变化')}
  </>,

  'double-replacement': <>
    {box(20, 22, 104, 112, 'fig-fill')}{box(140, 22, 104, 112, 'fig-shade')}{box(260, 22, 104, 112, 'fig-fill')}
    {colorBox(34, 34, 76, 26, 'blue')}{text(72, 52, '生成沉淀 ↓')}
    {text(72, 88, 'CaCO₃、BaSO₄')}{text(72, 112, 'AgCl、Cu(OH)₂')}
    {colorBox(154, 34, 76, 26, 'red')}{text(192, 52, '生成气体 ↑')}
    {text(192, 88, 'CO₃²⁻ + H⁺ → CO₂')}{text(192, 112, 'NH₄⁺ + OH⁻ → NH₃')}
    {colorBox(274, 34, 76, 26, 'water')}{text(312, 52, '生成水 H₂O')}
    {text(312, 88, '酸 + 碱 中和')}{text(312, 112, '酸 + 金属氧化物')}
    {text(192, 168, '两种化合物互相交换成分，满足上述三条件之一反应才能发生')}
  </>,

  'fertilizer-npk': <>
    {row([
      ['化肥类型', '代表物质', '主要作用（口诀）'],
      ['氮肥 (N)', 'NH₄Cl、尿素', '促茎叶浓绿（氮叶）'],
      ['磷肥 (P)', 'Ca₃(PO₄)₂', '促根壮果抗寒（磷果）'],
      ['钾肥 (K)', 'KCl、K₂SO₄', '壮茎抗倒伏（钾茎）'],
    ], [92, 112, 152], 16, 36)}
    {text(192, 173, '铵态氮肥（含 NH₄⁺）加熟石灰研磨放出刺激性氨气，不可与碱性物混用')}
  </>,

  'nutrients-six': <>
    {box(18, 22, 168, 120, 'fig-fill')}{box(198, 22, 168, 120, 'fig-shade')}
    {colorBox(18, 22, 168, 28, 'gold')}{text(102, 41, '供能营养素（3 类）')}
    {text(102, 74, '糖类：主要供能（米面）')}{text(102, 100, '油脂：备用能源（动植物油）')}{text(102, 126, '蛋白质：构成细胞（奶蛋鱼）')}
    {colorBox(198, 22, 168, 28, 'green')}{text(282, 41, '非供能调节类（3 类）')}
    {text(282, 74, '水：溶剂与运输介质')}{text(282, 100, '无机盐：补钙/铁/碘/锌')}{text(282, 126, '维生素：调节代谢（果蔬）')}
    {text(192, 169, '均衡膳食需要六大营养素合理搭配')}
  </>,

  'polymer-structure': <>
    {box(20, 22, 158, 120, 'fig-fill')}{box(206, 22, 158, 120, 'fig-shade')}
    {text(99, 44, '链状结构（热塑性）')}
    {[68, 92, 116].map(y => <g key={y}>{ink('M42 ' + y + 'q28-10 56 0t56 0', 'fig-accent')}</g>)}
    {text(285, 44, '网状结构（热固性）')}
    {[68, 92, 116].map(y => <g key={y}>{ink('M228 ' + y + 'h114', 'fig-second')}</g>)}
    {[248, 285, 322].map(x => <g key={x}>{ink('M' + x + ' 68v48', 'fig-second')}</g>)}
    {text(99, 166, '受热熔化可重塑（聚乙烯）')}{text(285, 166, '成型后受热不熔（电木）')}
  </>,

  'carbon-cycle': <>
    {colorBox(142, 16, 100, 32, 'blue')}{text(192, 37, '大气中的 CO₂')}
    {box(26, 98, 134, 48, 'fig-fill')}{text(93, 120, '绿色植物光合作用')}{text(93, 138, '吸收 CO₂ → 释放 O₂')}
    {box(224, 98, 134, 48, 'fig-shade')}{text(291, 120, '呼吸与化石燃料燃烧')}{text(291, 138, '消耗 O₂ → 释放 CO₂')}
    {arrow(144, 48, 96, 96, 'fig-accent')}{arrow(290, 96, 240, 48, 'fig-second')}
    {text(192, 170, '低碳核心：减少化石燃料排放 + 增强植树固碳')}
  </>,
}
