import { useState } from 'react'
import { fmt, Slider, useTimeline } from './Controls'
import { LabLog, LabReadings } from './MeasurementLab'
import { FormulaText } from '../FormulaText'
import { Pause, Play } from 'lucide-react'

export type CongruenceMode = 'SSA' | 'SAS' | 'SSS' | 'ASA'
type SsaView = 'both' | 'first' | 'second'

export interface SsaResult {
  count: 0 | 1 | 2
  bases: number[]
  altitude: number
  proj: number
  verdict: string
}

export interface Point2D {
  x: number
  y: number
}

export interface RenderedTriangle {
  a: Point2D
  b: Point2D
  c: Point2D
  label: string
  angleCDeg: number
  bcLen: number
  acLen: number
}

export interface CongruenceScene {
  count: number
  verdict: string
  conditionText: string
  scale: number
  origin: Point2D
  pointA: Point2D
  pointB: Point2D
  footH?: Point2D
  altitude?: number
  arcRadius?: number
  triangles: RenderedTriangle[]
}

export function ssaSolutions(sideB: number, sideA: number, angleADeg: number): SsaResult {
  const rad = (angleADeg * Math.PI) / 180
  const altitude = sideB * Math.sin(rad)
  const proj = sideB * Math.cos(rad)
  const eps = 1e-6
  if (sideA + eps < altitude) {
    return { count: 0, bases: [], altitude, proj, verdict: '无法构成三角形（对边小于高 h）' }
  }
  if (Math.abs(sideA - altitude) <= 0.05) {
    return { count: 1, bases: [proj], altitude, proj, verdict: '唯一确定（刚好成直角，即 HL）' }
  }
  const delta = Math.sqrt(Math.max(0, sideA * sideA - altitude * altitude))
  const candidates = [proj + delta, proj - delta].filter(v => v > 0.15)
  if (candidates.length >= 2) {
    return { count: 2, bases: candidates, altitude, proj, verdict: '存在 2 个不全等三角形（SSA 不能判定全等）' }
  }
  return { count: 1, bases: candidates.slice(0, 1), altitude, proj, verdict: '此参数下仅 1 个交点（对边 ≥ 邻边）' }
}

