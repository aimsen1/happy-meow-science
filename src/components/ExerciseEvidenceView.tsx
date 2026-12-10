import { useState } from 'react'
import { Maximize2 } from 'lucide-react'
import type { ExerciseEvidence } from '../types/curriculum'
import { Dialog } from './Dialog'
import { FormulaText } from './FormulaText'

function Plot({ evidence }: { evidence: Extract<ExerciseEvidence,{kind:'plot'}> }) {
  const { x, y, xTicks, yTicks, series, axes, showPoints = true } = evidence
  const px = (value: number) => 59 + (value-xTicks[0])/(xTicks.at(-1)!-xTicks[0])*311
  const py = (value: number) => 187 - (value-yTicks[0])/(yTicks.at(-1)!-yTicks[0])*136
  return <>
    <ul className="evidence-legend" aria-label="图例">
      {series.map(({ label }) => <li key={label}>{label}</li>)}
    </ul>
    <svg viewBox="0 0 430 243" role="img" aria-label={evidence.caption}>
      <path d="M59 42v145h320" className={axes==='cartesian'?'fig-dash':undefined}/>
      <text x="71" y="24">{y}</text><text x="345" y="232">{x}</text>
      {yTicks.map(n=><g key={n}><path className="fig-dash" d={'M59 '+py(n)+'H370'}/><text x="35" y={py(n)+5}>{n}</text></g>)}
      {xTicks.map(n=><g key={n}><path d={'M'+px(n)+' 187v5'}/><text x={px(n)} y="210">{n}</text></g>)}
      {axes==='cartesian'&&<path d={'M'+px(0)+' 42v145M59 '+py(0)+'H379'} strokeWidth="2.3"/>}
      {series.map(({label,points},i)=><g key={label} className={i===0?'fig-accent':'fig-second'}>
        <polyline strokeWidth="3" strokeDasharray={i===0?undefined:'7 4'} points={points.map(([a,b])=>px(a)+','+py(b)).join(' ')}/>
        {showPoints && points.map(([a,b],j)=><circle key={j} cx={px(a)} cy={py(b)} r="3.5" className="fig-open"/>)}
      </g>)}
    </svg>
    <details className="evidence-series"><summary>展开图中数据</summary>
      {series.map(s=><p key={s.label}>{s.label}（{x}，{y}） {s.points.map(([x,y])=>'('+x+'，'+y+')').join('、')}</p>)}
    </details>
  </>
}

function Bars({ evidence }: { evidence: Extract<ExerciseEvidence,{kind:'bars'}> }) {
  const { ticks,bars,unit,touching } = evidence
  const column = 320/bars.length
  const gap = touching ? 0 : column*.2
  const y = (value: number) => 154-value/ticks.at(-1)!*112
  return <>
    <svg viewBox="0 0 420 196" role="img" aria-label={evidence.caption}>
      <path d="M58 32v122h332"/>
      <text x="58" y="20">{unit}</text>
      {ticks.map(tick=><g key={tick}>
        <path d={'M58 '+y(tick)+'H379'} className="fig-dash"/>
        <text x="36" y={y(tick)+4}>{tick}</text>
      </g>)}
      {bars.map(([name,value],i)=><g key={name}>
        <rect x={59+i*column+gap/2} y={y(value)} width={column-gap} height={154-y(value)}
          className={i%2?'fig-shade':'fig-fill'}/>
        <text x={59+(i+.5)*column} y="179">{name}</text>
      </g>)}
    </svg>
    <details className="evidence-series"><summary>展开图中数据</summary>
      <p>{bars.map(([name,value])=>name+'：'+value).join('；')}</p>
    </details>
  </>
}

function Diagram({ evidence }: { evidence: Extract<ExerciseEvidence,{kind:'diagram'}> }) {
  return <svg viewBox="0 0 384 184" role="img" aria-label={evidence.caption}>
    {evidence.marks.map((mark,i)=>{
      if(mark.type==='text') return <text key={i} x={mark.x} y={mark.y}>{mark.label}</text>
      const className = mark.tone && 'fig-'+mark.tone
      return mark.type==='circle'
        ? <circle key={i} cx={mark.x} cy={mark.y} r={mark.r} className={className}/>
        : <path key={i} d={mark.d} className={className}/>
    })}
  </svg>
}

function Ruler({ evidence }: { evidence: Extract<ExerciseEvidence,{kind:'ruler'}> }) {
  const { start, end, majorFrom, majorTo } = evidence
  const x = (value: number) => 33+(value-majorFrom)*344/(majorTo-majorFrom)
  return <svg viewBox="0 0 410 161" role="img" aria-label={evidence.caption}>
    <rect x="24" y="67" width="362" height="60" rx="3" className="fig-fill"/>
    <rect x={x(start)} y="37" width={x(end)-x(start)} height="20" rx="2" className="fig-shade"/>
    {[start,end].map((value,i)=><g key={value}><path className="fig-dash" d={'M'+x(value)+' 57v33'}/><text x={x(value)} y="29">{i===0?'A':'B'}</text></g>)}
    {Array.from({length:(majorTo-majorFrom)*10+1},(_,i)=>{
      const at = x(majorFrom+i/10)
      return <g key={i}><path d={'M'+at+' 67v'+(i%10===0?20:i%5===0?14:8)}/>{i%10===0&&<text x={at} y="112">{majorFrom+i/10}</text>}</g>
    })}
    <text x="371" y="150">cm</text>
  </svg>
}

export function ExerciseEvidenceView({ evidence, example = false }: { evidence: ExerciseEvidence; example?: boolean }) {
  const [zoomed,setZoomed] = useState(false)
  if (evidence.kind==='table') return <div className="exercise-table" tabIndex={0} role="region" aria-label={evidence.caption}>
    <table>
      <caption><FormulaText>{evidence.caption}</FormulaText></caption>
      <thead><tr>{evidence.headers.map(label=><th scope="col" key={label}><FormulaText>{label}</FormulaText></th>)}</tr></thead>
      <tbody>{evidence.rows.map((row,i)=><tr key={i}>{row.map((cell,j)=><td key={j}><FormulaText>{cell}</FormulaText></td>)}</tr>)}</tbody>
    </table>
  </div>
  const drawing = evidence.kind==='plot'?<Plot evidence={evidence}/>
    : evidence.kind==='bars'?<Bars evidence={evidence}/>
    : evidence.kind==='diagram'?<Diagram evidence={evidence}/>
    : <Ruler evidence={evidence}/>
  const caption = <figcaption><FormulaText>{evidence.caption}</FormulaText></figcaption>
  return <>
    <figure className="math-figure practice-diagram">
      {drawing}{caption}
      <button className="figure-zoom text-link" onClick={()=>setZoomed(true)}><Maximize2 size={15} aria-hidden="true"/>{example ? '放大例题图' : '放大题图'}</button>
    </figure>
    {zoomed&&<Dialog title={example ? '跟做图解例题' : '读图题'} close={()=>setZoomed(false)}>
      <figure className="math-figure">
        <div className="figure-zoom-view" role="region" aria-label="放大后的题图，可横向滚动" tabIndex={0}>{drawing}</div>
        {caption}
      </figure>
    </Dialog>}
  </>
}
