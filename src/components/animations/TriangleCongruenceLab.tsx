import { useState } from 'react'
import { fmt, Slider } from './Controls'
import { LabLog, LabReadings } from './MeasurementLab'
import { FormulaText } from '../FormulaText'

export type CongruenceMode = 'SSA' | 'SAS' | 'SSS' | 'ASA'

export interface SsaResult {
  count: 0 | 1 | 2
  bases: number[]
  altitude: number
  verdict: string
}

export function ssaSolutions(sideB: number, sideA: number, angleADeg: number): SsaResult {
  const rad = (angleADeg * Math.PI) / 180
  const altitude = sideB * Math.sin(rad)
  const proj = sideB * Math.cos(rad)
  const eps = 1e-6
  if (sideA + eps < altitude) {
    return { count: 0, bases: [], altitude, verdict: '无法构成三角形（对边小于高）' }
  }
  if (Math.abs(sideA - altitude) <= 0.05) {
    return { count: 1, bases: [proj], altitude, verdict: '唯一确定（刚好成直角，即 HL）' }
  }
  const delta = Math.sqrt(Math.max(0, sideA * sideA - altitude * altitude))
  const candidates = [proj + delta, proj - delta].filter(v => v > 0.15)
  if (candidates.length >= 2) {
    return { count: 2, bases: candidates, altitude, verdict: '存在 2 个不全等三角形（SSA 不能判定全等）' }
  }
  return { count: 1, bases: candidates.slice(0, 1), altitude, verdict: '此参数下仅 1 个交点（对边 ≥ 邻边）' }
}

const modes: { id: CongruenceMode; label: string }[] = [
  { id: 'SSA', label: 'SSA（边边角 · 反例）' },
  { id: 'SAS', label: 'SAS（两边及夹角）' },
  { id: 'SSS', label: 'SSS（三边）' },
  { id: 'ASA', label: 'ASA（两角及夹边）' },
]

