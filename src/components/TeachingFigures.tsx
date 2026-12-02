import type { ReactNode } from 'react'
import { arrow, box, lamp, line, point, ring, text } from './PhysicsFigures'

const dash = (d: string) => line(d, 'fig-dash')
const rule = (d: string) => line(d, 'fig-accent')
const second = (d: string) => line(d, 'fig-second')

function miniParabola(x: number, label: string, h: number, k: number, opensUp: boolean) {
  const px = (n: number) => x + 36 + 11 * n
  const py = (n: number) => 99 - 13 * n
  const points = Array.from({ length: 41 }, (_, i) => {
    const offset = (i - 20) / 10
    return [px(h + offset), py(k + (opensUp ? 1 : -1) * offset ** 2)].join(',')
  })
  return <g key={x}>
    {arrow(x+3, 99, x+78, 99, 'fig-line')}{arrow(px(0), 139, px(0), 38, 'fig-line')}
    {dash('M'+px(h)+' 51V136')}
    <polyline className={opensUp ? 'fig-accent' : 'fig-second'} points={points.join(' ')}/>
    {point(px(h), py(k))}
    {text(x+42, 164, label)}
  </g>
}

function electronShells(cx: number, outerElectron: boolean) {
  const cy = 72
  const layers = [{ r: 21, count: 2 }, { r: 36, count: 8 }, { r: 50, count: outerElectron ? 1 : 0 }]
  return <g>
    {box(cx-12, cy-11, 24, 22, 'fig-shade')}{text(cx, cy+5, '+11')}
    {layers.map(({ r, count }) => count > 0 && <g key={r}>
      <circle cx={cx} cy={cy} r={r} className={count === 1 ? 'fig-dash' : undefined}/>
      {Array.from({ length: count }, (_, i) => {
        const angle = i*2*Math.PI/count
        return <circle key={i} cx={cx+r*Math.cos(angle)} cy={cy+r*Math.sin(angle)} r="3.2"
          className={count === 1 ? 'fig-shade' : 'fig-dot'}/>
      })}
    </g>)}
  </g>
}

function oxygen(cx: number, cy: number) {
  return <circle cx={cx} cy={cy} r="7" className="fig-shade"/>
}
function hydrogen(cx: number, cy: number) {
  return <circle cx={cx} cy={cy} r="4.5" className="fig-fill"/>
}

