import type { ReactNode } from 'react'
import { arrow, atom, box, colorBox, cup, ink, text, water } from './shared'

function particles(x: number, species: 'water'|'hydrogen'|'oxygen') {
  if (species==='water') return water(x,84,1.35)
  const oxygen = species==='oxygen'
  return <g>{ink('M'+(x-7)+' 87h14')}{atom(x-7,87,oxygen?8:6,oxygen?'red':'water')}
    {atom(x+7,87,oxygen?8:6,oxygen?'red':'water')}</g>
}

function rustTube(x: number, state: 'air'|'water'|'both') {
  return <g>
    {state==='air'?ink('M'+(x-27)+' 53v77h54V53'):cup(x-27,53,54,77,.52)}
    {state==='water'&&box(x-30,43,60,11,'fig-shade')}
    {colorBox(x-5,77,10,42,state==='both'?'red':'mineral')}
    {text(x,30,state==='water'?'低氧':'空气')}
    {text(x,151,state==='air'?'干燥':state==='water'?'有水、少氧':'有水、有氧')}
    {text(x,173,state==='both'?'较易生锈':'锈蚀减弱')}
  </g>
}

export const chemistryLessonFigures: Record<string,ReactNode> = {
  'air-shares': <>
    {colorBox(29,66,253,41,'blue')}{colorBox(282,66,68,41,'green')}{colorBox(350,66,4,41,'gold')}
    {text(155,92,'氮气约 78%')}{text(316,91,'约 21%')}
    {ink('M352 64V34h-51','fig-second')}{text(249,38,'其余约 1%')}
    {ink('M315 110v20')}{text(315,148,'氧气')}
    {text(132,155,'体积份额示意')}
  </>,
  'ion-bookkeeping': <>
    {box(38,35,118,49)}{box(229,35,118,49,'fig-shade')}
    {box(38,101,118,49)}{box(229,101,118,49,'fig-shade')}
    {text(96,56,'Na：11 p · 11 e')}{text(96,76,'电中性')}
    {text(287,56,'Na⁺：11 p · 10 e')}{text(287,76,'净电荷 +1')}
    {text(96,122,'Cl：17 p · 17 e')}{text(96,142,'电中性')}
    {text(287,122,'Cl⁻：17 p · 18 e')}{text(287,142,'净电荷 −1')}
    {arrow(158,61,226,61)}{text(191,43,'失去 e⁻')}
    {arrow(158,128,226,128,'fig-second')}{text(191,109,'得到 e⁻')}
    {text(192,176,'p 指质子，e 指电子')}
  </>,
  'water-treatment': <>
    {cup(21,52,56,68,.67)}{atom(35,91,5,'mineral')}{atom(49,108,4,'mineral')}{atom(60,82,5,'gold')}
    {arrow(80,84,115,84)}{ink('M120 57h57l-22 42v18h-13V99z','fig-fill')}
    {colorBox(133,75,32,8,'mineral')}{arrow(180,84,214,84)}
    {cup(217,52,56,68,.67)}{atom(230,99,5,'gold')}{atom(254,86,5,'mineral')}
    {arrow(277,84,311,84)}{cup(314,52,49,68,.67)}
    {text(48,145,'待处理水')}{text(148,145,'沉降、过滤')}{text(245,145,'吸附')}{text(338,145,'消毒')}
    {text(145,168,'去悬浮颗粒')}{text(258,168,'处理色味或微生物')}
  </>,
  'formula-symbols': <>
    {box(27,49,144,76)}{box(216,49,142,76,'fig-shade')}
    <text x="97" y="88" style={{fontSize:21,fontWeight:700}}>2 H₂O</text>
    <text x="287" y="88" style={{fontSize:21,fontWeight:700}}>Al₂(SO₄)₃</text>
    {text(97,113,'合计 H：4，O：2')}{text(286,113,'Al：2，S：3，O：12')}
    {text(43,28,'系数')}{arrow(45,33,67,67)}{text(137,153,'下标')}{arrow(139,142,102,91,'fig-second')}
    {text(295,155,'括号外下标')}{arrow(296,138,332,90,'fig-second')}
  </>,
  'atom-tally': <>
    {box(20,46,137,79)}{box(221,46,143,79,'fig-shade')}
    {particles(60,'water')}{particles(114,'water')}{arrow(161,85,216,85)}
    {particles(246,'hydrogen')}{particles(291,'hydrogen')}{particles(336,'oxygen')}
    {text(88,30,'反应物')}{text(291,30,'生成物')}
    {text(87,148,'H：4　O：2')}{text(291,148,'H：4　O：2')}
    {atom(92,170,6,'water','H')}{text(148,175,'氢原子')}{atom(240,170,7,'red','O')}{text(292,175,'氧原子')}
  </>,
  'rust-controls': <>{rustTube(74,'air')}{rustTube(191,'water')}{rustTube(308,'both')}</>,
  'solubility-read': <>
    {arrow(54,147,54,36)}{arrow(54,147,338,147)}
    {ink('M55 132q96-14 171-50t80-53','fig-accent')}
    {ink('M230 147V81M54 81h176','fig-dash')}
    {atom(230,80,5,'blue')}{atom(230,116,5,'green')}
    {text(282,82,'已饱和')}{text(277,120,'未饱和')}
    {text(230,170,'40 ℃')}{text(322,170,'温度')}{text(65,25,'每 100 g 水所溶质量')}
  </>,
  'solution-fractions': <>
    {colorBox(86,48,13,32,'gold')}{colorBox(99,48,117,32,'water')}
    {colorBox(86,103,13,32,'gold')}{colorBox(99,103,247,32,'water')}
    {text(52,67,'加水前')}{text(52,122,'加水后')}
    {text(157,69,'45 g 水')}{text(216,124,'95 g 水')}
    {ink('M92 46V26h42','fig-second')}{text(164,30,'5 g 盐')}
    {text(265,69,'10%')}{text(319,155,'5%')}{text(149,170,'黄色段始终等长')}
  </>,
  neutralization: <>
    {atom(64,68,20,'red','H⁺')}{atom(124,68,20,'water','OH⁻')}{arrow(151,68,222,68)}
    {water(260,65,1.7)}{text(317,74,'H₂O')}
    {atom(64,132,19,'gold','Na⁺')}{atom(124,132,19,'green','Cl⁻')}
    {arrow(153,132,219,132,'fig-second')}
    {atom(247,132,19,'gold','Na⁺')}{atom(309,132,19,'green','Cl⁻')}
    {text(92,32,'反应前')}{text(279,32,'反应后')}{text(185,174,'旁观离子仍在溶液中')}
  </>,
  'ph-compare': <>
    {colorBox(34,70,157,35,'gold')}{colorBox(193,70,157,35,'blue')}
    {ink('M192 57v60','fig-second')}
    {text(34,130,'0')}{text(192,130,'7')}{text(349,130,'14')}
    {text(110,92,'酸性')}{text(273,92,'碱性')}{text(192,43,'常温下中性参考点')}
    {text(193,165,'pH 一般不带单位')}
  </>,
}
