import { useMemo, useState } from 'react'
import { RotateCcw, Trash2, Undo2 } from 'lucide-react'
import { fmt, Slider } from './Controls'
import { hasLead, partIds, parts, presets, solveCircuit, type Lead, type PartId, type Terminal } from './circuitWorkbenchModel'
import './workbenches.css'

const layouts: Record<PartId, readonly [number, number]> = {
  source: [145, 66], switch: [375, 66],
  lamp: [145, 156], resistor1: [375, 156],
  resistor2: [145, 246], ammeter: [375, 246],
}
const presetChoices = [
  ['series', '串联示例'], ['parallel', '并联示例'], ['mixed', '混联示例'],
] as const
const wireColors = ['var(--blue)', 'var(--orange)', 'var(--green)']
const currentText = (value: number) => Number(value.toFixed(3)) + ' A'

function pinName(terminal: Terminal) {
  const [part, side] = terminal.split(':') as [PartId, 'a' | 'b']
  if (part === 'source') return side === 'a' ? '电源正极' : '电源负极'
  return parts[part] + (side === 'a' ? '左端' : '右端')
}

function pinPosition(terminal: Terminal) {
  const [part, side] = terminal.split(':') as [PartId, 'a' | 'b']
  const [x, y] = layouts[part]
  const direction = side === 'a' ? -1 : 1
  return [x + direction * 77, y, direction] as const
}

function leadPath([a, b]: Lead, index: number) {
  const [ax, ay, ad] = pinPosition(a)
  const [bx, by, bd] = pinPosition(b)
  if (ay === by && ad !== bd && (bx - ax) * ad > 0) {
    return 'M' + ax + ' ' + ay + 'H' + bx
  }
  const lane = index % 4
  const offset = 20 + lane * 4
  const out = ax + ad * offset
  const into = bx + bd * offset
  if (out === into) return 'M' + ax + ' ' + ay + 'H' + out + 'V' + by + 'H' + bx
  const cross = Math.min(ay, by) + 42 + lane * 4
  return 'M' + ax + ' ' + ay + 'H' + out + 'V' + cross + 'H' + into + 'V' + by + 'H' + bx
}

function Symbol({ part, closed, power }: { part: PartId; closed: boolean; power: number }) {
  if (part === 'source') return <>
    <path d="M-77 0H-5m10 0H77M-5-19v38M5-11v22" />
    <text x="-25" y="-9">+</text><text x="23" y="-9">−</text>
  </>
  if (part === 'switch') return <>
    <path d="M-77 0h61m32 0h61" /><path d={closed ? 'M-16 0H16' : 'M-16 0L12-17'} />
    <circle cx="-16" r="3" /><circle cx="16" r="3" />
  </>
  if (part === 'lamp') return <>
    <circle r="28" className="bench-lamp-glow" opacity={Math.min(.8, Math.sqrt(power) / 2.8)} />
    <path d="M-77 0h60m34 0h60" /><circle r="17" className={power > 1e-8 ? 'bench-lamp-lit' : undefined} />
    <path d="M-11-11l22 22m-22 0l22-22" />
  </>
  if (part === 'ammeter') return <>
    <path d="M-77 0h60m34 0h60" /><circle r="17" /><text y="5">A</text>
  </>
  return <><path d="M-77 0h51m52 0h51" /><rect x="-26" y="-9" width="52" height="18" rx="2" /></>
}

