import { useState, type PointerEvent } from 'react'
import { clamp, fmt, pointerPosition, Slider } from './Controls'
import { LabLog, LabReadings } from './MeasurementLab'
import { FormulaText } from '../FormulaText'

export interface HyperbolaMetrics {
  y: number
  rectArea: number
  triArea: number
  quadrant: string
}

export function hyperbolaMetrics(k: number, x: number): HyperbolaMetrics {
  const safeX = Math.abs(x) < 0.25 ? (x < 0 ? -0.25 : 0.25) : x
  const y = k / safeX
  const rectArea = Math.abs(k)
  const triArea = rectArea / 2
  const quadrant = safeX > 0
    ? (y > 0 ? '第一象限' : '第四象限')
    : (y > 0 ? '第二象限' : '第三象限')
  return { y, rectArea, triArea, quadrant }
}

const kChoices = [-8, -6, -4, -2, 2, 4, 6, 8] as const
const ox = 215
const oy = 132
const unit = 19

function toSvg(x: number, y: number) {
  return { x: ox + x * unit, y: oy - y * unit }
}

function branchPath(k: number, positive: boolean) {
  const pts: string[] = []
  const step = 0.15
  const start = positive ? 0.35 : -6
  const end = positive ? 6 : -0.35
  for (let x = start; x <= end + 1e-6; x += step) {
    const y = k / x
    if (Math.abs(y) > 6.2) continue
    const p = toSvg(x, y)
    pts.push(`${pts.length === 0 ? 'M' : 'L'}${p.x.toFixed(1)} ${p.y.toFixed(1)}`)
  }
  return pts.join(' ')
}

