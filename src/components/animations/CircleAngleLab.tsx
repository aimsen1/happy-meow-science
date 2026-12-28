import { useState, type PointerEvent } from 'react'
import { fmt, pointerPosition, Slider } from './Controls'
import { LabLog, LabReadings } from './MeasurementLab'
import { FormulaText } from '../FormulaText'

export interface CircleAngleMetrics {
  centralDeg: number
  inscribedDeg: number | null
  onMajorArc: boolean
  isDiameter: boolean
}

function normDeg(deg: number) {
  return ((deg % 360) + 360) % 360
}

export function circleAngles(centralDeg: number, pointDeg: number): CircleAngleMetrics {
  const half = centralDeg / 2
  const aDeg = normDeg(90 - half)
  const bDeg = normDeg(90 + half)
  const p = normDeg(pointDeg)
  const inMinor = p > aDeg && p < bDeg
  const isDiameter = Math.abs(centralDeg - 180) < 0.5
  const inscribedDeg = p===aDeg || p===bDeg ? null : isDiameter ? 90 : inMinor ? 180 - centralDeg / 2 : centralDeg / 2
  return { centralDeg, inscribedDeg, onMajorArc: !inMinor, isDiameter }
}

const cx = 215
const cy = 132
const radius = 96

function polar(deg: number, r = radius) {
  const rad = (deg * Math.PI) / 180
  return { x: cx + r * Math.cos(rad), y: cy + r * Math.sin(rad) }
}

