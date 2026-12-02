import { useState, type ReactNode } from 'react'
import { Maximize2 } from 'lucide-react'
import { FormulaText } from './FormulaText'
import { Dialog } from './Dialog'
import type { SectionFigure } from '../types/curriculum'
import { cubeNets, faceLabels } from '../data/math/cubeNets'
import { mathLessonFigures } from './MathLessonFigures'
import { physicsFigures } from './PhysicsFigures'
import { physicsExerciseFigures } from './PhysicsExerciseFigures'
import { physicsLessonFigures } from './PhysicsLessonFigures'
import { chemistryFigures } from './ChemistryFigures'
import { chemistryLessonFigures } from './chemistryFigures/LessonMaps'
import { teachingFigures } from './TeachingFigures'

type Point = [x: number, y: number]
const path = (points: Point[]) => points.map(point => point.join(',')).join(' ')
const label = (x: number, y: number, text: string) => <text x={x} y={y}>{text}</text>
const dot = (x: number, y: number) => <circle cx={x} cy={y} r="4" className="fig-dot"/>
const axis = <path d="M26 90H358m-8-4 8 4-8 4M192 158V17m-4 8 4-8 4 8"/>
const triangle = <polygon points="90,132 193,29 296,132" className="fig-fill"/>
const polygon: Point[] = [[92,87],[149,23],[248,29],[299,96],[256,148],[137,148]]
const circle = <circle cx="180" cy="86" r="64" className="fig-fill"/>
const graphX = (x: number) => 192 + 28 * x
const graphY = (y: number) => 90 - 17 * y
function curve(start:number,end:number,calculate:(x:number)=>number) {
  return path(Array.from({length:91},(_, i)=> {
    const x=start+(end-start)*i/90
    return [graphX(x),graphY(calculate(x))]
  }))
}

