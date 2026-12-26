import { useState } from 'react'
import { fullereneMass, jupiterObservations, type JupiterObservation } from '../data/history/observations'
import './historyObservations.css'

const center = 284
const arcminuteWidth = 17

function JovianRow({ record, y }: { record: JupiterObservation; y: number }) {
  return <g>
    <line className="history-observation-grid" x1="32" y1={y} x2="536" y2={y}/>
    {record.offsets ? <>
      <circle className="history-observation-planet" cx={center} cy={y} r="8"/>
      {record.offsets.map(offset => <circle key={offset} className="history-observation-moon"
        cx={center + offset * arcminuteWidth} cy={y} r="3.6"/>)}
    </> : <text className="history-observation-text" x={center} y={y - 12} textAnchor="middle">云遮 · 无观测</text>}
  </g>
}

function summarize(record: JupiterObservation) {
  if (!record.offsets) return record.label + '天有云，记录缺失。'
  const east = record.offsets.filter(offset => offset < 0).length
  return record.label + '，东侧 ' + east + ' 个光点，西侧 ' + (record.offsets.length - east) + ' 个光点。'
}

export function GalileoObservationComparison() {
  const [reference, ...comparisons] = jupiterObservations
  const [selected, setSelected] = useState(0)
  const record = comparisons[selected]

  return <figure className="history-observation">
    <figcaption><strong>《星际信使》· 1610 年 2 月的木星观测</strong>
      <p>把木星对齐，比较原书同一页上的记录。横向距离按原文给出的角分重绘。</p>
    </figcaption>
    <div className="history-observation-options" role="group" aria-label="选择对照记录">
      {comparisons.map((item, index) => <button key={item.label} type="button" className="btn-outline"
        aria-pressed={index === selected} onClick={() => setSelected(index)}>{item.label}</button>)}
    </div>
    <svg viewBox="0 0 568 176" role="img" aria-label={summarize(reference) + summarize(record)}>
      <text className="history-observation-text" x="36" y="29">东</text>
      <text className="history-observation-text" x={center} y="29" textAnchor="middle">木星</text>
      <text className="history-observation-text" x="532" y="29" textAnchor="end">西</text>
      <line className="history-observation-axis" x1={center} y1="40" x2={center} y2="170"/>
      <text className="history-observation-text" x="36" y="62">{reference.label}</text>
      <JovianRow record={reference} y={82}/>
      <text className="history-observation-text" x="36" y="120">{record.label}</text>
      <JovianRow record={record} y={155}/>
    </svg>
    <p className="history-observation-reading"><span aria-live="polite">{summarize(record)}</span><small>图中实心点代表光点。角分是角度单位，1° = 60 角分。</small></p>
  </figure>
}

const firstCount = 45
const lastCount = 75
const massX = (mass: number) => 40 + (mass / fullereneMass.carbon12 - firstCount) * 16

export function FullereneMassComparison() {
  const [atomCount, setAtomCount] = useState(55)
  const candidateMass = atomCount * fullereneMass.carbon12
  const matches = candidateMass === fullereneMass.observed

  return <figure className="history-observation">
    <figcaption><strong>把候选质量和历史峰位对齐</strong>
      <p>取一个碳-12 原子的质量为 12 u。调节原子个数，观察估算质量在横轴上的位置。</p>
    </figcaption>
    <label className="history-observation-slider">
      <span>候选碳原子数 <strong>{atomCount} 个</strong></span>
      <input type="range" min={firstCount} max={lastCount} step={1} value={atomCount}
        aria-label="候选碳原子数" aria-valuetext={atomCount + ' 个，质量 ' + candidateMass + ' u'}
        onChange={event => setAtomCount(event.currentTarget.valueAsNumber)}/>
    </label>
    <svg viewBox="0 0 560 156" role="img"
      aria-label={'1985 年记录的峰位为 720 u，候选质量为 ' + candidateMass + ' u'}>
      <line className="history-observation-axis" x1="40" y1="98" x2="520" y2="98"/>
      {[540, 630, 720, 810, 900].map(mass => <g key={mass}>
        <line className="history-observation-grid" x1={massX(mass)} y1="98" x2={massX(mass)} y2="105"/>
        <text className="history-observation-text" x={massX(mass)} y="130" textAnchor="middle">{mass}</text>
      </g>)}
      <text className="history-observation-text" x="520" y="151" textAnchor="end">质量 / u</text>
      <text className="history-observation-text" x={massX(fullereneMass.observed)} y="27" textAnchor="middle">实测峰位</text>
      <line className="history-observation-peak" x1={massX(fullereneMass.observed)} y1="38" x2={massX(fullereneMass.observed)} y2="98"/>
      <circle className="history-observation-candidate" cx={massX(candidateMass)} cy="98" r="7"/>
    </svg>
    <p className="history-observation-reading">{atomCount} × 12 u = <strong>{candidateMass} u</strong> · {matches ? '与记录峰位一致' : '与记录峰位相差 ' + Math.abs(candidateMass - fullereneMass.observed) + ' u'}
      <small>u 是原子质量单位。图中竖线标出实测峰位，圆点标出候选质量。</small>
    </p>
  </figure>
}

export function DeclinationComparison() {
  const [angle, setAngle] = useState(0)
  const tilt = Math.abs(angle) + '°'
  const reading = angle === 0 ? '正北、正南' : angle > 0
    ? '北偏东 ' + tilt + '，南偏西 ' + tilt
    : '北偏西 ' + tilt + '，南偏东 ' + tilt
  const value = (angle > 0 ? '+' : '') + angle + '°'
  return <figure className="history-observation">
    <figcaption><strong>地理南北线与磁针</strong>
      <p>教学示意 · 虚线固定。把下端调向东，留意带圆点的指北端。可用方向键每次调 1°。</p>
    </figcaption>
    <svg viewBox="0 0 240 240" style={{ maxWidth: '18rem' }} role="img" aria-label={'磁针指向' + reading}>
      <circle cx="120" cy="120" r="90" fill="none" className="history-observation-grid"/>
      <path d="M120 26V214 M30 120H210" className="history-observation-axis" strokeWidth="2"/>
      <g textAnchor="middle" fill="var(--ink)" fontSize="16">
        <text x="120" y="19">北</text><text x="120" y="236">南</text>
        <text x="14" y="126">西</text><text x="226" y="126">东</text>
      </g>
      <g transform={'rotate(' + angle + ' 120 120)'}>
        <path d="M111 120L120 43L129 120Z" fill="var(--brand)"/>
        <circle cx="120" cy="43" r="5" fill="var(--brand)"/>
        <path d="M111 120L120 197L129 120Z" fill="var(--ink)"/>
        <circle cx="120" cy="120" r="5" className="history-observation-candidate"/>
      </g>
    </svg>
    <label className="history-observation-slider">
      <span>磁偏角（西负东正）<strong>{value}</strong></span>
      <input type="range" min="-30" max="30" step="1" value={angle} aria-label="磁偏角"
        aria-valuetext={value + '，' + reading} onChange={event => setAngle(event.currentTarget.valueAsNumber)}/>
    </label>
    <p className="history-observation-reading">{reading}</p>
  </figure>
}
