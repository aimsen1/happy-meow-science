import { useState } from 'react'
import { Slider } from './Controls'
import { LabLog, LabReadings } from './MeasurementLab'
import { FormulaText } from '../FormulaText'

export type SoluteId = 'kno3' | 'nacl' | 'caoh2'

interface SoluteCurve {
  id: SoluteId
  label: string
  formula: string
  points: readonly [number, number][]
  trend: string
}

const curves: Record<SoluteId, SoluteCurve> = {
  kno3: {
    id: 'kno3',
    label: '硝酸钾（KNO₃ · 陡升型）',
    formula: 'KNO₃',
    points: [[0, 13.3], [20, 31.6], [40, 63.9], [60, 110], [80, 169]],
    trend: '溶解度随温度升高显著增大，适合降温结晶提纯。',
  },
  nacl: {
    id: 'nacl',
    label: '氯化钠（NaCl · 缓升型）',
    formula: 'NaCl',
    points: [[0, 35.7], [20, 36.0], [40, 36.6], [60, 37.3], [80, 38.4]],
    trend: '溶解度受温度变化影响很小，适合蒸发结晶。',
  },
  caoh2: {
    id: 'caoh2',
    label: '熟石灰（Ca(OH)₂ · 下降型）',
    formula: 'Ca(OH)₂',
    points: [[0, 0.185], [20, 0.165], [40, 0.141], [60, 0.116], [80, 0.094]],
    trend: '溶解度随温度升高反而减小，饱和石灰水升温会变浑浊。',
  },
}

export function solubilityAt(solute: SoluteId, tempC: number): number {
  const pts = curves[solute].points
  if (tempC <= pts[0][0]) return pts[0][1]
  for (let i = 0; i < pts.length - 1; i++) {
    const [t1, s1] = pts[i]
    const [t2, s2] = pts[i + 1]
    if (tempC <= t2) {
      const ratio = (tempC - t1) / (t2 - t1)
      return Number((s1 + ratio * (s2 - s1)).toFixed(solute === 'caoh2' ? 3 : 1))
    }
  }
  return pts[pts.length - 1][1]
}

export interface SolutionMetrics {
  solubility: number
  dissolved: number
  undissolved: number
  status: '不饱和溶液' | '恰好饱和' | '饱和溶液（有未溶晶体）'
  massPercent: number
}

export function solutionState(solute: SoluteId, tempC: number, addedG: number): SolutionMetrics {
  const s = solubilityAt(solute, tempC)
  const digits = solute === 'caoh2' ? 3 : 1
  const added = Number(addedG.toFixed(digits))
  const dissolved = Math.min(added, s)
  const undissolved = Math.max(0, Number((added - s).toFixed(digits)))
  const status: SolutionMetrics['status'] =
    added === s ? '恰好饱和' : added < s ? '不饱和溶液' : '饱和溶液（有未溶晶体）'
  const massPercent = Number(((dissolved / (100 + dissolved)) * 100).toFixed(solute === 'caoh2' ? 3 : 1))
  return { solubility: s, dissolved: Number(dissolved.toFixed(solute === 'caoh2' ? 3 : 1)), undissolved, status, massPercent }
}

const plotLeft = 46
const plotRight = 256
const plotTop = 28
const plotBottom = 210

function toPlot(tempC: number, s: number, maxS: number) {
  return {
    x: plotLeft + (tempC / 80) * (plotRight - plotLeft),
    y: plotBottom - (Math.min(s, maxS) / maxS) * (plotBottom - plotTop),
  }
}