export const mathFigures: Record<string, ReactNode> = {
  ...Object.fromEntries(Object.entries(mathLessonFigures).map(([id,drawing])=>['math-'+id,drawing])),
  ...Object.fromEntries(Object.entries(teachingFigures).filter(([id]) => id.startsWith('math-'))),
  line: <><path d="M27 83H357m-8-5 8 5-8 5M192 48H99m7-4-7 4 7 4m86-4h93m-7-4 7 4-7 4" className="fig-accent"/>
    {[-4,-3,-2,-1,0,1,2,3,4].map(n=><g key={n}><path d={'M'+(192+n*31)+' 78v10'}/>{label(192+n*31,111,String(n))}</g>)}
    {dot(99,83)}{dot(285,83)}{label(146,37,'3 个单位')}{label(239,37,'3 个单位')}{label(192,137,'原点')}</>,
  ranges: <><path d="M27 89H355m-8-5 8 5-8 5"/><path className="fig-accent" d="M121 89H255" strokeWidth="6"/>
    <circle cx="121" cy="89" r="6" className="fig-open"/>{dot(255,89)}{label(121,118,'1')}{label(255,118,'4')}
    {label(121,56,'不包含')}{label(255,56,'包含')}{label(192,146,'1 < x ≤ 4')}</>,
  area: <><rect x="126" y="39" width="128" height="128" className="fig-fill"/>
    <path d="M214 39v128M126 127h128"/>{label(170,28,'a')}{label(234,28,'b')}
    {label(112,86,'a')}{label(112,150,'b')}{label(170,89,'a²')}{label(234,89,'ab')}
    {label(170,153,'ab')}{label(234,153,'b²')}</>,
  balance: <><path d="M107 55h170M192 55v77m-33 10 33-22 33 22M107 55l-37 61h74l-37-61m170 0-37 61h74l-37-61"/>
    <rect x="86" y="84" width="42" height="30" rx="4" className="fig-fill"/><rect x="256" y="84" width="42" height="30" rx="4" className="fig-fill"/>
    {label(107,105,'x + 4')}{label(277,105,'9')}{label(192,39,'两边同减 4')}</>,
  likeTerms: <>{[55,96,137,226,267].map((x,i)=><g key={x}><rect x={x} y="40" width="34" height="35" rx="4" className="fig-fill"/>{label(x+17,64,'xy')}</g>)}
    {label(187,64,'+')}{label(192,116,'3xy + 2xy = 5xy')}{label(192,146,'只加系数，字母与指数不动')}</>,
  domain: <><path d="M35 91H349m-9-5 9 5-9 5" className="fig-accent"/><circle cx="192" cy="91" r="7" className="fig-open"/>
    {label(192,119,'2')}{label(192,50,'1/(x − 2) 的允许取值')}{label(192,145,'两侧均可取，排除 2')}</>,
  quadraticTerms: <>{[55,145,235].map((x,i)=><g key={x}><rect x={x} y="47" width="73" height="43" rx="5" className={i===0?'fig-shade':'fig-fill'}/>
    {label(x+36,74,['ax²','bx','c'][i])}{label(x+36,118,['二次项','一次项','常数项'][i])}</g>)}
    {label(136,74,'+')}{label(225,74,'+')}{label(329,74,'= 0')}{label(192,152,'整理后的二次项系数 a 必须非零')}</>,
  fraction: <>{[0,1,2].map((i)=><g key={i} transform={'translate('+i*109+' 0)'}><rect x="33" y="48" width="90" height="34" className="fig-fill"/>
    <rect x="33" y="48" width={[45,30,75][i]} height="34" className="fig-shade"/><path d="M48 48v34m15-34v34m15-34v34m15-34v34m15-34v34"/>
    {label(78,107,['1/2 = 3/6','1/3 = 2/6','5/6'][i])}</g>)}
    {label(133,72,'+')}{label(240,72,'=')}</>,
  flow: <><rect x="32" y="53" width="90" height="39" rx="5" className="fig-fill"/><rect x="146" y="53" width="90" height="39" rx="5" className="fig-fill"/>
    <rect x="260" y="53" width="90" height="39" rx="5" className="fig-fill"/><path className="fig-accent" d="M122 73h24m-7-4 7 4-7 4m97-4h24m-7-4 7 4-7 4"/>
    {label(77,78,'三个变量')}{label(191,78,'两个变量')}{label(305,78,'一个变量')}{label(192,125,'每次消元后保留足够的等量关系')}</>,
  cube: <><path d="M118 71h106v84H118zM118 71l44-42h106l-44 42m44-42v84l-44 42" className="fig-fill"/><path d="M118 71l44-42h106l-44 42h-106m106 0v84m44-126v84l-44 42H118V71" />
    {label(171,175,'a')}{label(280,80,'a')}{label(135,44,'a')}{label(174,116,'体积 a³')}</>,
  bars: <><rect x="48" y="63" width="288" height="35" rx="3" className="fig-fill"/><rect x="48" y="63" width="108" height="35" rx="3" className="fig-shade"/>
    <path d="M48 55V40H336v15M156 62v36"/>{label(192,32,'总量')}{label(102,86,'甲部分')}{label(243,86,'乙部分')}{label(192,129,'甲部分 + 乙部分 = 总量')}</>,
  net: <>{([[0,1],[1,0],[1,1],[1,2],[2,1],[3,1]] as Point[]).map(([x,y])=><rect key={x+','+y} x={100+x*46} y={17+y*46} width="46" height="46" className={x===1&&y===1?'fig-shade':'fig-fill'}/>)}
    <path className="fig-dash" d="M146 63h46v46h-46zM192 63v46m46-46v46"/>{label(192,176,'沿相邻面的公共边折叠')}</>,
  'labeled-cube-net': <>{cubeNets[0].cells.map(([x,y],index)=><g key={faceLabels[index]}>
    <rect x={100+x*46} y={17+y*46} width="46" height="46" className={index===cubeNets[0].base?'fig-shade':'fig-fill'}/>
    {label(123+x*46,45+y*46,faceLabels[index])}
  </g>)}</>,
  angle: <><path d="M94 134H320M94 134L296 33M94 134l205-49"/><path className="fig-accent" d="M155 134a61 61 0 0 0-2-16m23-6a86 86 0 0 0-5-16"/>
    {label(82,154,'O')}{label(325,132,'A')}{label(303,29,'B')}{label(317,85,'P')}</>,
  crossing: <><path d="M65 91H319M99 19l186 144"/><path className="fig-accent" d="M233 91a41 41 0 0 1-8 25M151 91a41 41 0 0 1 8-25"/>
    {dot(192,91)}{label(190,67,'O')}{label(254,111,'∠1')}{label(129,83,'∠2')}{label(191,163,'对顶角 ∠1 = ∠2')}</>,
  parallel: <><path d="M36 51h312M36 119h312M110 156L262 17"/><path className="fig-accent" d="M183 51h38m-3 0-5-5m5 5-5 5m-30 63h38m-3 0-5-5m5 5-5 5"/>
    {label(185,72,'∠2')}{label(171,111,'∠1')}{label(173,139,'∠3')}{label(329,44,'l')}{label(329,112,'m')}</>,
  coordinate: <>{axis}<path className="fig-dash" d="M192 49H276V90"/>{dot(276,49)}{label(304,39,'(3, 2)')}
    {label(344,107,'x')}{label(207,22,'y')}{label(177,111,'0')}{label(276,110,'3')}{label(177,54,'2')}</>,
  hist: <><path d="M57 18v121h288"/>{[4,7,10,6,3].map((n,i)=><rect key={i} x={57+i*47} y={139-n*10} width="47" height={n*10} className="fig-fill"/>)}
    {label(37,26,'频数')}{label(204,164,'数值区间（等组距）')}</>,
  frequency: <><path d="M55 24v115h290" /><path d="M55 87h285" className="fig-dash"/>
    <polyline points="64,31 89,105 114,60 144,93 172,77 210,89 241,83 272,88 303,85 337,87" className="fig-accent"/>
    {label(52,18,'频率')}{label(67,83,'0.5')}{label(310,161,'累计试验次数')}</>,
  triangle: <>{triangle}<path className="fig-accent" d="M193 29v103m0-12h12v12"/><path d="M135 123v17m111-17v17"/>
    {label(194,20,'A')}{label(78,153,'B')}{label(306,153,'C')}{label(192,155,'D')}</>,
  exterior: <><polygon points="70,130 142,38 263,130" className="fig-fill"/><path d="M263 130h77"/>
    <path className="fig-accent" d="M294 130a31 31 0 0 0-56-19"/>{label(284,97,'外角')}{label(142,28,'A')}{label(63,148,'B')}{label(263,148,'C')}</>,
  polygon: <><polygon points={path(polygon)} className="fig-fill"/><path className="fig-accent" d="M92 87l156-58M92 87l207 9M92 87l164 61"/>
    {label(190,171,'6 条边 → 4 个三角形')}</>,
  regular: <><polygon points="254,83 223,137 161,137 130,83 161,29 223,29" className="fig-fill"/>
    <path className="fig-accent" d="M130 83H254M161 29l62 108M223 29l-62 108"/>{dot(192,83)}{label(193,104,'O')}{label(192,163,'6 个相等的中心角')}</>,
  congruent: <><polygon points="36,132 80,40 159,132" className="fig-fill"/><polygon points="225,132 269,40 348,132" className="fig-shade"/>
    {[0,189].map(x=><g key={x} transform={'translate('+x+' 0)'}><path d="M49 80l16 8M94 124v16M110 78l13-10m-9 16 13-10"/>
      {label(80,29,x?'D':'A')}{label(35,151,x?'E':'B')}{label(158,151,x?'F':'C')}</g>)}</>,
  bisector: <><path d="M80 87L320 21M80 87l240 66M80 87h237" className="fig-accent"/><path className="fig-dash" d="M249 87L237 44M249 87l-12 43"/>
    {dot(249,87)}{dot(237,44)}{dot(237,130)}{label(65,91,'O')}{label(264,80,'P')}{label(228,32,'M')}{label(228,153,'N')}</>,
  symmetry: <><path className="fig-dash" d="M192 14V155M108 95h168"/><path d="M192 84h-11v11M145 89v12m94-12v12"/>
    {dot(108,95)}{dot(276,95)}{label(108,119,'A')}{label(276,119,'A′')}{label(192,119,'M')}{label(214,29,'对称轴')}</>,
  reflection: <><path d="M32 90H352"/><path d="M81 45L155.6 90l114.4-69M270 21v138" className="fig-dash"/>
    <path d="M81 45L270 159" className="fig-accent"/>{dot(81,45)}{dot(270,21)}{dot(155.6,90)}{dot(270,159)}
    {label(70,35,'A')}{label(289,29,'B')}{label(289,158,'B′')}{label(151,111,'P')}</>,
  right: <><path d="M84 130h210V35z" className="fig-fill"/><path d="M281 130v-13h13"/><path className="fig-accent" d="M119 130q0-6-3-14"/>
    {label(75,151,'A')}{label(306,150,'C')}{label(310,37,'B')}{label(189,153,'邻边')}{label(321,86,'对边')}{label(173,75,'斜边')}</>,
  height: <><path d="M50 145h285M73 115h232m-232 0v30M305 145V24M73 115L305 24" className="fig-accent"/>
    <path d="M288 115v-12h17"/>{label(169,137,'水平距离')}{label(48,129,'眼高')}{label(334,72,'高度差')}{label(120,108,'仰角')}</>,
  quad: <><polygon points="61,131 121,41 324,41 264,131" className="fig-fill"/>
    <path className="fig-accent" d="M61 131L324 41M121 41l143 90"/>{dot(192.5,86)}{label(192,106,'O')}
    {label(55,152,'A')}{label(110,34,'B')}{label(335,34,'C')}{label(272,151,'D')}</>,
  linear: <>{axis}<path className="fig-accent" d="M193 137L335 28"/><path className="fig-second" d="M193 111L335 54"/>
    {dot(264,82)}{label(271,61,'费用相等')}{label(207,26,'费用')}{label(335,109,'用量')}</>,
  systems: <>{axis}<path className="fig-accent" d="M108 142L360 58"/><path className="fig-second" d="M130 30L358 144"/>
    {dot(255.6,92.8)}{label(260,71,'公共点')}{label(346,51,'直线①')}{label(345,162,'直线②')}</>,
  parabola: <>{axis}<polyline points={curve(-4.8,4.8,x=>.25*x*x-2)} className="fig-accent"/>
    {dot(192,124)}{label(227,145,'顶点')}{label(342,109,'x')}{label(207,27,'y')}</>,
  reciprocal: <>{axis}<polyline points={curve(.7,5.5,x=>2.5/x)} className="fig-accent"/>
    <polyline points={curve(-5.5,-.7,x=>2.5/x)} className="fig-accent"/>{label(307,46,'第一象限')}{label(79,136,'第三象限')}{label(345,110,'x')}{label(207,25,'y')}</>,
  rotation: <><circle cx="192" cy="91" r="64" className="fig-dash"/><path className="fig-accent" d="M128 91H256M256 91a64 64 0 0 0-64-64l7-4m-7 4 7 5"/>
    {dot(192,91)}{dot(256,91)}{dot(192,27)}{dot(128,91)}{label(192,111,'O')}{label(272,96,'A')}{label(192,17,'90°')}{label(101,96,'180°')}</>,
  circle: <>{circle}<path className="fig-accent" d="M130 126h100M180 86v40m0-10h10v10M180 86l50 40"/>
    {dot(180,86)}{label(170,78,'O')}{label(230,143,'B')}{label(130,143,'A')}{label(181,143,'M')}</>,
  tangent: <>{circle}<path className="fig-accent" d="M45 150H335M180 86v64h121L180 86M180 140h10v10"/>
    {dot(180,86)}{label(166,81,'O')}{label(180,169,'切点 T')}{label(305,142,'P')}</>,
  sector: <><circle cx="180" cy="85" r="65" className="fig-dash"/><path d="M180 85h65a65 65 0 0 0-33-56z" className="fig-fill"/>
    <path className="fig-accent" d="M245 85a65 65 0 0 0-33-56"/>{label(258,46,'弧长')}{label(205,77,'n°')}{label(214,105,'r')}</>,
  tree: <><path d="M75 90L160 56m-85 34 85 43m23-77 82-28m-82 28 82 18m-82 59 82-18m-82 18 82 26"/>
    {label(55,94,'开始')}{label(172,58,'正')}{label(172,136,'反')}{label(287,32,'正、正')}{label(287,79,'正、反')}{label(287,118,'反、正')}{label(287,165,'反、反')}</>,
  similar: <><path className="fig-dash" d="M42 130L274 30M42 130h300"/>
    <polygon points="106,130 158,80 196,130" className="fig-fill"/>
    <polygon points="170,130 274,30 350,130" className="fig-shade" fillOpacity=".3"/>
    <path className="fig-accent" d="M42 130L274 30M42 130h308"/>{dot(42,130)}{label(42,151,'O')}{label(158,72,'P')}{label(274,20,'P′')}</>,
  projection: <><path d="M34 139H353M154 139V62M72 27L335 139M72 27L141 139" className="fig-accent"/>
    <path d="M144 62h20v77h-20z" className="fig-shade"/>{dot(72,27)}{label(70,17,'光源')}{label(158,54,'物体')}{label(249,161,'地面与投影')}</>,
  views: <><rect x="36" y="48" width="103" height="57" className="fig-fill"/><rect x="168" y="48" width="46" height="57" className="fig-shade"/>
    <rect x="248" y="48" width="103" height="46" className="fig-fill"/>
    {label(87,125,'主视图')}{label(191,125,'左视图')}{label(300,125,'俯视图')}
    {label(87,144,'长 × 高')}{label(191,144,'宽 × 高')}{label(300,144,'长 × 宽')}</>,
}