export function CircuitWorkbench() {
  const [leads, setLeads] = useState<readonly Lead[]>(presets.series)
  const [voltage, setVoltage] = useState(6)
  const [r1, setR1] = useState(20)
  const [r2, setR2] = useState(10)
  const [closed, setClosed] = useState(true)
  const [mode, setMode] = useState<'wire' | 'meter'>('wire')
  const [first, setFirst] = useState<Terminal | null>(null)
  const [probes, setProbes] = useState<Lead | null>(['lamp:a', 'lamp:b'])
  const [message, setMessage] = useState('')
  const result = useMemo(() => solveCircuit(leads, voltage, closed, r1, r2), [leads, voltage, closed, r1, r2])
  const reading = probes ? result.measure(...probes) : null
  const amp = result.readings.ammeter.current
  const overRange = Math.abs(amp) > 3 + 1e-8
  const status = result.short ? '电源短路，模拟读数已暂停。请拆除直连电源两极的通路。'
    : overRange ? '电流表超量程。先检查电流表是否误接到电源两端。'
    : result.total > 1e-8 ? '电源与至少一条负载通路闭合。'
    : '当前没有负载电流。检查开关和接线是否形成闭合通路。'

  function load(example: keyof typeof presets | null) {
    setLeads(example ? presets[example] : [])
    setClosed(Boolean(example))
    setVoltage(6)
    setR1(20)
    setR2(10)
    setMode('wire')
    setFirst(null)
    setProbes(example ? ['lamp:a', 'lamp:b'] : null)
    setMessage('')
  }

  function chooseMode(next: typeof mode) {
    setMode(next)
    setFirst(null)
    setMessage('')
  }

  function choosePin(terminal: Terminal) {
    setMessage('')
    if (terminal === first) {
      setFirst(null)
      return
    }
    if (!first) {
      setFirst(terminal)
      return
    }
    if (mode === 'meter') setProbes([first, terminal])
    else if (hasLead(leads, first, terminal)) setMessage('这两个接线柱已经相连。')
    else setLeads(current => [...current, [first, terminal]])
    setFirst(null)
  }

  function removeLead(index: number) {
    setLeads(current => current.filter((_, i) => i !== index))
    setFirst(null)
    setMessage('')
  }

  const instructions = message || (first
    ? '已选' + pinName(first) + '，请选择另一个接线柱。'
    : mode === 'wire' ? '依次点两个接线柱连线。导线只在接线柱处相连，可在下方拆线。'
      : '依次点红表笔、黑表笔所接的端点，读数为红端电势减黑端电势。')

  return <div className="workbench">
    <div className="bench-toolbar" role="group" aria-label="载入电路示例">
      {presetChoices.map(([id, name]) => <button type="button" className="btn-outline" key={id} onClick={() => load(id)}>{name}</button>)}
      <button type="button" className="btn-outline" onClick={() => load(null)}><RotateCcw size={15} aria-hidden="true" />清空接线</button>
    </div>
    <div className="bench-toolbar">
      <div className="lab-switch" role="group" aria-label="接线操作">
        <button type="button" aria-pressed={mode === 'wire'} onClick={() => chooseMode('wire')}>连接导线</button>
        <button type="button" aria-pressed={mode === 'meter'} onClick={() => chooseMode('meter')}>电压表测量</button>
      </div>
      <button type="button" className="btn-outline" aria-pressed={closed} onClick={() => setClosed(value => !value)}>
        {closed ? '断开开关' : '闭合开关'}
      </button>
    </div>
    <p className="bench-instructions" role="status">{instructions}</p>
    <div className="bench-stage">
      <svg className="lab-canvas circuit-bench" viewBox="0 0 520 310" role="group" aria-label="电路接线板">
        {leads.map((lead, index) => <path key={lead.join('/')} d={leadPath(lead, index)} className="bench-lead"
          stroke={wireColors[index % wireColors.length]} aria-hidden="true" />)}
        {probes && <path d={leadPath(probes, 3)} className="bench-lead bench-probe" aria-hidden="true" />}
        {partIds.map(part => {
          const [x, y] = layouts[part]
          const branch = part === 'source' || part === 'switch' ? undefined : result.readings[part]
          return <g transform={'translate(' + x + ' ' + y + ')'} key={part}>
            <rect className="bench-part-card" x="-57" y="-30" width="114" height="69" rx="10" />
            <g className="bench-symbol"><Symbol part={part} closed={closed} power={result.readings.lamp.power} /></g>
            <text className="bench-caption" y="34">{parts[part]}</text>
            {branch && Math.abs(branch.current) > 1e-8 &&
              <text className="bench-direction" x={branch.current > 0 ? -45 : 45} y="-10" aria-hidden="true">{branch.current > 0 ? '→' : '←'}</text>}
          </g>
        })}
        {partIds.flatMap(part => (['a', 'b'] as const).map(side => {
          const terminal = `${part}:${side}` as Terminal
          const [x, y] = pinPosition(terminal)
          const probe = probes?.indexOf(terminal)
          return <g className="bench-terminal" key={terminal} role="button" tabIndex={0}
            aria-label={pinName(terminal)} aria-pressed={first === terminal} transform={'translate(' + x + ' ' + y + ')'}
            onClick={() => choosePin(terminal)} onKeyDown={event => {
              if (event.key === 'Enter' || event.key === ' ') {
                event.preventDefault()
                choosePin(terminal)
              }
            }}>
            <circle className="bench-terminal-hit" r="23" fill="transparent" />
            <circle className="bench-terminal-ring" r="8" />
            {probe !== undefined && probe >= 0 &&
              <text className={'bench-caption probe-' + probe} y="-15" aria-hidden="true">{probe === 0 ? '红' : '黑'}</text>}
          </g>
        }))}
      </svg>
      <div className="bench-stage-readout">
        <div className="lab-readout bench-measurements">
          <div><b>电源电流</b>{result.short ? '—' : currentText(result.total)}</div>
          <div><b>电流表</b>{result.short ? '—' : overRange ? '超量程' : currentText(amp)}</div>
          <div><b>电压表</b>{reading === null ? '—' : fmt(reading) + ' V'}</div>
          <div><b>灯泡功率</b>{result.short ? '—' : fmt(result.readings.lamp.power) + ' W'}</div>
        </div>
        <p className={'bench-instructions' + (result.short || overRange ? ' bench-alert' : '')} aria-live="polite">
          {status} {probes && !result.short && reading === null ? '表笔所在的两组节点之间没有可确定的电压。' : ''}
        </p>
      </div>
    </div>
    <div className="lab-controls">
      <Slider label="电源电压" value={voltage} min={1} max={12} step={.5} unit="V" change={setVoltage} />
      <Slider label="电阻 R₁" value={r1} min={2} max={60} unit="Ω" change={setR1} />
      <Slider label="电阻 R₂" value={r2} min={2} max={60} unit="Ω" change={setR2} />
    </div>
    {leads.length > 0 && <details className="bench-wires">
      <summary>已连导线（{leads.length} 根）</summary>
      <div className="bench-toolbar">
        <button type="button" className="btn-outline" onClick={() => removeLead(leads.length - 1)}><Undo2 size={15} aria-hidden="true" />拆掉最后一根</button>
        {leads.map(([a, b], index) => <button key={a + '/' + b} type="button" className="btn-outline" onClick={() => removeLead(index)}
          aria-label={'拆除' + pinName(a) + '与' + pinName(b) + '之间的导线'}>
          <Trash2 size={14} aria-hidden="true" />{pinName(a)} ↔ {pinName(b)}
        </button>)}
      </div>
    </details>}
    <p className="lab-note">低压直流模型。导线和闭合开关视为理想，灯丝取 10 Ω，电流表串联内阻取 0.05 Ω。元件旁的箭头表示常规电流方向。</p>
  </div>
}