export function CircleAngleLab() {
  const [centralDeg, setCentralDeg] = useState(110)
  const [pointDeg, setPointDeg] = useState(255)
  const [log, setLog] = useState<string[][]>([])
  const [notice, setNotice] = useState('')

  const half = centralDeg / 2
  const aDeg = 90 - half
  const bDeg = 90 + half
  const A = polar(aDeg)
  const B = polar(bDeg)
  const P = polar(pointDeg)
  const metrics = circleAngles(centralDeg, pointDeg)

  const arcA = polar(aDeg, 26)
  const arcB = polar(bDeg, 26)
  const centralArc = `M ${cx} ${cy} L ${arcA.x} ${arcA.y} A 26 26 0 0 1 ${arcB.x} ${arcB.y} Z`
  const minorArcPath = `M ${A.x} ${A.y} A ${radius} ${radius} 0 0 1 ${B.x} ${B.y}`

  function dragPoint(event: PointerEvent<SVGSVGElement>) {
    const pt = pointerPosition(event)
    const raw = (Math.atan2(pt.y - cy, pt.x - cx) * 180) / Math.PI
    const deg = normDeg(Math.round(raw))

    setPointDeg(deg)
  }

  function record() {
    if (metrics.inscribedDeg===null) return
    const arcLabel = metrics.isDiameter ? '半圆（直径）' : metrics.onMajorArc ? '优弧 AB 上' : '劣弧 AB 上'
    const row = [centralDeg + '°', pointDeg+'° · '+arcLabel, fmt(metrics.inscribedDeg) + '°', metrics.isDiameter ? '直角' : metrics.onMajorArc ? '圆心角的一半' : '180° 减圆心角的一半']
    if (log.some(item => item[0] === row[0] && item[1] === row[1] && item[2] === row[2])) {
      setNotice('当前角度关系已记录，可拖动点 P 或调节圆心角后再记录。')
      return
    }
    setLog(rows => [row, ...rows].slice(0, 8))
    setNotice('已记录圆心角 ' + centralDeg + '° 对应的圆周角 ' + fmt(metrics.inscribedDeg) + '°。')
  }

  return <div className="measurement-lab">
    <div className="measurement-layout">
      <svg
        className="measurement-scene"
        viewBox="0 0 430 264"
        role="img"
        aria-label="圆心角与圆周角交互示意图，可拖动圆周上的点 P 观察圆周角变化"
        onPointerDown={e => { e.currentTarget.setPointerCapture?.(e.pointerId); dragPoint(e) }}
        onPointerMove={e => { if (e.currentTarget.hasPointerCapture?.(e.pointerId)) dragPoint(e) }}
      >
        <circle cx={cx} cy={cy} r={radius} fill="none" stroke="currentColor" strokeOpacity="0.3" strokeWidth="1.8" />
        <path d={minorArcPath} fill="none" stroke="var(--instrument-blue)" strokeWidth="4" strokeLinecap="round" />
        <path d={centralArc} fill="var(--instrument-blue)" fillOpacity="0.2" />
        <line x1={cx} y1={cy} x2={A.x} y2={A.y} stroke="var(--instrument-blue)" strokeWidth="2.2" />
        <line x1={cx} y1={cy} x2={B.x} y2={B.y} stroke="var(--instrument-blue)" strokeWidth="2.2" />
        <line x1={P.x} y1={P.y} x2={A.x} y2={A.y} stroke="var(--instrument-hot)" strokeWidth="2.2" />
        <line x1={P.x} y1={P.y} x2={B.x} y2={B.y} stroke="var(--instrument-hot)" strokeWidth="2.2" />
        <circle cx={cx} cy={cy} r="4" fill="currentColor" />
        <circle cx={A.x} cy={A.y} r="4.5" fill="var(--instrument-blue)" />
        <circle cx={B.x} cy={B.y} r="4.5" fill="var(--instrument-blue)" />
        <circle cx={P.x} cy={P.y} r="7" fill="var(--instrument-hot)" stroke="#fff" strokeWidth="2" style={{ cursor: 'grab' }} />
        <text className="scale-label" x={cx + 8} y={cy - 8}>O</text>
        <text className="scale-label" x={A.x + 8} y={A.y + 14}>{pointDeg===aDeg?'A=P':'A'}</text>
        <text className="scale-label" x={B.x - 18} y={B.y + 14}>{pointDeg===bDeg?'B=P':'B'}</text>
        {metrics.inscribedDeg!==null && <text className="scale-label" x={P.x + (P.x >= cx ? 10 : -20)} y={P.y + (P.y >= cy ? 18 : -10)}>P</text>}
        <text className="instrument-label" x="215" y="250">
          {metrics.inscribedDeg===null ? 'P 与端点重合，圆周角无定义' : metrics.isDiameter ? '直径所对圆周角恒为 90°' : metrics.onMajorArc ? '同弧所对：∠APB = ½ ∠AOB' : '点 P 在劣弧上：∠APB = 180° − ½ ∠AOB'}
        </text>
      </svg>
      <div className="measurement-controls">
        <Slider label="圆心角 ∠AOB" value={centralDeg} min={20} max={180} step={2} unit="°" change={setCentralDeg} />
        <Slider label="点 P 位置角" value={pointDeg} min={0} max={359} step={1} unit="°" change={setPointDeg} />
        <div className="volume-actions measurement-toolbar">
          <button className="btn-outline" onClick={() => setCentralDeg(180)}>设为直径（180°）</button>
          <button className="btn-fill" disabled={metrics.inscribedDeg===null} onClick={record}>记录一组读数</button>
          <button className="btn-outline" disabled={!log.length} onClick={() => { setLog([]); setNotice('已清空记录。') }}>清空记录</button>
        </div>
        <p className="measurement-status" role="status">{metrics.inscribedDeg===null?'请把 P 移离 A、B 两个端点。':notice}</p>
      </div>
    </div>
    <LabReadings entries={[
      ['圆心角 ∠AOB', centralDeg + '°'],
      ['圆周角 ∠APB', metrics.inscribedDeg===null?'无定义':fmt(metrics.inscribedDeg) + '°'],
      ['点 P 所在位置', metrics.inscribedDeg===null?'与端点重合':metrics.isDiameter ? '半圆上（直角）' : metrics.onMajorArc ? '优弧 AB 上（∠APB = ½∠AOB）' : '劣弧 AB 上（互补角）'],
    ]} />
    <LabLog id="circle-angle-lab" caption="最近 8 组圆周角与圆心角对照" headers={['圆心角 ∠AOB', '点 P 位置', '圆周角 ∠APB', '关系']} rows={log} />
    <p className="problem-lab-note"><FormulaText>{'直接拖动圆周上的橙色点 $P$ 或使用滑块：当 $P$ 在优弧 $AB$ 上任意移动时，圆周角 $\\angle APB$ 始终保持为圆心角 $\\angle AOB$ 的一半；移入劣弧 $AB$ 时，与顶点在优弧上的圆周角互补（和为 $180^\\circ$）。'}</FormulaText></p>
  </div>
}