export function TriangleCongruenceLab() {
  const [mode, setMode] = useState<CongruenceMode>('SSA')
  const [side1, setSide1] = useState(6)
  const [side2, setSide2] = useState(4)
  const [side3, setSide3] = useState(7)
  const [angle1, setAngle1] = useState(32)
  const [angle2, setAngle2] = useState(55)
  const [log, setLog] = useState<string[][]>([])
  const [notice, setNotice] = useState('')

  const originX = 56
  const originY = 216
  const scale = 28

  let count = 0
  let verdict = ''
  let conditionText = ''
  let triangles: { ax: number; ay: number; bx: number; by: number; cx: number; cy: number; label: string }[] = []
  let arcCenter: { x: number; y: number; r: number } | null = null

  if (mode === 'SSA') {
    const rad = (angle1 * Math.PI) / 180
    const bx = originX + side1 * Math.cos(rad) * scale
    const by = originY - side1 * Math.sin(rad) * scale
    const res = ssaSolutions(side1, side2, angle1)
    count = res.count
    verdict = res.verdict
    conditionText = `AB=${fmt(side1)}, BC=${fmt(side2)}, ∠A=${angle1}°`
    arcCenter = { x: bx, y: by, r: side2 * scale }
    triangles = res.bases.map((base, idx) => ({
      ax: originX, ay: originY, bx, by,
      cx: originX + base * scale, cy: originY,
      label: idx === 0 ? 'C₁' : 'C₂',
    }))
  } else if (mode === 'SAS') {
    const rad = (angle1 * Math.PI) / 180
    const cx = originX + side2 * scale
    const bx = originX + side1 * Math.cos(rad) * scale
    const by = originY - side1 * Math.sin(rad) * scale
    count = 1
    verdict = '唯一确定（SAS 判定全等成立）'
    conditionText = `AB=${fmt(side1)}, AC=${fmt(side2)}, 夹角 ∠A=${angle1}°`
    triangles = [{ ax: originX, ay: originY, bx, by, cx, cy: originY, label: 'C' }]
  } else if (mode === 'SSS') {
    const valid = side1 + side2 > side3 && side1 + side3 > side2 && side2 + side3 > side1
    conditionText = `a=${fmt(side1)}, b=${fmt(side2)}, c=${fmt(side3)}`
    if (valid) {
      const cosA = (side3 * side3 + side1 * side1 - side2 * side2) / (2 * side3 * side1)
      const sinA = Math.sqrt(Math.max(0, 1 - cosA * cosA))
      count = 1
      verdict = '唯一确定（SSS 判定全等成立）'
      triangles = [{
        ax: originX, ay: originY,
        bx: originX + side1 * cosA * scale, by: originY - side1 * sinA * scale,
        cx: originX + side3 * scale, cy: originY,
        label: 'C',
      }]
    } else {
      count = 0
      verdict = '不满足两边之和大于第三边'
    }
  } else {
    const sum = angle1 + angle2
    conditionText = `∠A=${angle1}°, ∠C=${angle2}°, 夹边 AC=${fmt(side1)}`
    if (sum < 175) {
      const rA = (angle1 * Math.PI) / 180
      const rC = (angle2 * Math.PI) / 180
      const rB = Math.PI - rA - rC
      const ab = (side1 * Math.sin(rC)) / Math.sin(rB)
      count = 1
      verdict = '唯一确定（ASA 判定全等成立）'
      triangles = [{
        ax: originX, ay: originY,
        bx: originX + ab * Math.cos(rA) * scale, by: originY - ab * Math.sin(rA) * scale,
        cx: originX + side1 * scale, cy: originY,
        label: 'C',
      }]
    } else {
      count = 0
      verdict = '两内角之和需小于 180°'
    }
  }

  function record() {
    const row = [mode, conditionText, count + ' 个', verdict]
    if (log.some(item => item[0] === row[0] && item[1] === row[1])) {
      setNotice('当前条件已记录，可切换判定模式或调节参数再对比。')
      return
    }
    setLog(rows => [row, ...rows].slice(0, 8))
    setNotice('已记录 ' + mode + ' 组合：可构成 ' + count + ' 个三角形。')
  }

  return <div className="measurement-lab">
    <div className="measurement-layout">
      <svg className="measurement-scene" viewBox="0 0 430 260" role="img" aria-label="三角形全等判定示意图，支持展示 SSA 双解反例与 SSS、SAS、ASA 唯一解">
        <line x1="28" y1={originY} x2="404" y2={originY} stroke="currentColor" strokeOpacity="0.25" strokeDasharray="5 4" />
        {arcCenter && <circle cx={arcCenter.x} cy={arcCenter.y} r={arcCenter.r} fill="none" stroke="var(--accent)" strokeOpacity="0.45" strokeDasharray="5 4" strokeWidth="1.6" />}
        {triangles.map((t, index) => (
          <g key={t.label}>
            <polygon
              points={`${t.ax},${t.ay} ${t.bx},${t.by} ${t.cx},${t.cy}`}
              fill={index === 0 ? 'var(--accent)' : '#e67e22'}
              fillOpacity={index === 0 ? 0.14 : 0.18}
              stroke={index === 0 ? 'var(--accent)' : '#e67e22'}
              strokeWidth="2.4"
            />
            <circle cx={t.cx} cy={t.cy} r="4.2" fill={index === 0 ? 'var(--accent)' : '#e67e22'} />
            <text className="scale-label" x={t.cx - 4} y={t.cy + 18}>{t.label}</text>
          </g>
        ))}
        {triangles.length > 0 && <>
          <circle cx={triangles[0].ax} cy={triangles[0].ay} r="4" fill="currentColor" />
          <circle cx={triangles[0].bx} cy={triangles[0].by} r="4" fill="currentColor" />
          <text className="scale-label" x={triangles[0].ax - 14} y={triangles[0].ay + 16}>A</text>
          <text className="scale-label" x={triangles[0].bx - 6} y={triangles[0].by - 10}>B</text>
        </>}
        {triangles.length === 0 && mode === 'SSA' && arcCenter && <>
          <line x1={originX} y1={originY} x2={arcCenter.x} y2={arcCenter.y} stroke="currentColor" strokeWidth="2.2" />
          <circle cx={originX} cy={originY} r="4" fill="currentColor" />
          <circle cx={arcCenter.x} cy={arcCenter.y} r="4" fill="currentColor" />
          <text className="scale-label" x={originX - 14} y={originY + 16}>A</text>
          <text className="scale-label" x={arcCenter.x - 6} y={arcCenter.y - 10}>B</text>
        </>}
        <text className="instrument-label" x="215" y="246">{verdict}</text>
      </svg>
      <div className="measurement-controls">
        <label className="measurement-label">判定条件模式 <select value={mode} onChange={e => setMode(e.target.value as CongruenceMode)}>
          {modes.map(m => <option key={m.id} value={m.id}>{m.label}</option>)}
        </select></label>
        <Slider label={mode === 'ASA' ? '夹边 AC' : '边 AB'} value={side1} min={3} max={8} step={0.5} unit="cm" change={setSide1} />
        {(mode === 'SSA' || mode === 'SAS' || mode === 'SSS') && (
          <Slider label={mode === 'SSA' ? '对边 BC' : mode === 'SAS' ? '邻边 AC' : '边 BC'} value={side2} min={2} max={8} step={0.5} unit="cm" change={setSide2} />
        )}
        {mode === 'SSS' && <Slider label="第三边 AC" value={side3} min={3} max={10} step={0.5} unit="cm" change={setSide3} />}
        {mode !== 'SSS' && <Slider label="角 ∠A" value={angle1} min={15} max={80} step={1} unit="°" change={setAngle1} />}
        {mode === 'ASA' && <Slider label="角 ∠C" value={angle2} min={15} max={85} step={1} unit="°" change={setAngle2} />}
        <div className="volume-actions measurement-toolbar">
          <button className="btn-fill" onClick={record}>记录当前组合</button>
          <button className="btn-outline" disabled={!log.length} onClick={() => { setLog([]); setNotice('已清空记录。') }}>清空记录</button>
        </div>
        <p className="measurement-status" role="status">{notice}</p>
      </div>
    </div>
    <LabReadings entries={[
      ['当前模式', mode],
      ['可构成三角形个数', count + ' 个'],
      ['判定结论', verdict],
    ]} />
    <LabLog caption="最近 8 组全等条件对照" headers={['模式', '参数条件', '个数', '结论']} rows={log} />
    <p className="problem-lab-note"><FormulaText>{'在 SSA 模式下，以点 $B$ 为圆心、对边 $BC$ 为半径画圆弧。当 $AB\\sin A < BC < AB$ 时，圆弧与底边射线产生两个交点 $C_1, C_2$，得到锐角和钝角两个不全等三角形，直观说明“边边角”不能一般判定全等。'}</FormulaText></p>
  </div>
}
