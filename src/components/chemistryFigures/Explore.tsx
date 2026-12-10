
import type { ReactNode } from 'react'
import { arrow, atom, box, ink, text } from './shared'

const moleculePositions = [[53,67],[122,77],[70,117],[132,111]]
export const exploreFigures: Record<string, ReactNode> = {
  'explore-equal-volumes': <>
    {text(192,25,'温度、压强和体积均相同')}
    {[0,188].map((offset,i)=><g key={offset} transform={'translate('+offset+' 0)'}>
      {box(24,39,145,102)}
      {moleculePositions.map(([x,y])=><g key={x}>{ink('M'+(x-8)+' '+y+'h16')}
        {atom(x-8,y,6,i?'red':'water')}{atom(x+8,y,6,i?'red':'water')}</g>)}
      {text(96,163,i?'氧气 · 4 个示意分子':'氢气 · 4 个示意分子')}
    </g>)}
  </>,
  'explore-battery-paths': <>
    {box(42,76,300,63)}{box(49,80,54,55,'fig-shade')}{box(281,80,54,55,'fig-shade')}
    {ink('M75 80V48H308V80')}{arrow(141,48,247,48,'fig-second')}
    {text(194,31,'电子走外部电路（放电）')}
    {arrow(120,110,263,110)}{atom(180,110,12,'blue','Li⁺')}
    {text(75,162,'负极')}{text(308,162,'正极')}{text(192,132,'锂离子走内部')}
  </>,
}