export function buildCongruenceScene(
  mode: CongruenceMode,
  side1: number,
  side2: number,
  side3: number,
  angle1: number,
  angle2: number,
): CongruenceScene {
  let count = 0
  let verdict = ''
  let conditionText = ''
  let rawB: Point2D = { x: 0, y: 0 }
  let rawTriangles: { b: Point2D; c: Point2D; label: string; bcLen: number; acLen: number }[] = []
  let rawFootH: Point2D | undefined
  let altitude: number | undefined
  let rawRadius: number | undefined

  if (mode === 'SSA') {
    const rad = (angle1 * Math.PI) / 180
    rawB = { x: side1 * Math.cos(rad), y: side1 * Math.sin(rad) }
    const res = ssaSolutions(side1, side2, angle1)
    count = res.count
    verdict = res.verdict
    altitude = res.altitude
    rawFootH = { x: res.proj, y: 0 }
    rawRadius = side2
    conditionText = `AB=${fmt(side1)}, BC=${fmt(side2)}, ∠A=${angle1}°`
    rawTriangles = res.bases.map((base, idx) => ({
      b: rawB,
      c: { x: base, y: 0 },
      label: res.bases.length === 2 ? (idx === 0 ? 'C₁' : 'C₂') : 'C',
      bcLen: side2,
      acLen: base,
    }))
  } else if (mode === 'SAS') {
    const rad = (angle1 * Math.PI) / 180
    rawB = { x: side1 * Math.cos(rad), y: side1 * Math.sin(rad) }
    const bcLen = Math.hypot(rawB.x - side2, rawB.y)
    count = 1
    verdict = '唯一确定（SAS 判定全等成立）'
    conditionText = `AB=${fmt(side1)}, AC=${fmt(side2)}, 夹角 ∠A=${angle1}°`
    rawTriangles = [{ b: rawB, c: { x: side2, y: 0 }, label: 'C', bcLen, acLen: side2 }]
  } else if (mode === 'SSS') {
    const valid = side1 + side2 > side3 && side1 + side3 > side2 && side2 + side3 > side1
    conditionText = `AB=${fmt(side1)}, BC=${fmt(side2)}, AC=${fmt(side3)}`
    if (valid) {
      const cosA = (side3 * side3 + side1 * side1 - side2 * side2) / (2 * side3 * side1)
      const sinA = Math.sqrt(Math.max(0, 1 - cosA * cosA))
      rawB = { x: side1 * cosA, y: side1 * sinA }
      count = 1
      verdict = '唯一确定（SSS 判定全等成立）'
      rawTriangles = [{ b: rawB, c: { x: side3, y: 0 }, label: 'C', bcLen: side2, acLen: side3 }]
    } else {
      count = 0
      verdict = '不满足两边之和大于第三边'
      rawB = { x: side1 * 0.6, y: side1 * 0.5 }
    }
  } else {
    const sum = angle1 + angle2
    conditionText = `∠A=${angle1}°, ∠C=${angle2}°, 夹边 AC=${fmt(side1)}`
    if (sum < 175) {
      const rA = (angle1 * Math.PI) / 180
      const rC = (angle2 * Math.PI) / 180
      const rB = Math.PI - rA - rC
      const ab = (side1 * Math.sin(rC)) / Math.sin(rB)
      const bc = (side1 * Math.sin(rA)) / Math.sin(rB)
      rawB = { x: ab * Math.cos(rA), y: ab * Math.sin(rA) }
      count = 1
      verdict = '唯一确定（ASA 判定全等成立）'
      rawTriangles = [{ b: rawB, c: { x: side1, y: 0 }, label: 'C', bcLen: bc, acLen: side1 }]
    } else {
      count = 0
      verdict = '两内角之和需小于 180°'
      rawB = { x: side1 * 0.5, y: 2.5 }
    }
  }

  // Compute auto-fit bounding box so all vertices stay inside [45, 385] x [44, 210]
  const xs = [0, rawB.x, ...rawTriangles.map(t => t.c.x)]
  if (rawFootH) xs.push(rawFootH.x)
  if (mode === 'SSA' && rawTriangles.length === 0) xs.push(rawB.x + side2 * 0.5)
  const ys = [0, rawB.y]
  const minX = Math.min(...xs)
  const maxX = Math.max(...xs)
  const minY = Math.min(...ys)
  const maxY = Math.max(...ys)

  const scale = Math.min(
    330 / Math.max(maxX - minX, 2),
    162 / Math.max(maxY - minY, 1.5),
    34,
  )
  const contentW = (maxX - minX) * scale
  const originX = 48 + (334 - contentW) / 2 - minX * scale
  const originY = 210

  const toSvg = (p: Point2D): Point2D => ({
    x: originX + p.x * scale,
    y: originY - p.y * scale,
  })

  const pointA = toSvg({ x: 0, y: 0 })
  const pointB = toSvg(rawB)
  const triangles: RenderedTriangle[] = rawTriangles.map(t => {
    const c = toSvg(t.c)
    const angleCRad = Math.atan2(rawB.y, t.c.x - rawB.x)
    const angleCDeg = (angleCRad * 180) / Math.PI
    return { a: pointA, b: pointB, c, label: t.label, angleCDeg, bcLen: t.bcLen, acLen: t.acLen }
  })

  return {
    count,
    verdict,
    conditionText,
    scale,
    origin: { x: originX, y: originY },
    pointA,
    pointB,
    footH: rawFootH ? toSvg(rawFootH) : undefined,
    altitude,
    arcRadius: rawRadius !== undefined ? rawRadius * scale : undefined,
    triangles,
  }
}