export const teachingFigures: Record<string, ReactNode> = {
  'math-teaching-equation': <>
    {text(65, 24, '左端第一项')}{text(176, 24, '左端第二项')}{text(319, 24, '右端')}
    {[15, 126, 269].map(x => <g key={x}>
      {box(x, 38, 100, 33)}{box(x, 121, 100, 33, 'fig-shade')}
      {arrow(x+50, 75, x+50, 115)}{text(x+72, 100, '×6')}
    </g>)}
    {text(65, 60, '(x + 1)/2')}{text(176, 60, '−(x − 2)/3')}{text(319, 60, '2')}
    {text(65, 143, '3(x + 1)')}{text(176, 143, '−2(x − 2)')}{text(319, 143, '12')}
    {text(239, 62, '=')}{text(239, 145, '=')}{text(191, 178, '等号两边每一项都乘 6')}
  </>,
  'math-teaching-congruence': <>
    {[0, 187].map((x, i) => <g key={x} transform={'translate('+x+' 0)'}>
      {line('M41 115L95 38L159 115Z')}
      {rule('M41 115L95 38')}{dash('M95 38L159 115')}
      {second(i===0 ? 'M83 55Q96 63 109 55' : 'M63 115Q62 102 54 97')}
      {text(95, 28, 'A')}{text(33, 131, 'B')}{text(167, 131, 'C')}
      {text(98, 156, i===0 ? '∠A 是夹角' : '∠B 是非夹角')}
    </g>)}
    {text(192, 180, '已知边为 AB、AC，公共端点是 A')}
  </>,
  'math-parabola-transform': <>
    {text(45, 24, '原图象')}{text(141, 24, '右移 1 格')}{text(236, 24, '下移 2 格')}{text(330, 24, '关于 x 轴翻折')}
    {miniParabola(3, '(0, 0)', 0, 0, true)}
    {miniParabola(98, '(1, 0)', 1, 0, true)}
    {miniParabola(193, '(1, −2)', 1, -2, true)}
    {miniParabola(288, '(1, 2)', 1, 2, false)}
  </>,
  'math-blocks-max': <>
    {text(99, 22, '俯视位置和堆高')}{text(290, 22, '主视图轮廓')}
    {box(64, 37, 72, 72)}{line('M100 37V109 M64 73H136')}
    {text(82, 60, '2')}{text(118, 60, '1')}{text(82, 95, '1')}{text(118, 95, '3')}
    {text(34, 61, '后排')}{text(34, 97, '前排')}
    {arrow(101, 152, 101, 117)}{text(100, 172, '从前往后看')}
    {arrow(155, 77, 223, 77)}{text(187, 60, '取每列最高')}
    {box(253, 71, 30, 60)}{box(283, 41, 30, 90, 'fig-shade')}
    {line('M253 101H313 M283 71h30')}
    {text(269, 155, '2 格')}{text(300, 155, '3 格')}
  </>,
  'physics-lens-zones': <>
    {[52, 132].map(y => <g key={y}>
      {line('M23 '+y+'H362')}
      {line('M192 '+(y-27)+'q-12 27 0 54q12-27 0-54z', 'fig-fill')}
      {point(147, y, 2.8)}{point(237, y, 2.8)}
      {text(147, y+19, 'F')}{text(237, y+19, 'F')}
    </g>)}
    {arrow(72, 52, 72, 34, 'fig-accent')}{arrow(264, 52, 264, 62.8, 'fig-second')}
    {rule('M72 34H192L317 84 M72 34L323 71.65')}
    {text(54, 26, '物距 > f')}{text(317, 31, '实像')}
    {arrow(162, 132, 162, 120, 'fig-accent')}{arrow(102, 132, 102, 96, 'fig-second')}
    {rule('M162 120H192L300 148.8 M162 120L300 175.2')}
    {dash('M102 96L192 120 M102 96L162 120')}
    {text(51, 110, '物距 < f')}{text(84, 86, '虚像')}
  </>,
  'physics-teaching-friction': <>
    {line('M47 123H336')}{dash('M47 131H336')}
    {box(145, 72, 94, 51)}{point(192, 97)}
    {arrow(192, 97, 192, 34)}{arrow(192, 97, 192, 160)}
    {arrow(192, 97, 101, 97, 'fig-second')}{arrow(192, 97, 283, 97)}
    {text(192, 23, '支持力')}{text(192, 180, '重力')}
    {text(90, 83, '滑动摩擦力')}{text(289, 82, '拉力')}
    {arrow(263, 52, 342, 52, 'fig-second')}{text(300, 39, '匀速向右')}
  </>,
  'physics-teaching-buoyancy': <>
    {[0, 121, 242].map((x, i) => {
      const cy = i === 2 ? 63 : 95
      const upward = i === 0 ? 49 : 30
      return <g key={x} transform={'translate('+x+' 0)'}>
        {box(17, 68, 108, 74)}{dash('M17 68H125')}
        {box(51, cy-15, 40, 30, 'fig-shade')}{point(71, cy)}
        {arrow(71, cy, 71, cy-upward)}{arrow(71, cy, 71, cy+30, 'fig-second')}
        {text(42, cy-upward+5, '浮力')}{text(102, cy+29, '重力')}
        {text(71, 167, ['刚释放时上浮', '液体内悬浮', '液面上漂浮'][i])}
      </g>
    })}
  </>,
  'physics-topology': <>
    {text(94, 26, '串联：一条路径')}{text(284, 26, '并联：两条支路')}
    {line('M18 91H56 M82 91H111 M137 91H175')}
    {lamp(69, 91)}{lamp(124, 91)}
    {line('M202 91H225 M225 57V126 M225 57H271 M297 57H340 M225 126H271 M297 126H340 M340 57V126 M340 91H368')}
    {lamp(284, 57)}{lamp(284, 126)}{point(225, 91)}{point(340, 91)}
    {text(225, 154, '节点 P')}{text(340, 154, '节点 Q')}
    {text(94, 154, '依次经过两盏灯')}{text(285, 179, '沿实线追踪支路')}
  </>,
  'chemistry-ion-bookkeeping': <>
    {electronShells(95, true)}{electronShells(288, false)}
    {arrow(154, 72, 229, 72)}{text(192, 54, '少 1 个电子')}
    {text(94, 146, '钠原子：11 个电子')}{text(288, 146, '钠离子：10 个电子')}
    {text(94, 170, '11 − 11 = 0')}{text(288, 170, '11 − 10 = +1')}
  </>,
  'chemistry-atom-tally': <>
    {[52, 91].map(x => <g key={x}>{line('M'+(x-9)+' 30L'+x+' 36L'+(x+9)+' 30')}{oxygen(x, 37)}{hydrogen(x-11, 30)}{hydrogen(x+11, 30)}</g>)}
    {arrow(121, 37, 177, 37)}
    {line('M210 37h13m15 0h13m29 0h15')}
    {hydrogen(209, 37)}{hydrogen(224, 37)}{hydrogen(237, 37)}{hydrogen(252, 37)}
    {oxygen(280, 37)}{oxygen(295, 37)}
    {text(72, 65, '两份 H₂O')}{text(253, 65, '两份 H₂ 和一份 O₂')}
    {dash('M44 85H258V158H44Z')}
    {line('M86 97v42h81V97 M75 146H196')}
    {rule('M89 123H164')}{text(125, 113, '留在容器内')}
    {arrow(168, 106, 300, 106, 'fig-second')}{text(308, 92, '气体离开')}
    {text(150, 179, '虚线内为称量范围')}
  </>,
  'chemistry-solubility-read': <>
    {arrow(62, 135, 343, 135, 'fig-line')}{arrow(62, 135, 62, 24, 'fig-line')}
    {text(119, 22, '每 100 g 水所溶质量 / g')}{text(287, 171, '温度 / ℃')}
    {rule('M62 119Q112 112 152 95T242 75Q288 63 332 35')}
    {dash('M62 75H242V135 M62 55H242')}
    {line('M242 135v6 M57 75h5 M57 55h5')}
    {point(242, 75)}{ring(242, 55, 4)}
    {second('M256 75h9V55h-9')}
    {text(41, 79, '30')}{text(41, 60, '40')}{text(242, 157, '40')}
    {text(294, 96, '饱和上限')}{text(309, 57, '未溶 10 g')}
  </>,
  'chemistry-teaching-neutralization': <>
    {text(95, 29, '离子怎样变化')}{text(280, 29, '向碱溶液加酸')}
    {box(21, 44, 147, 45)}{text(95, 72, 'H⁺ + OH⁻ → H₂O')}
    {box(21, 109, 147, 43, 'fig-shade')}{text(95, 135, 'Na⁺、Cl⁻ 留在液相')}
    {arrow(214, 145, 356, 145, 'fig-line')}{arrow(214, 145, 214, 48, 'fig-line')}
    {dash('M214 96H350 M282 96V145')}{text(198, 101, '7')}{text(200, 47, 'pH')}
    {rule('M217 57C255 57 272 64 282 96S302 128 350 131')}{point(282, 96)}
    {text(243, 81, '碱过量')}{text(326, 110, '酸过量')}{text(288, 172, '累计加酸量 / mL')}
  </>,
}