export const lessonFigures = {
  ...mathFigures,
  ...teachingFigures,
  ...Object.fromEntries(Object.entries({...physicsFigures,...physicsLessonFigures}).map(([id, drawing]) => ['physics-'+id, drawing])),
  ...Object.fromEntries(Object.entries(physicsExerciseFigures).map(([id, drawing]) => ['physics-exercise-'+id, drawing])),
  ...Object.fromEntries(Object.entries({...chemistryFigures,...chemistryLessonFigures}).map(([id, drawing]) => ['chemistry-'+id, drawing])),
}

export function MathFigure({ figure, zoomTitle }: { figure: SectionFigure; zoomTitle?: string }) {
  const [zoomed,setZoomed] = useState(false)
  const drawing = <svg viewBox="0 0 384 184" role="img" aria-label={figure.caption}>{lessonFigures[figure.id]}</svg>
  return <>
    <figure className="math-figure">
      {drawing}
      <figcaption><FormulaText>{figure.caption}</FormulaText></figcaption>
      {zoomTitle && <button className="figure-zoom text-link" onClick={()=>setZoomed(true)} aria-label={'放大图解：'+zoomTitle}>
        <Maximize2 size={15} aria-hidden="true"/>放大图解
      </button>}
    </figure>
    {zoomed && zoomTitle && <Dialog title={zoomTitle+' · 图解'} close={()=>setZoomed(false)}>
      <figure className="math-figure">
        <div className="figure-zoom-view" role="region" aria-label="放大后的图解，可横向滚动" tabIndex={0}>{drawing}</div>
        <figcaption><FormulaText>{figure.caption}</FormulaText></figcaption>
      </figure>
    </Dialog>}
  </>
}
