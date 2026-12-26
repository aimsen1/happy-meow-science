import type { ReactNode } from 'react'
import { arrow, atom, box, colorBox, cup, ink, row, text } from './shared'

const chain = (x:number,y:number) => ink('M'+x+' '+y+'l18 11 18-11 18 11 18-11 18 11 18-11 18 11','fig-accent')

export const lifeChemistryFigures: Record<string,ReactNode> = {
  'kettle-scale': <>
    {[27,152,274].map((x,i)=><g key={x}>{cup(x,61,84,74,.78)}
      {(i===0?[[13,92],[35,98],[51,83],[69,113],[20,116]]:i===1?[[17,115],[43,109],[68,124],[40,126],[27,122]]:[[7,103],[7,116],[8,127],[18,129],[68,129],[76,123],[76,110]])
        .map(([dx,y],j)=><g key={j}>{atom(x+dx,y,i?4.4:3.4,i?'mineral':'blue')}</g>)}
      {text(x+42,160,['溶解物','形成固体','附着到壶壁'][i])}</g>)}
    {arrow(115,102,145,102)}{arrow(238,102,266,102)}{text(130,72,'受热')}
  </>,
  chromatogram: <>
    {box(65,26,255,115)}
    {ink('M66 118h252')}{ink('M66 47h252','fig-dash')}
    {colorBox(109,58,44,12,'red')}{colorBox(234,58,44,12,'red')}
    {colorBox(109,83,44,12,'blue')}{colorBox(234,99,44,12,'blue')}
    {text(130,160,'墨水甲')}{text(255,160,'墨水乙')}{text(37,122,'起点')}
    {text(316,21,'溶剂前沿')}
  </>,
  'extraction-evidence': <>
    {[63,192,320].map((x,i)=><g key={x}>
      {box(x-41,43,82,80)}
      {i===0?ink('M39 105V60h47v45zM45 69h35m-35 11h35m-35 11h25','fig-accent')
        :i===1?<>{atom(x-17,71,6,'green')}{atom(x+13,65,6,'gold')}{atom(x-3,91,6,'red')}{atom(x+20,106,6,'green')}{atom(x-22,105,6,'gold')}</>
        :<>{atom(x,68,9,'gold')}{atom(x,101,9,'gold')}{ink('M'+(x-21)+' 81h42','fig-dash')}</>}
      {text(x,151,['文献线索','多组样品','分离后验证'][i])}</g>)}
    {arrow(112,83,141,83)}{arrow(240,83,270,83)}{text(192,174,'箭头对应研究阶段，不表示实验操作步骤')}
  </>,
  'salt-types': <>
    {row([['名称','化学式','常见场景'],['食盐主要成分','NaCl','调味、工业'],['碳酸钠','Na₂CO₃','玻璃生产'],['碳酸氢钠','NaHCO₃','部分食品膨松'],['碳酸钙','CaCO₃','石灰石主要成分']],[128,84,147],20,29)}
  </>,
  precipitation: <>
    {cup(26,39,119,97,.78)}{cup(237,39,120,97,.78)}
    {atom(44,82,13,'blue','Ca²⁺')}{atom(106,78,15,'red','CO₃²⁻')}
    {atom(66,114,14,'green','2Cl⁻')}{atom(120,113,16,'gold','2Na⁺')}
    {arrow(153,87,230,87)}
    {atom(262,80,14,'green','2Cl⁻')}{atom(331,80,16,'gold','2Na⁺')}
    {colorBox(251,109,91,20,'mineral')}{text(297,124,'CaCO₃ ↓')}
    {text(87,162,'混合时离子在水中')}{text(296,162,'生成碳酸钙沉淀')}
  </>,
  'fertilizer-label': <>
    <path d="M141 37h103l-9 18 26 64q5 20-12 23H134q-17-3-12-23l26-64z" className="chem-shape chem-green"/>
    {ink('M147 54h89','fig-accent')}{box(142,72,99,53)}{text(192,91,'氮 · 20%')}{text(192,111,'用量 300 g')}
    {arrow(126,99,91,99)}{arrow(255,99,297,99)}{text(66,89,'先确认是')}{text(66,120,'哪项养分')}
    {text(330,91,'300 × 20%')}{text(330,119,'含氮 60 g')}
    {text(192,170,'标签上的数值要和基准质量一起读')}
  </>,
  'nutrient-path': <>
    {ink('M31 112h142m-110 0V65m0 17-17-15m17 4 22-20m40 61V72m0 11-19-21m19 10 17-14','fig-accent')}
    <path d="M31 112h142v21H31z" className="chem-shape chem-mineral"/>
    {arrow(88,125,88,94)}{arrow(149,119,208,128)}
    <path d="M216 114q30-17 61 0t68 0v27H216z" className="chem-shape chem-water"/>
    {[243,270,314].map((x,i)=><g key={x}>{atom(x,123+(i%2)*4,5,'green')}</g>)}
    {text(86,34,'部分养分供作物吸收')}{text(183,109,'径流')}{text(283,165,'多余养分可能进入水体')}
  </>,
  'salt-separation': <>
    {cup(30,50,64,63,.57)}{atom(44,102,5,'mineral')}{atom(67,105,6,'mineral')}
    {arrow(106,82,146,82)}
    {ink('M151 48h72l-27 44v15h-13V92z','fig-fill')}
    {ink('M159 57h56l-28 31z','fig-accent')}{atom(186,73,4,'mineral')}
    {cup(159,112,63,29,.4)}
    {arrow(231,82,270,82)}
    {ink('M277 89h79q-4 21-19 27h-39q-15-6-21-27','fig-fill')}
    {colorBox(297,96,40,11,'gold')}{arrow(307,80,307,60)}{arrow(326,80,326,55)}
    {text(62,151,'溶解可溶盐')}{text(191,159,'过滤除泥沙')}{text(318,151,'蒸发回收盐')}
  </>,
  'recovery-bars': <>
    {colorBox(37,42,307,30,'mineral')}{text(191,62,'6.0 g 粗盐')}
    {colorBox(37,83,256,30,'blue')}{text(165,103,'理论含盐 5.0 g')}
    {colorBox(37,124,205,30,'green')}{text(138,144,'回收食盐 4.0 g')}
    {text(192,176,'盐回收率 = 4.0 ÷ 5.0 = 80%')}
  </>,
  'food-nutrients': <>
    <circle cx="101" cy="87" r="62" className="fig-fill"/>
    <circle cx="101" cy="87" r="51" className="chem-shape chem-green"/>
    {ink('M53 73h96m-47-38v38','fig-accent')}
    {text(78,62,'糖类')}{text(123,62,'油脂')}{text(102,101,'蛋白质')}{text(101,125,'都可供能')}
    {box(194,31,154,38)}{box(194,75,154,38)}{box(194,119,154,38)}
    {text(271,55,'维生素 · 参与调节')}{text(271,99,'无机盐 · 各有功能')}{text(271,143,'水 · 组成与介质')}
    {text(191,177,'同一类还可有多种功能')}
  </>,
  'food-label': <>
    {row([['项目','每 100 g','一份 25 g'],['钠','360 mg','90 mg'],['示例换算','× 25 ÷ 100','实际含量']],[105,105,126],36,35)}
    {text(192,167,'统一基准再乘实际份量')}
  </>,
  'calcium-content': <>
    {text(192,33,'500 mg 碳酸钙中，钙占多少？')}
    {colorBox(32,67,128,43,'blue')}{colorBox(160,67,38.4,43,'mineral')}{colorBox(198.4,67,153.6,43,'red')}
    {text(96,94,'Ca · 40')}{text(179,94,'12')}{text(275,94,'3 个 O · 48')}
    {ink('M179 65V50h24')}{text(220,55,'C')}
    {ink('M32 116v12h128v-12','fig-accent')}
    {text(96,148,'钙占 40%')}{text(264,148,'500 mg × 40% = 200 mg')}
  </>,
  'elements-health': <>
    {ink('M37 99q-18-14-3-22 9-6 18 5l42-22q-1-15 11-14 16 2 7 19 7 15-8 17-6 0-11-5l-40 23q1 15-12 14-10-3-4-15z','fig-fill')}
    <ellipse cx="192" cy="82" rx="34" ry="23" className="chem-shape chem-red"/>
    <ellipse cx="192" cy="82" rx="17" ry="9" className="fig-fill"/>
    <path d="M309 67q-15-29-30-7-8 21 11 38 10 8 19-5 9 13 19 5 19-17 11-38-15-22-30 7z" className="chem-shape chem-gold"/>
    {text(70,143,'Ca · 骨骼')}{text(192,143,'Fe · 血红蛋白')}{text(309,143,'I · 甲状腺')}
    {text(192,173,'元素名称说明组成，不表示金属单质')}
  </>,
  'polymer-chains': <>
    {box(18,37,154,96)}{box(211,37,155,96)}
    {chain(30,58)}{chain(30,88)}{chain(30,112)}
    {chain(226,58)}{chain(226,88)}{chain(226,112)}
    {ink('M262 59v29m54 1v23m-72-13v23m54-52v31','fig-second')}
    {text(95,164,'链可较容易相对滑动')}{text(289,164,'交联使整体流动受约束')}
  </>,
  'materials-cycle': <>
    {box(26,68,89,47)}{text(70,97,'制造')}
    {box(149,68,88,47,'fig-shade')}{text(193,97,'使用')}
    {box(269,68,90,47)}{text(314,97,'回收或处置')}
    {arrow(120,92,144,92)}{arrow(242,92,264,92)}
    {ink('M170 64q23-47 47 0m-9-6 9 6-1-10','fig-accent')}{text(193,28,'复用')}
    {ink('M312 121q-99 83-241 19m11 1-11-1 6 8','fig-second')}{text(198,177,'合适材料可进入再加工')}
  </>,
}
