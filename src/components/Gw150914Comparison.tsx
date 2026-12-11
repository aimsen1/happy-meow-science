import { useState } from 'react'
import { gw150914 } from '../data/history/gw150914'
import type { ExerciseEvidence } from '../types/curriculum'
import { ExerciseEvidenceView } from './ExerciseEvidenceView'

const windowStart = 340
const windowEnd = 430

export function Gw150914Comparison() {
  const [shift, setShift] = useState(0)
  const [invert, setInvert] = useState(false)
  const hanford: [number, number][] = []
  const livingston: [number, number][] = []
  for (const [time, h1, l1] of gw150914) {
    const shiftedTime = (time * 10 + Math.round(shift * 10)) / 10
    if (shiftedTime >= windowStart && shiftedTime <= windowEnd) hanford.push([shiftedTime, invert ? -h1 : h1])
    if (time >= windowStart && time <= windowEnd) livingston.push([time, l1])
  }

  const plot: ExerciseEvidence = {
    kind: 'plot',
    caption: '史料记录 · GW150914 论文图 1 的两站观测波形（每 1 ms 取样）',
    x: '时间 / ms',
    showPoints: false,
    y: '应变 / 10⁻²¹',
    xTicks: [windowStart, 370, 400, windowEnd],
    yTicks: [-1.2, -.6, 0, .6, 1.2],
    series: [
      { label: '利文斯顿 L1', points: livingston },
      { label: '汉福德 H1', points: hanford },
    ],
  }

  return <div className="history-waveform">
    <fieldset>
      <legend>调整汉福德波形</legend>
      <label className="history-waveform-shift">
        <span>时间偏移 <output>{shift > 0 ? '+' : ''}{shift.toFixed(1)} ms</output></span>
        <input type="range" aria-label="汉福德波形的时间偏移" min="-15" max="15" step="0.1"
          value={shift} onChange={event => setShift(event.currentTarget.valueAsNumber)}
          aria-valuetext={shift === 0 ? '未移动' : '向' + (shift < 0 ? '左' : '右') + '移 ' + Math.abs(shift).toFixed(1) + ' 毫秒'}/>
      </label>
      <div className="history-waveform-options">
        <label><input type="checkbox" checked={invert} onChange={event => setInvert(event.currentTarget.checked)}/> 取反汉福德波形</label>
        <button type="button" className="text-link" disabled={shift === 0 && !invert}
          onClick={() => { setShift(0); setInvert(false) }}>还原</button>
      </div>
    </fieldset>
    <ExerciseEvidenceView evidence={plot}/>
    <p className="history-waveform-credit">
      LIGO 与 Virgo 合作组织的观测数据经 GWOSC 发布。此处截取论文时间轴 340–430 ms，重采样后绘制。
      {' '}<a className="text-link" href="https://gwosc.org/events/GW150914/" target="_blank" rel="noreferrer">原始数据</a>
      {' · '}<a className="text-link" href="https://creativecommons.org/licenses/by/4.0/" target="_blank" rel="noreferrer">CC BY 4.0</a>
    </p>
  </div>
}
