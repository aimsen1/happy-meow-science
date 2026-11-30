import type { ReactNode } from 'react'
import { arrow, atom, box, colorBox, cup, flask, ink, row, text, water } from './shared'
import { reactionParticles } from './Foundations'

export const waterAndEquationFigures: Record<string,ReactNode> = {
  'fresh-water': <>
    {colorBox(38,45,308,34,'blue')}{colorBox(338,45,8,34,'green')}
    {text(152,68,'全球水量中大部分为咸水')}{arrow(341,83,280,106)}
    {colorBox(91,111,202,34,'green')}{colorBox(280,111,13,34,'gold')}
    {text(179,132,'放大淡水部分')}{text(194,171,'末端色块示意较易取用部分，非精确比例')}
  </>,
  'water-treatment': <>
    <path d="M32 105l44-63 26 30 21-17 37 50z" className="chem-shape chem-green"/>
    {ink('M81 74q-19 24 11 39','fig-accent')}{arrow(149,89,178,89)}
    {cup(182,52,64,64,.46)}{ink('M191 75h45m-40 8h36','fig-dash')}{arrow(252,89,277,89)}
    {ink('M289 58h42v14h-27v12h-16V58m11-12v12m-10-12h20','fig-accent')}
    {atom(298,98,4,'water')}{atom(298,110,3,'water')}
    {text(93,152,'水源保护')}{text(212,152,'检测与处理')}{text(311,152,'分用途供给')}
  </>,
  'filter-section': <>
    {ink('M100 45h157l-63 68v25h-29v-25z','fig-fill')}
    <path d="M114 53h128l-63 57z" className="chem-shape chem-gold"/>
    <path d="M133 70h91l-45 40z" className="chem-shape chem-water"/>
    {ink('M78 15l62 62','fig-accent')}{arrow(287,47,230,53)}{text(302,39,'滤纸边缘')}
    {arrow(279,73,222,70)}{text(309,77,'液面较低')}{arrow(74,49,107,49)}{text(64,69,'玻璃棒')}
    {cup(118,142,138,34,.36)}{ink('M179 138q14 11 48 11','fig-accent')}{text(300,157,'滤液')}
  </>,
  distillation: <>
    {flask(81,69)}{colorBox(55,137,52,4,'mineral')}
    {ink('M81 70V42h74l140 49v18','fig-accent')}{arrow(119,42,151,42)}
    <path d="M161 34l125 43-8 20-125-43z" className="chem-shape chem-water"/>
    {ink('M148 43l134 46m-96-47 6-15m54 56-5 16','fig-accent')}
    {arrow(170,51,262,83)}{cup(267,119,65,30,.35)}
    {atom(295,115,4,'water')}{text(152,22,'水蒸气')}{text(249,32,'冷凝管')}
    {text(81,167,'原盐水和盐')}{text(301,167,'冷凝液')}
  </>,
  'electrolysis-cell': <>
    {cup(70,99,244,48,.66)}
    {[108,236].map((x,i)=><g key={x}>
      {ink('M'+x+' 145V49q21-13 42 0v96','fig-fill')}
      {colorBox(x+2,i?77:106,38,i?66:37,'water')}
      {ink('M'+(x+21)+' 145v-21','fig-accent')}{text(x+21,i?65:79,i?'O₂':'H₂')}
    </g>)}
    {ink('M129 145v18h50m27 0h51v-18m-78 11v14m27-20v26')}
    {text(162,156,'−')}{text(222,156,'+')}{text(123,31,'负极气体较多')}{text(259,31,'正极气体较少')}
  </>,
  'substance-tree': <>
    {box(137,23,110,30)}{text(192,43,'物质')}{ink('M192 53v18M90 71h204M90 71v15m204-15v15')}
    {box(30,86,120,29)}{box(234,86,120,29,'fig-shade')}
    {text(90,105,'混合物 · 空气')}{text(294,105,'纯净物')}
    {ink('M294 115v13m-73 0h111m-111 0v12m111-12v12')}
    {box(160,140,121,29)}{box(287,140,92,29)}
    {text(221,159,'单质 · 氧气')}{text(332,159,'化合物 · 水')}
  </>,
  'formula-parts': <>
    {box(82,52,221,66)}
    <text x="192" y="94" style={{fontSize:31,fontWeight:700}}>2 Ca(OH)₂</text>
    {arrow(83,35,127,73)}{text(59,29,'系数：2 份')}
    {arrow(294,132,258,99)}{text(277,152,'下标 2：括号内各乘 2')}
    {text(115,159,'总计 Ca 2、O 4、H 4')}
  </>,
  'valence-cross': <>
    {atom(81,67,28,'blue','Ca²⁺')}{atom(171,67,23,'green','Cl⁻')}{atom(262,67,23,'green','Cl⁻')}
    {text(124,72,'＋')}{text(218,72,'＋')}{text(337,72,'= 0')}
    {text(81,117,'+2')}{text(171,117,'−1')}{text(262,117,'−1')}
    {text(192,161,'Ca : Cl = 1 : 2，写 CaCl₂')}
  </>,
  'mass-parts': <>
    {colorBox(38,72,84,46,'gold')}{colorBox(122,72,224,46,'red')}
    {text(80,101,'C · 12')}{text(233,101,'2 个 O · 32')}
    {ink('M38 127v12h308v-12','fig-accent')}{text(192,163,'相对分子质量 12 + 32 = 44')}
    {text(192,40,'以 CO₂ 为例')}
  </>,
  'weighing-boundary': <>
    {[100,287].map((x,i)=><g key={x}>{box(x-67,125,134,20)}
      {cup(x-37,64,74,59,.43)}{ink('M'+(x-51)+' 62v84h102V62','fig-dash')}
      {[0,1,2].map(n=><g key={n}>{atom(x-14+n*14,90-n%2*10,4,'blue')}</g>)}
      {i===0?ink('M'+(x-43)+' 61h86','fig-second'):arrow(x+5,86,x+18,43)}
      {text(x,168,i?'气体离开秤盘上的体系':'气体保持在封闭体系内')}</g>)}
  </>,
  'reaction-notation': <>
    {colorBox(24,56,136,57,'water')}{colorBox(230,56,128,57,'green')}
    <text x="90" y="92" style={{fontSize:19}}>2H₂ + O₂</text>
    <text x="294" y="92" style={{fontSize:19}}>2H₂O</text>
    {arrow(168,86,224,86)}{text(194,63,'点燃')}
    {text(93,146,'反应物')}{text(294,146,'生成物')}{text(192,172,'化学计量数 2 : 1 : 2')}
  </>,
  'balance-atoms': <>
    <text x="192" y="42" style={{fontSize:21}}>4Al + 3O₂ → 2Al₂O₃</text>
    {row([['元素','反应物原子数','生成物原子数'],['Al','4','2 × 2 = 4'],['O','3 × 2 = 6','2 × 3 = 6']],[63,131,131],62,32)}
    {text(192,176,'只改化学式前的系数')}
  </>,
  'ratio-ledger': <>
    {text(192,32,'CaCO₃ + 2HCl → CaCl₂ + H₂O + CO₂')}
    {row([['对应物质','CaCO₃','CO₂'],['计量质量','100','44'],['本题质量','25 g','x g']],[120,98,98],49,32)}
    {text(192,170,'同列对应同物质，25 : x = 100 : 44')}
  </>,
  'limiting-reactant': <>
    <g transform="translate(0 -12) scale(1 .86)">{reactionParticles}</g>
    {atom(44,108,7,'water')}{atom(58,108,7,'water')}{ink('M32 98v21h39v-21','fig-dash')}
    {text(74,155,'左下多出的 H₂ 不参加')}{text(296,155,'生成量由有限的 O₂ 决定')}
    {text(196,178,'3 份氢气遇到 1 份氧气，只反应 2 份氢气')}
  </>,
}
