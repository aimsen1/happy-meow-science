import { useState } from 'react'
import { fmt, Playback, Slider, useTimeline } from './Controls'
import { LabLog, LabReadings } from './MeasurementLab'
import { FormulaText } from '../FormulaText'

export interface NeutralizationMetrics {
  volumeMl: number
  ph: number
  colorLabel: '红色（碱性）' | '无色（中性）' | '无色（酸性）'
  soluteText: string
  ohCount: number
  hCount: number
  clCount: number
}

export function neutralizationState(volumeMl: number, round = true): NeutralizationMetrics {
  // 25 ℃，两液均为 0.10 mol/L，初始碱液 10 mL。模型按 0.1 mL 分格。
  const clCount = Math.round(Math.max(0, Math.min(20, volumeMl)) * 10)
  const v = clCount / 10
  const excess = 100 - clCount
  // 最小非零过量浓度远高于 10⁻⁷ mol/L，仅在等量点使用中性水的 pH。
  const concentration = Math.abs(excess) * 0.01 / (10 + v)
  const ph = excess === 0 ? 7 : excess > 0
    ? 14 + Math.log10(concentration)
    : -Math.log10(concentration)
  return {
    volumeMl:v, ph:round ? Number(ph.toFixed(1)) : ph,
    colorLabel:excess===0?'无色（中性）':excess>0?'红色（碱性）':'无色（酸性）',
    soluteText:excess===0?'仅含 NaCl':excess<0?'HCl 与 NaCl':v===0?'仅含 NaOH':'NaOH 与 NaCl',
    ohCount:Math.max(0,excess), hCount:Math.max(0,-excess), clCount,
  }
}

const pLeft = 228
const pRight = 406
const pTop = 28
const pBottom = 204

function toCurve(v: number, ph: number) {
  return {
    x: pLeft + (v / 20) * (pRight - pLeft),
    y: pBottom - (ph / 14) * (pBottom - pTop),
  }
}

const fullCurvePath = Array.from({ length: 201 }, (_, i) => {
  const v = i / 10
  const { ph } = neutralizationState(v, false)
  const p = toCurve(v, ph)
  return `${i === 0 ? 'M' : 'L'}${p.x.toFixed(1)} ${p.y.toFixed(1)}`
}).join(' ')