function angleArcPath(vertex: Point2D, r: number, startDeg: number, endDeg: number) {
  const s = (startDeg * Math.PI) / 180
  const e = (endDeg * Math.PI) / 180
  const x1 = vertex.x + r * Math.cos(s)
  const y1 = vertex.y - r * Math.sin(s)
  const x2 = vertex.x + r * Math.cos(e)
  const y2 = vertex.y - r * Math.sin(e)
  const large = Math.abs(endDeg - startDeg) > 180 ? 1 : 0
  const sweep = endDeg > startDeg ? 0 : 1
  return `M ${vertex.x.toFixed(1)} ${vertex.y.toFixed(1)} L ${x1.toFixed(1)} ${y1.toFixed(1)} A ${r} ${r} 0 ${large} ${sweep} ${x2.toFixed(1)} ${y2.toFixed(1)} Z`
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
  const [ssaView, setSsaView] = useState<SsaView>('both')
  const [log, setLog] = useState<string[][]>([])
  const [notice, setNotice] = useState('')
  const swing = useTimeline(2600)

  const scene = buildCongruenceScene(mode, side1, side2, side3, angle1, angle2)
  const visibleTriangles = mode === 'SSA' && scene.triangles.length === 2
    ? scene.triangles.filter((_, i) => ssaView === 'both' || (ssaView === 'first' ? i === 0 : i === 1))
    : scene.triangles

  // Animated compass arm sweeping across the bottom arc in SSA mode
  let sweepTip: Point2D | null = null
  if (mode === 'SSA' && scene.arcRadius && (swing.playing || swing.progress > 0)) {
    const startAngle = -155
    const endAngle = -25
    const deg = startAngle + (endAngle - startAngle) * swing.progress
    const rad = (deg * Math.PI) / 180
    sweepTip = {
      x: scene.pointB.x + scene.arcRadius * Math.cos(rad),
      y: scene.pointB.y - scene.arcRadius * Math.sin(rad),
    }
  }

  function record() {
    const row = [mode, scene.conditionText, scene.count + ' 个', scene.verdict]
    if (log.some(item => item[0] === row[0] && item[1] === row[1])) {
      setNotice('当前条件已记录，可切换判定模式或调节参数再对比。')
      return
    }
    setLog(rows => [row, ...rows].slice(0, 8))
    setNotice('已记录 ' + mode + ' 组合：可构成 ' + scene.count + ' 个三角形。')
  }

  const abMid = { x: (scene.pointA.x + scene.pointB.x) / 2, y: (scene.pointA.y + scene.pointB.y) / 2 }
  const angleArcR = Math.min(26, Math.max(14, Math.hypot(scene.pointB.x - scene.pointA.x, scene.pointB.y - scene.pointA.y) * 0.25))

  return <div className="measurement-lab">
    <div className="measurement-layout">
      <svg className="measurement-scene" viewBox="0 0 430 272" role="img" aria-label="三角形全等判定示意图，支持自适应缩放与 SSA 双解反例对比">
        <defs>
          <clipPath id="tri-lab-clip"><rect x="14" y="10" width="402" height="224" rx="6" /></clipPath>
        </defs>
        {/* Base ray from A */}
        <line x1={Math.max(22, scene.pointA.x - 16)} y1={scene.origin.y} x2="404" y2={scene.origin.y} stroke="currentColor" strokeOpacity="0.3" strokeDasharray="5 4" strokeWidth="1.4" />
        <polygon points={`406,${scene.origin.y} 398,${scene.origin.y - 4} 398,${scene.origin.y + 4}`} fill="currentColor" fillOpacity="0.35" />

        {/* SSA compass circle clipped inside scene */}
        {mode === 'SSA' && scene.arcRadius && (
          <g clipPath="url(#tri-lab-clip)">
            <circle cx={scene.pointB.x} cy={scene.pointB.y} r={scene.arcRadius} fill="none" stroke="var(--instrument-blue)" strokeOpacity="0.65" strokeDasharray="6 4" strokeWidth="1.8" />
          </g>
        )}

        {/* SSA altitude h dashed line & right angle mark */}
        {mode === 'SSA' && scene.footH && scene.altitude !== undefined && (
          <g>
            <line x1={scene.pointB.x} y1={scene.pointB.y} x2={scene.footH.x} y2={scene.footH.y} stroke="var(--instrument-edge)" strokeOpacity="0.65" strokeDasharray="3 3" strokeWidth="1.4" />
            <path d={`M ${scene.footH.x - 7} ${scene.footH.y} V ${scene.footH.y - 7} H ${scene.footH.x}`} fill="none" stroke="var(--instrument-edge)" strokeOpacity="0.7" strokeWidth="1.2" />
            <text className="scale-label" x={scene.footH.x} y={scene.footH.y + 17} textAnchor="middle" opacity="0.82">h={fmt(scene.altitude)}</text>
          </g>
        )}

        {/* Angle A arc */}
        {mode !== 'SSS' && scene.count > 0 && (() => {
          const narrowBase = mode === 'ASA' && scene.triangles.length === 1 && (scene.triangles[0].c.x - scene.pointA.x) < 105
          return (
            <g>
              <path d={angleArcPath(scene.pointA, narrowBase ? 15 : angleArcR, 0, angle1)} fill="var(--instrument-blue)" fillOpacity="0.22" stroke="var(--instrument-blue)" strokeWidth="1.4" />
              <text className="scale-label" x={narrowBase ? scene.pointA.x - 36 : scene.pointA.x + angleArcR + 4} y={scene.pointA.y - 5}>{angle1}°</text>
            </g>
          )
        })()}

        {/* Angle C arc in ASA mode */}
        {mode === 'ASA' && scene.triangles.length === 1 && (() => {
          const narrowBase = (scene.triangles[0].c.x - scene.pointA.x) < 105
          return (
            <g>
              <path d={angleArcPath(scene.triangles[0].c, narrowBase ? 15 : 22, 180 - angle2, 180)} fill="var(--instrument-hot)" fillOpacity="0.22" stroke="var(--instrument-hot)" strokeWidth="1.4" />
              <text className="scale-label" x={narrowBase ? scene.triangles[0].c.x + 8 : scene.triangles[0].c.x - 46} y={scene.triangles[0].c.y - 5}>{angle2}°</text>
            </g>
          )
        })()}

        {/* Triangles */}
        {visibleTriangles.map((t) => {
          const isSecond = t.label === 'C₂'
          const color = isSecond ? 'var(--instrument-hot)' : 'var(--instrument-blue)'
          const bcMid = { x: (t.b.x + t.c.x) / 2, y: (t.b.y + t.c.y) / 2 }
          return (
            <g key={t.label}>
              <polygon
                points={`${t.a.x},${t.a.y} ${t.b.x},${t.b.y} ${t.c.x},${t.c.y}`}
                fill={color}
                fillOpacity={isSecond ? 0.18 : 0.14}
                stroke={color}
                strokeWidth="2.5"
                strokeLinejoin="round"
              />
              <circle cx={t.c.x} cy={t.c.y} r="4.2" fill={color} />
              <text className="scale-label" x={t.c.x + (isSecond ? -12 : 4)} y={t.c.y + 17}>{t.label}</text>
              <text className="scale-label" x={bcMid.x + (isSecond ? -22 : 8)} y={bcMid.y - 4}>{fmt(t.bcLen)}</text>
            </g>
          )
        })}

        {/* Animated sweeping arm in SSA mode */}
        {sweepTip && (
          <g clipPath="url(#tri-lab-clip)">
            <line x1={scene.pointB.x} y1={scene.pointB.y} x2={sweepTip.x} y2={sweepTip.y} stroke="#d946ef" strokeWidth="2.4" strokeLinecap="round" />
            <circle cx={sweepTip.x} cy={sweepTip.y} r="4.5" fill="#d946ef" />
          </g>
        )}

        {/* Fixed side AB & vertices A, B */}
        {(scene.count > 0 || mode === 'SSA') && (
          <g>
            <line x1={scene.pointA.x} y1={scene.pointA.y} x2={scene.pointB.x} y2={scene.pointB.y} stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" />
            <circle cx={scene.pointA.x} cy={scene.pointA.y} r="4" fill="currentColor" />
            <circle cx={scene.pointB.x} cy={scene.pointB.y} r="4" fill="currentColor" />
            <text className="scale-label" x={scene.pointA.x - 14} y={scene.pointA.y + 16}>A</text>
            <text className="scale-label" x={scene.pointB.x - 5} y={scene.pointB.y - 10}>B</text>
            {mode !== 'ASA' && (
              <text className="scale-label" x={abMid.x - 24} y={abMid.y - 6}>{fmt(side1)}</text>
            )}
          </g>
        )}

        {/* Base length label in SAS / SSS / ASA */}
        {mode !== 'SSA' && scene.triangles.length === 1 && (
          <text
            className="scale-label"
            x={(scene.pointA.x + scene.triangles[0].c.x) / 2}
            y={scene.origin.y + ((scene.triangles[0].c.x - scene.pointA.x) < 90 ? 31 : 17)}
            textAnchor="middle"
          >
            {fmt(scene.triangles[0].acLen)} cm
          </text>
        )}

        <text className="instrument-label" x="215" y="254">{scene.verdict}</text>
      </svg>

      <div className="measurement-controls">
        <label className="measurement-label">判定条件模式 <select value={mode} onChange={e => { setMode(e.target.value as CongruenceMode); setSsaView('both'); swing.seek(0) }}>
          {modes.map(m => <option key={m.id} value={m.id}>{m.label}</option>)}
        </select></label>
        <Slider label={mode === 'ASA' ? '夹边 AC' : '边 AB'} value={side1} min={3} max={8} step={0.5} unit="cm" change={setSide1} />
        {(mode === 'SSA' || mode === 'SAS' || mode === 'SSS') && (
          <Slider label={mode === 'SSA' ? '对边 BC' : mode === 'SAS' ? '邻边 AC' : '边 BC'} value={side2} min={2} max={8} step={0.5} unit="cm" change={setSide2} />
        )}
        {mode === 'SSS' && <Slider label="边 AC" value={side3} min={3} max={10} step={0.5} unit="cm" change={setSide3} />}
        {mode !== 'SSS' && <Slider label="角 ∠A" value={angle1} min={15} max={80} step={1} unit="°" change={setAngle1} />}
        {mode === 'ASA' && <Slider label="角 ∠C" value={angle2} min={15} max={85} step={1} unit="°" change={setAngle2} />}

        {mode === 'SSA' && (
          <div className="volume-actions measurement-toolbar">
            <button className="btn-outline" onClick={() => swing.toggle()}>
              {swing.playing ? <Pause size={15} /> : <Play size={15} />}
              {swing.playing ? '暂停摆动' : '摆动对边 BC'}
            </button>
            {scene.triangles.length === 2 && (
              <>
                <button className={ssaView === 'both' ? 'btn-fill' : 'btn-outline'} onClick={() => setSsaView('both')}>叠加对照</button>
                <button className={ssaView === 'first' ? 'btn-fill' : 'btn-outline'} onClick={() => setSsaView('first')}>只看 △ABC₁</button>
                <button className={ssaView === 'second' ? 'btn-fill' : 'btn-outline'} onClick={() => setSsaView('second')}>只看 △ABC₂</button>
              </>
            )}
          </div>
        )}

        <div className="volume-actions measurement-toolbar">
          <button className="btn-fill" onClick={record}>记录当前组合</button>
          <button className="btn-outline" disabled={!log.length} onClick={() => { setLog([]); setNotice('已清空记录。') }}>清空记录</button>
        </div>
        <p className="measurement-status" role="status">{notice}</p>
      </div>
    </div>
    <LabReadings entries={[
      ['当前模式', mode],
      ['可构成三角形个数', scene.count + ' 个'],
      mode === 'SSA' && scene.altitude !== undefined
        ? ['高 h = AB·sin A', fmt(scene.altitude) + ' cm（对比 BC = ' + fmt(side2) + ' cm）']
        : ['判定结论', scene.verdict],
    ]} />
    <LabLog id="triangle-congruence-lab" caption="最近 8 组全等条件对照" headers={['模式', '参数条件', '个数', '结论']} rows={log} />
    <p className="problem-lab-note"><FormulaText>{'在 SSA 模式下，点击“摆动对边 BC”可观察以点 $B$ 为圆心、$BC$ 为半径摆动时与底边射线的交点。当 $h = AB\\sin A < BC < AB$ 时产生两个交点 $C_1, C_2$，可用“只看 $\\triangle ABC_1$ / 只看 $\\triangle ABC_2$”切换对比两个不全等三角形。'}</FormulaText></p>
  </div>
}
