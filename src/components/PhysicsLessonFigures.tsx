import type { ReactNode } from 'react'
import { arrow, box, lamp, line, meter, point, ring, text } from './PhysicsFigures'

const track = 'M32 127h318'

function carriage(x: number, y: number) {
  return <g>
    {box(x,y,117,38)}{box(x+52,y+9,23,20,'fig-shade')}{point(x+63,y+16,4)}
    {ring(x+16,y+41,5)}{ring(x+99,y+41,5)}
    {text(x+29,y+23,'座椅')}
  </g>
}

export const physicsLessonFigures: Record<string,ReactNode> = {
  'reference-views': <>
    {text(43,64,'先')}{line('M62 91h286')}{carriage(75,37)}{point(284,90)}
    {text(43,140,'后')}{line('M62 164h286')}{carriage(186,110)}{point(284,164)}
    {line('M284 67v99','fig-dash')}{text(284,56,'站台标记')}
    {line('M137 65L249 139','fig-dash')}
  </>,
  'lens-zones': <>
    {box(25,72,79,42)}{box(106,72,87,42,'fig-shade')}{box(195,72,74,42)}
    {text(65,98,'缩小实像')}{text(149,98,'放大实像')}{text(232,98,'放大虚像')}
    {line('M25 123h330')}{line('M105 61v70m89-70v70','fig-dash')}
    {line('M283 29q-22 64 0 128 22-64 0-128z','fig-fill')}{point(283,123)}
    {text(105,150,'2F')}{text(194,150,'F')}{text(283,174,'光心')}
    {text(105,46,'等大实像')}{text(194,46,'出射光平行')}
  </>,
  'density-slope': <>
    {arrow(65,146,65,29)}{arrow(65,146,341,146)}
    {line('M66 145l204-104','fig-accent')}{line('M66 145l224-51','fig-second')}
    {line('M208 72v73m-142-74h142m-142 42h142','fig-dash')}
    {point(208,72)}{point(208,113)}
    {text(281,32,'材料甲')}{text(304,89,'材料乙')}{text(61,20,'质量')}{text(323,166,'体积')}
  </>,
  'force-pairs': <>
    {line('M21 109h151m-130 0v21m109-21v21M211 109h151m-130 0v21m109-21v21')}
    {box(55,80,90,29)}{box(242,80,89,29)}{text(70,99,'书')}{text(255,99,'书')}
    {arrow(99,95,99,43)}{arrow(99,95,99,147,'fig-second')}
    {arrow(286,109,286,64)}{arrow(286,109,286,154,'fig-second')}
    {text(99,31,'支持力')}{text(125,151,'重力')}{text(286,50,'桌推书')}{text(325,149,'书压桌')}
    {text(95,180,'同一物体')}{text(285,180,'两个物体')}
  </>,
  'lever-perpendicular': <>
    {line('M43 104h249M76 104l-18 29h37z','fig-fill')}{point(76,104)}
    {line('M114 20l208 156','fig-dash')}{arrow(226,104,286,149,'fig-second')}
    {line('M76 104l54-72m-4.5 6 6 4.5 4.5-6','fig-accent')}
    {text(64,92,'O')}{text(90,51,'力臂')}{text(225,88,'作用点')}{point(226,104)}
    {text(263,172,'力的作用线')}{text(148,145,'由 O 作垂线')}
  </>,
  topology: <>
    {line('M24 89h23m26 0h41m26 0h24M222 89h24m94 0h22M246 89V52h33m26 0h35v74h-35m-26 0h-33V89')}
    {lamp(60,89)}{lamp(127,89)}{lamp(292,52)}{lamp(292,126)}{point(246,89)}{point(340,89)}
    {text(91,41,'一条路径')}{text(291,26,'两条支路')}
    {text(90,163,'串联')}{text(290,163,'并联')}
  </>,
  'phase-heat': <>
    {arrow(57,144,57,29)}{arrow(57,144,347,144)}
    {line('M57 134l76-43h108l72-56','fig-accent')}
    {line('M57 91h76m0 0v53m108-53v53','fig-dash')}
    {text(62,20,'温度')}{text(325,168,'加热时间')}
    {text(99,63,'固体升温')}{text(186,77,'固液共存')}{text(288,26,'液体升温')}
    {arrow(135,111,237,111,'fig-second')}{text(186,134,'仍在吸热')}
  </>,
  'pressure-area': <>
    {line(track)}{box(47,86,96,40)}{box(257,86,42,40,'fig-shade')}
    {arrow(95,33,95,75,'fig-second')}{arrow(278,33,278,75,'fig-second')}
    {text(95,22,'相同压力')}{text(278,22,'相同压力')}
    {line('M47 143v7h96v-7m114 0v7h42v-7','fig-accent')}
    {text(95,172,'接触面积较大')}{text(278,172,'接触面积较小')}
  </>,
  'current-slopes': <>
    {arrow(59,144,59,30)}{arrow(59,144,348,144)}
    {line('M59 144l200-104','fig-accent')}
    {line('M59 144q42-61 96-76t153-23','fig-second')}
    {text(271,36,'定值电阻')}{text(301,77,'小灯泡')}
    {text(58,20,'电流 I')}{text(326,166,'电压 U')}
  </>,
  induction: <>
    {box(35,73,87,38)}{box(36,73,43,38,'fig-shade')}{text(58,98,'S')}{text(100,98,'N')}
    {arrow(124,91,178,91,'fig-second')}
    {box(183,55,110,70)}{line('M183 68q24 43 0 57m20-57q24 43 0 57m20-57q24 43 0 57m20-57q24 43 0 57m20-57q24 43 0 57')}
    {line('M183 125v26h42m28 0h39v-26')}{meter(239,151,'G')}
    {text(75,53,'移动磁体')}{text(237,42,'闭合线圈')}
  </>,
}