export function NeutralizationLab() {
  const timeline = useTimeline(4200)
  const [log, setLog] = useState<string[][]>([])
  const [notice, setNotice] = useState('')

  const volume = Math.round(timeline.progress * 200) / 10
  const state = neutralizationState(volume)
  const pt = toCurve(volume, neutralizationState(volume, false).ph)
  const ph7Y = toCurve(0, 7).y

  const liquidColor = state.ph > 7
    ? `rgba(219, 39, 119, ${Math.min(0.62, 0.22 + ((state.ph - 7) / 6) * 0.4)})`
    : 'rgba(141, 197, 223, 0.35)'

  function setVolume(v: number) {
    timeline.seek(v / 20)
    setNotice('')
  }

  function record() {
    const row = [fmt(volume) + ' mL', fmt(state.ph), state.colorLabel, state.soluteText]
    if (log.some(item => item[0] === row[0])) {
      setNotice('该滴加体积已记录，请继续滴加稀盐酸再对比。')
      return
    }
    setLog(rows => [row, ...rows].slice(0, 8))
    setNotice(`已记录滴加 ${fmt(volume)} mL 时的 pH = ${fmt(state.ph)}。`)
  }

  return <div className="measurement-lab">
    <div className="measurement-layout">
      <svg className="measurement-scene" viewBox="0 0 430 264" role="img" aria-label="稀氢氧化钠溶液滴加稀盐酸的酚酞变色与 pH 曲线联动图">
        {/* Left: Dropper & Beaker */}
        <rect x="86" y="18" width="16" height="22" rx="8" fill="var(--instrument-hot)" />
        <path d="M90 40 H98 L96 76 H92 Z" className="instrument-glass" />
        {volume > 0 && <circle cx="94" cy="92" r="3.5" fill="var(--instrument-blue)" />}
        <text className="scale-label" x="114" y="54">稀 HCl</text>

        <path d="M40 104 V206 Q40 214 48 214 H140 Q148 214 148 206 V104" className="instrument-glass" />
        <rect x="42" y="130" width="104" height="82" rx="4" fill={liquidColor} />

        <text x="94" y="116" textAnchor="middle" className="scale-label">离子相对份数</text>
        {[
          ['Na⁺',100],['Cl⁻',state.clCount],['OH⁻',state.ohCount],['H⁺',state.hCount],
        ].map(([ion,count],i)=><g key={ion} transform={`translate(49 ${144+i*20})`}>
          <text className="scale-label">{ion}</text>
          <rect x="31" y="-8" width={Number(count)*.19} height="7" fill="var(--instrument-blue)" rx="1"/>
          <text className="scale-label" textAnchor="end" x="92">{count}</text>
        </g>)}
        <text className="instrument-label" x="94" y="246">{state.colorLabel}</text>

        {/* Right: pH curve */}
        {[0, 7, 14].map(val => {
          const y = toCurve(0, val).y
          return (
            <g key={val}>
              <line x1={pLeft} y1={y} x2={pRight} y2={y} className={val === 7 ? 'measurement-dash' : 'chart-grid'} />
              <text className="scale-label" x={pLeft - 6} y={y + 4} textAnchor="end">{val}</text>
            </g>
          )
        })}
        {[0, 5, 10, 15, 20].map(v => {
          const x = toCurve(v, 0).x
          return (
            <g key={v}>
              <line x1={x} y1={pTop} x2={x} y2={pBottom} className="chart-grid" />
              <text className="scale-label" x={x} y={pBottom + 16} textAnchor="middle">{v}</text>
            </g>
          )
        })}
        <line x1={pLeft} y1={pBottom} x2={pRight + 6} y2={pBottom} stroke="var(--instrument-edge)" strokeWidth="1.6" />
        <line x1={pLeft} y1={pBottom} x2={pLeft} y2={pTop - 6} stroke="var(--instrument-edge)" strokeWidth="1.6" />
        <text className="scale-label" x={pLeft + 4} y="18">pH</text>
        <text className="scale-label" x={pRight} y={pBottom + 32} textAnchor="end">加入稀 HCl / mL</text>
        <text className="scale-label" x={pRight - 2} y={ph7Y - 5} textAnchor="end" opacity="0.7">pH = 7</text>

        <path d={fullCurvePath} fill="none" stroke="var(--instrument-blue)" strokeWidth="2.6" />
        <line x1={pt.x} y1={pBottom} x2={pt.x} y2={pt.y} className="measurement-dash" />
        <circle cx={pt.x} cy={pt.y} r="6" fill="var(--instrument-hot)" stroke="#fff" strokeWidth="2" />
      </svg>

      <div className="measurement-controls">
        <Slider label="加入稀盐酸体积" value={volume} min={0} max={20} step={0.1} unit="mL" change={setVolume} />
        <Playback time={timeline} label="滴加进度" step={0.5} />
        <div className="volume-actions measurement-toolbar">
          <button className="btn-outline" onClick={() => setVolume(10)}>跳到恰好中和（10 mL）</button>
          <button className="btn-outline" onClick={() => setVolume(9.9)}>中和前 9.9 mL</button>
          <button className="btn-outline" onClick={() => setVolume(10.1)}>中和后 10.1 mL</button>
          <button className="btn-fill" onClick={record}>记录当前滴加点</button>
          <button className="btn-outline" disabled={!log.length} onClick={() => { setLog([]); setNotice('已清空记录。') }}>清空记录</button>
        </div>
        <p className="measurement-status" role="status">{notice}</p>
      </div>
    </div>

    <LabReadings entries={[
      ['当前 pH', fmt(state.ph)],
      ['酚酞显色', state.colorLabel],
      ['烧杯中溶质成分', state.soluteText],
    ]} />
    <LabLog id="neutralization-lab" caption="最近 8 组酸碱中和 pH 记录" headers={['加稀 HCl', 'pH', '酚酞现象', '溶液中溶质']} rows={log} />
    <p className="problem-lab-note">本模型取 25 ℃，起始碱液 10 mL，酸和碱的浓度均为 0.10 mol/L。按理想稀溶液计算，酚酞颜色为简化示意。离子份数表示相对数量，忽略水自身电离的微量离子。试着核对正、负电荷总数是否相等。</p>
    <p className="problem-lab-note"><FormulaText>{'中和反应实质是 $\\ce{H+ + OH- = H2O}$。加入 $10\\text{ mL}$ 稀盐酸时恰好完全反应（$\\text{pH}=7$），酚酞无色。再看 10.1 mL 时的读数，溶液呈酸性，酚酞也无色。只凭无色不能断定恰好中和。'}</FormulaText></p>
  </div>
}
