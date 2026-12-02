import type { ReactNode } from 'react'
import { box, colorBox, cup, flask, ink, text } from './shared'

const testTube = ink('M170 41h44m-40 0v66a18 18 0 1 0 36 0V41','fig-fill')
const tubeStand = ink('M97 139h141m-118 0V32','fig-accent')
const flaskJar = ink('M170 36h44m-41 0v14l-16 14v68h70V64l-16-14V36','fig-fill')

export const equipmentDrawings: Record<string, ReactNode> = {
  'test-tube': <>{testTube}{colorBox(177,86,30,21,'water')}{ink('M176 107q0 19 16 19t16-19','fig-second')}{text(192,162,'圆底 · 小容量')}</>,
  beaker: <>{cup(141,47,102,85,.55)}{ink('M141 47h-12l12 10m86 4h16m-12 16h12m-16 16h16m-12 16h12')}{text(193,158,'有倾倒口 · 粗略刻度')}</>,
  flask: <>{flask(192,39)}{text(192,160,'窄瓶颈 · 宽底')}</>,
  'watch-glass': <>{ink('M96 89q96 62 192 0H96z','fig-fill')}{ink('M96 89q96-18 192 0','fig-dash')}{text(192,152,'浅凹面')}</>,
  'reagent-bottle': <>{flaskJar}{box(166,31,52,14,'fig-shade')}{box(174,75,37,29)}{text(193,95,'标签')}{text(192,157,'取用前核对标签')}</>,
  'gas-jar': <>{ink('M156 48v85h72V48','fig-fill')}{ink('M146 43h93','fig-accent')}{text(194,33,'玻璃片')}{text(195,158,'直筒形瓶身')}</>,
  'graduated-cylinder': <>{ink('M173 30h38m-34 0v105h30V30m-47 108h64','fig-fill')}{colorBox(178,77,28,57,'water')}{ink('M178 77q14 8 28 0','fig-second')}
    {[0,1,2,3,4,5,6,7].map(i=><g key={i}>{ink('M'+(i%2?200:196)+' '+(48+10*i)+'H207')}</g>)}
    {ink('M192 81h66','fig-dash')}{text(279,86,'视线')}{text(192,163,'凹液面最低处')}</>,
  balance: <>{ink('M81 86h222M192 86l-26 42h52z','fig-fill')}{ink('M101 55l-18 31h37zm184 0 18 31h-37z')}{box(91,67,20,15,'fig-shade')}{box(275,67,20,15)}
    {text(102,46,'样品')}{text(283,46,'砝码')}{text(193,158,'先调零，再称量')}</>,
  thermometer: <>{ink('M188 44v72a8 8 0 1 0 8 0V44a4 4 0 0 0-8 0z','fig-fill')}{ink('M192 122V78','fig-second')}
    {[45,55,65,75,85,95].map(y=><g key={y}>{ink('M201 '+y+'h11')}</g>)}{text(192,156,'感温泡与刻线')}</>,
  dropper: <>{ink('M175 48V37a17 17 0 0 1 34 0v11z','fig-shade')}{ink('M182 49h20v55l-8 15h-4l-8-15z','fig-fill')}
    {ink('M192 123q-13 16 0 16t0-16z','fig-accent')}{text(191,160,'胶头保持向上')}</>,
  funnel: <>{ink('M135 46h114l-49 59v29h-16v-29z','fig-fill')}{ink('M150 60h84l-42 45z','fig-dash')}{text(194,158,'锥形入口与漏斗颈')}</>,
  'filter-paper': <>{ink('M145 40a47 47 0 1 0 2 0z','fig-fill')}{ink('M145 40v94m-47-47h94','fig-dash')}{ink('M238 59h72l-36 65z','fig-shade')}{text(145,155,'圆形滤纸')}{text(272,155,'折成锥形')}</>,
  'glass-rod': <>{ink('M106 107L269 49m-161 64L271 55','fig-accent')}{cup(213,83,74,54,.48)}{text(181,145,'搅拌或引流')}</>,
  spatula: <>{ink('M105 91q23-17 50-4l128-22 4 9-130 23q-22 22-52 7z','fig-fill')}{text(192,147,'小勺端取粉末')}</>,
  tweezers: <>{ink('M102 119l158-70q30-13 33 2 3 12-24 23l-163 60m-4-15 4 15','fig-accent')}{text(193,157,'尖端夹小固体')}</>,
  lamp: <>{ink('M166 75h52l15 54h-82z','fig-fill')}{box(178,63,28,12,'fig-shade')}{ink('M192 64V46','fig-accent')}{ink('M192 48q-13-7 3-27 12 23-3 27z','fig-second')}
    {box(261,100,37,29)}{text(280,151,'灯帽')}{text(188,157,'灯芯')}</>,
  'evap-dish': <>{ink('M116 79h149l11-10 4 6-12 8q-20 55-76 55t-76-59z','fig-fill')}{ink('M116 79q76-21 149 0','fig-dash')}
    {text(194,162,'有口沿的浅瓷皿')}</>,
  stand: <>{tubeStand}{ink('M120 59h59m-15-7v15m8-19v25','fig-second')}{testTube}{text(119,156,'底座')}{text(236,60,'铁夹')}</>,
  'tube-clamp': <>{ink('M80 107l156-58 12 6-148 64zm18 16 155-35a19 19 0 0 0 15-14l-27 6z','fig-fill')}{text(191,152,'手柄与夹口')}</>,
  'crucible-tongs': <>{ink('M89 116q-17 19-1 27 12 6 23-8l138-70q36-16 36-5m-186-6q-18-15-26 1-5 11 14 23l162 44q39 9 39-3','fig-accent')}
    {text(191,162,'钳口夹稳热器皿')}</>,
  trough: <>{cup(99,66,186,67,.62)}{ink('M153 51v55h52V51m-42 55v14h26','fig-dash')}{text(193,158,'水槽与倒置集气瓶')}</>,
  'ph-paper': <>{box(100,50,185,52)}{colorBox(111,65,34,23,'red')}{colorBox(154,65,34,23,'gold')}{colorBox(197,65,34,23,'water')}
    {colorBox(240,65,34,23,'green')}{box(161,111,62,15,'fig-shade')}{text(191,155,'按配套色卡比较')}</>,
}
