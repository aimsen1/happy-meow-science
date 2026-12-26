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
  'water-treatment': <>
    {cup(16,42,64,82,.74)}
    {[29,41,56,66].map((x,i)=><g key={x}>{atom(x,80+i%2*20,4,'mineral')}</g>)}
    {arrow(85,86,103,86)}{ink('M106 52h72l-31 43v24h-10V95z','fig-fill')}
    <path d="M115 58h54l-27 33z" className="chem-shape chem-gold"/>
    {atom(140,74,4,'mineral')}{atom(150,67,3,'mineral')}
    {arrow(173,86,199,86)}
    {box(206,46,56,76)}
    {Array.from({length:24},(_,i)=><g key={i}>{atom(217+i%4*11,57+Math.floor(i/4)*11,5,'mineral')}</g>)}
    {arrow(268,86,291,86)}
    {cup(300,42,66,82,.74)}
    {ink('M327 69l6 6 13-17','fig-accent')}
    {text(48,145,'原水')}{text(142,145,'沉降、过滤')}{text(234,145,'活性炭')}{text(333,145,'消毒')}
    {text(142,166,'去悬浮物')}{text(234,166,'吸附色味')}{text(333,166,'控制微生物')}
  </>,
  'formula-symbols': <>
    {box(27,49,144,76)}{box(216,49,142,76,'fig-shade')}
    <text x="97" y="88" style={{fontSize:21,fontWeight:700}}>2 H₂O</text>
    <text x="287" y="88" style={{fontSize:21,fontWeight:700}}>Al₂(SO₄)₃</text>
    {text(97,113,'合计 H：4，O：2')}{text(286,113,'Al：2，S：3，O：12')}
    {text(43,28,'系数')}{arrow(45,33,67,67)}{text(137,153,'下标')}{arrow(139,142,102,91,'fig-second')}
    {text(295,155,'括号外下标')}{arrow(296,138,332,90,'fig-second')}
  </>,
  'rust-controls': <>{rustTube(74,'air')}{rustTube(191,'water')}{rustTube(308,'both')}</>,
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