export function SolubilityLab() {
  const [solute, setSolute] = useState<SoluteId>('kno3')
  const [temp, setTemp] = useState(60)
  const [added, setAdded] = useState(80)
  const [log, setLog] = useState<string[][]>([])
  const [notice, setNotice] = useState('')

  const spec = curves[solute]
  const maxS = solute === 'caoh2' ? 0.24 : 180
  const maxAdded = solute === 'caoh2' ? 0.24 : 180
  const digits = solute === 'caoh2' ? 3 : 1
  const fmt = (value:number) => value.toFixed(digits)
  const safeAdded = Math.min(added, maxAdded)
  const metrics = solutionState(solute, temp, safeAdded)

  const curvePath = (id: SoluteId) =>
    curves[id].points.map(([t, s], i) => {
      const p = toPlot(t, s, maxS)
      return `${i === 0 ? 'M' : 'L'}${p.x.toFixed(1)} ${p.y.toFixed(1)}`
    }).join(' ')

  const statePt = toPlot(temp, safeAdded, maxS)
  const yTicks = solute === 'caoh2' ? [0, 0.06, 0.12, 0.18, 0.24] : [0, 45, 90, 135, 180]
  const crystalHeight = metrics.undissolved > 0 ? Math.min(34, Math.max(6, (metrics.undissolved / maxS) * 44)) : 0

  function switchSolute(next: SoluteId) {
    setNotice('')
    setSolute(next)
    if (next === 'caoh2') {
      setTemp(20)
      setAdded(0.16)
    } else if (next === 'nacl') {
      setTemp(40)
      setAdded(36)
    } else {
      setTemp(60)
      setAdded(80)
    }
  }

  function record() {
    const row = [spec.formula, temp + ' ℃', fmt(safeAdded) + ' g', fmt(metrics.solubility) + ' g', fmt(metrics.dissolved) + ' g', fmt(metrics.undissolved) + ' g', metrics.status, fmt(metrics.massPercent) + '%']
    if (log.some(item => item[0] === row[0] && item[1] === row[1] && item[2] === row[2])) {
      setNotice('当前条件已记录，可改变温度或加料量再比较。')
      return
    }
    setLog(rows => [row, ...rows].slice(0, 8))
    setNotice(`已记录 ${spec.formula} 在 ${temp} ℃ 下的溶解状态。`)
  }

  return <div className="measurement-lab">
    <div className="measurement-layout">
      <svg className="measurement-scene" viewBox="0 0 430 264" role="img" aria-label="溶解度曲线与烧杯中未溶晶体联动示意图">
        {/* Left: Solubility curve */}
        {yTicks.map(v => {
          const p = toPlot(0, v, maxS)
          return (
            <g key={v}>
              <line x1={plotLeft} y1={p.y} x2={plotRight} y2={p.y} className="chart-grid" />
              <text className="scale-label" x={plotLeft - 6} y={p.y + 4} textAnchor="end">{v}</text>
            </g>
          )
        })}
        {[0, 20, 40, 60, 80].map(t => {
          const p = toPlot(t, 0, maxS)
          return (
            <g key={t}>
              <line x1={p.x} y1={plotTop} x2={p.x} y2={plotBottom} className="chart-grid" />
              <text className="scale-label" x={p.x} y={plotBottom + 16} textAnchor="middle">{t}</text>
            </g>
          )
        })}
        <line x1={plotLeft} y1={plotBottom} x2={plotRight + 6} y2={plotBottom} stroke="var(--instrument-edge)" strokeWidth="1.6" />
        <line x1={plotLeft} y1={plotBottom} x2={plotLeft} y2={plotTop - 6} stroke="var(--instrument-edge)" strokeWidth="1.6" />
        <text className="scale-label" x={plotLeft + 4} y="18">溶解度 / g</text>
        <text className="scale-label" x={plotRight} y={plotBottom + 32} textAnchor="end">温度 / ℃</text>

        {/* Reference curves when not caoh2 */}
        {solute !== 'caoh2' && (
          <path
            d={curvePath(solute === 'kno3' ? 'nacl' : 'kno3')}
            fill="none"
            stroke="var(--instrument-edge)"
            strokeOpacity="0.45"
            strokeDasharray="5 4"
            strokeWidth="1.8"
          />
        )}
        <path d={curvePath(solute)} fill="none" stroke="var(--instrument-blue)" strokeWidth="2.8" />
        <line x1={statePt.x} y1={plotBottom} x2={statePt.x} y2={statePt.y} className="measurement-dash" />
        <line x1={plotLeft} y1={statePt.y} x2={statePt.x} y2={statePt.y} className="measurement-dash" />
        <circle cx={statePt.x} cy={statePt.y} r="6" fill="var(--instrument-hot)" stroke="#fff" strokeWidth="2" />

        {/* Right: Beaker (100 g water) */}
        <path d="M294 76 V206 Q294 214 302 214 H396 Q404 214 404 206 V76" className="instrument-glass" />
        <rect x="296" y="118" width="106" height="94" rx="4" fill="var(--instrument-water)" fillOpacity="0.58" />
        {crystalHeight > 0 && (
          <path
            d={`M302 212 Q349 ${212 - crystalHeight * 1.4} 396 212 Z`}
            fill="var(--instrument-hot)"
            fillOpacity="0.82"
          />
        )}
        <text className="scale-label" x="349" y="64" textAnchor="middle">100 g 水烧杯</text>
        <text className="scale-label" x="349" y="154" textAnchor="middle">{metrics.status === '不饱和溶液' ? '全部溶解' : metrics.undissolved > 0 ? `未溶 ${fmt(metrics.undissolved)} g` : '恰好饱和'}</text>
        <text className="instrument-label" x="349" y="246">{spec.formula} · {temp} ℃</text>
      </svg>

      <div className="measurement-controls">
        <label className="measurement-label">选择溶质 <select value={solute} onChange={e => switchSolute(e.target.value as SoluteId)}>
          {Object.values(curves).map(item => <option key={item.id} value={item.id}>{item.label}</option>)}
        </select></label>
        <Slider label="溶液温度" value={temp} min={0} max={80} step={2} unit="℃" change={v=>{setTemp(v);setNotice('')}} />
        <Slider
          label="加入溶质（100 g 水中）"
          value={safeAdded}
          min={0}
          max={maxAdded}
          step={solute === 'caoh2' ? 0.001 : 0.1}
          digits={digits}
          unit="g"
          change={v=>{setAdded(v);setNotice('')}}
        />
        <div className="volume-actions measurement-toolbar">
          <button className="btn-outline" onClick={()=>{setTemp(20);setNotice('')}}>降温至 20 ℃</button>
          <button className="btn-outline" onClick={()=>{setTemp(60);setNotice('')}}>升温至 60 ℃</button>
          <button className="btn-outline" onClick={()=>{setAdded(metrics.solubility);setNotice('')}}>调至恰好饱和</button>
          <button className="btn-fill" onClick={record}>记录一组读数</button>
          <button className="btn-outline" disabled={!log.length} onClick={() => { setLog([]); setNotice('已清空记录。') }}>清空记录</button>
        </div>
        <p className="measurement-status" role="status">{notice || spec.trend}</p>
      </div>
    </div>

    <LabReadings entries={[
      [`${temp} ℃ 时溶解度`, fmt(metrics.solubility) + ' g / 100 g 水'],
      ['溶液状态', metrics.status],
      ['溶质质量分数', fmt(metrics.massPercent) + '%（已溶 ' + fmt(metrics.dissolved) + ' g）'],
    ]} />
    <LabLog id="solubility-lab" caption="最近 8 组溶解度与析晶对照" headers={['溶质', '温度', '加入量', '溶解度', '已溶质量', '未溶质量', '状态', '质量分数']} rows={log} />
    <p className="problem-lab-note">先调至恰好饱和，保持加入量不变，再分别升温、降温。比较硝酸钾和熟石灰，哪一种升温后会析出固体？</p>
    <p className="problem-lab-note"><FormulaText>{'曲线按样点线性插值，数值按显示精度判断。橙点表示加入量，蓝线表示溶解度。橙点在蓝线上方时，达到平衡后仍有固体剩余。计算溶质质量分数时只计入实际溶解的溶质质量 $m$：$w=\\frac{m}{100+m}\\times 100\\%$。'}</FormulaText></p>
  </div>
}