export function InverseProportionLab() {
  const [k, setK] = useState<number>(6)
  const [xVal, setXVal] = useState<number>(2)
  const [log, setLog] = useState<string[][]>([])
  const [notice, setNotice] = useState('')

  const safeX = Math.abs(xVal) < 0.5 ? (xVal < 0 ? -0.5 : 0.5) : xVal
  const metrics = hyperbolaMetrics(k, safeX)
  const clampedY = clamp(metrics.y, -6, 6)
  const P = toSvg(safeX, clampedY)
  const Mx = toSvg(safeX, 0)
  const Ny = toSvg(0, clampedY)

  function dragCurve(event: PointerEvent<SVGSVGElement>) {
    const pt = pointerPosition(event)
    let nx = Math.round(((pt.x - ox) / unit) * 4) / 4
    if (Math.abs(nx) < 0.5) nx = nx < 0 ? -0.5 : 0.5
    nx = clamp(nx, -6, 6)
    if (Math.abs(k / nx) > 6) {
      nx = Math.sign(nx) * Math.max(0.5, Math.ceil((Math.abs(k) / 6) * 4) / 4)
    }
    setXVal(nx)
  }

  function record() {
    const row = [String(k), fmt(safeX), fmt(metrics.y), fmt(metrics.rectArea), fmt(metrics.triArea)]
    if (log.some(item => item[0] === row[0] && item[1] === row[1])) {
      setNotice('该点坐标已记录，请移动点 P 到新位置再对比面积。')
      return
    }
    setLog(rows => [row, ...rows].slice(0, 8))
    setNotice(`已记录 P(${fmt(safeX)}, ${fmt(metrics.y)})，矩形面积恒为 ${fmt(metrics.rectArea)}。`)
  }

  return <div className="measurement-lab">
    <div className="measurement-layout">
      <svg
        className="measurement-scene"
        viewBox="0 0 430 264"
        role="img"
        aria-label="反比例函数图象与动点围成矩形、三角形面积不变性示意图"
        onPointerDown={e => { e.currentTarget.setPointerCapture?.(e.pointerId); dragCurve(e) }}
        onPointerMove={e => { if (e.currentTarget.hasPointerCapture?.(e.pointerId)) dragCurve(e) }}
      >
        {[-6, -4, -2, 2, 4, 6].map(n => (
          <g key={n}>
            <line x1={ox + n * unit} y1="16" x2={ox + n * unit} y2="248" stroke="currentColor" strokeOpacity="0.08" />
            <line x1="95" y1={oy - n * unit} x2="335" y2={oy - n * unit} stroke="currentColor" strokeOpacity="0.08" />
          </g>
        ))}
        <line x1="90" y1={oy} x2="344" y2={oy} stroke="currentColor" strokeOpacity="0.5" strokeWidth="1.4" />
        <line x1={ox} y1="14" x2={ox} y2="250" stroke="currentColor" strokeOpacity="0.5" strokeWidth="1.4" />
        <text className="scale-label" x="346" y={oy + 4}>x</text>
        <text className="scale-label" x={ox + 6} y="22">y</text>
        <text className="scale-label" x={ox - 12} y={oy + 14}>O</text>

        <rect
          x={Math.min(ox, P.x)}
          y={Math.min(oy, P.y)}
          width={Math.abs(P.x - ox)}
          height={Math.abs(P.y - oy)}
          fill="var(--instrument-blue)"
          fillOpacity="0.18"
          stroke="var(--instrument-blue)"
          strokeDasharray="4 3"
          strokeWidth="1.5"
        />
        <polygon
          points={`${ox},${oy} ${Mx.x},${Mx.y} ${P.x},${P.y}`}
          fill="var(--instrument-hot)"
          fillOpacity="0.25"
          stroke="var(--instrument-hot)"
          strokeWidth="1.6"
        />
        <path d={branchPath(k, true)} fill="none" stroke="var(--instrument-blue)" strokeWidth="2.5" />
        <path d={branchPath(k, false)} fill="none" stroke="var(--instrument-blue)" strokeWidth="2.5" />

        <circle cx={P.x} cy={P.y} r="6.5" fill="var(--instrument-hot)" stroke="#fff" strokeWidth="2" style={{ cursor: 'grab' }} />
        <text className="scale-label" x={P.x + (safeX > 0 ? 8 : -54)} y={P.y + (metrics.y > 0 ? -8 : 16)}>
          P({fmt(safeX)}, {fmt(metrics.y)})
        </text>
        <text className="scale-label" x={Mx.x - 4} y={oy + (metrics.y > 0 ? 14 : -6)}>M</text>
        <text className="scale-label" x={ox + (safeX > 0 ? -14 : 8)} y={Ny.y + 4}>N</text>
      </svg>
      <div className="measurement-controls">
        <label className="measurement-label">比例系数 k <select value={k} onChange={e => setK(Number(e.target.value))}>
          {kChoices.map(v => <option key={v} value={v}>k = {v}（y = {v}/x）</option>)}
        </select></label>
        <Slider label="动点横坐标 x" value={safeX} min={-6} max={6} step={0.25} change={v => setXVal(Math.abs(v) < 0.5 ? (v < 0 ? -0.5 : 0.5) : v)} />
        <div className="volume-actions measurement-toolbar">
          <button className="btn-fill" onClick={record}>记录一组读数</button>
          <button className="btn-outline" disabled={!log.length} onClick={() => { setLog([]); setNotice('已清空记录。') }}>清空记录</button>
        </div>
        <p className="measurement-status" role="status">{notice}</p>
      </div>
    </div>
    <LabReadings entries={[
      ['点 P 坐标', `(${fmt(safeX)}, ${fmt(metrics.y)}) · ${metrics.quadrant}`],
      ['矩形 OMPN 面积 |k|', fmt(metrics.rectArea)],
      ['直角三角形 OPM 面积 ½|k|', fmt(metrics.triArea)],
    ]} />
    <LabLog id="inverse-proportion-lab" caption="最近 8 组双曲线动点面积对照" headers={['k', 'x', 'y', '矩形面积 |xy|', '三角形面积']} rows={log} />
    <p className="problem-lab-note"><FormulaText>{'拖动坐标平面上的动点 $P$ 或切换系数 $k$ 的正负号：无论 $P$ 移到分支的哪个位置，矩形 $OMPN$ 的面积恒等于 $|x|\\cdot|y|=|k|$，直角三角形 $OPM$ 的面积恒等于 $\\frac{1}{2}|k|$。'}</FormulaText></p>
  </div>
}
