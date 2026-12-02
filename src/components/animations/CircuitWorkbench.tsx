import { useMemo, useState } from 'react'
import { Activity, Cable, Gauge, Power, Scissors, Trash2, Undo2 } from 'lucide-react'
import { BenchRecords } from './BenchRecords'
import { CircuitBoardView, pinName, type WiringTool } from './CircuitBoardView'
import { branchLayout, initialLayout, mixedLayout, movePart } from './circuitBoard'
import { fmt, Slider } from './Controls'
import { hasLead, partIds, parts, presets, shortPath, solveCircuit, type Lead, type PartId, type Terminal } from './circuitWorkbenchModel'
import './workbenches.css'

const examples = {
  series: { label:'串联示例', layout:initialLayout, task:'断开开关，观察整条回路的电流。再闭合，比较灯泡与 R₁ 两端的电压。' },
  parallel: { label:'并联示例', layout:branchLayout, task:'剪掉灯泡支路上的一根导线，观察 R₁ 支路的电流和电源的总电流。' },
  mixed: { label:'混联示例', layout:mixedLayout, task:'调大 R₂，观察并联部分的两端电压，以及灯泡亮度如何变化。' },
} as const
type Example = keyof typeof examples
const exampleIds = Object.keys(examples) as Example[]
const currentText = (value: number) => Number(value.toFixed(3)) + ' A'
const tools = [
  { id:'wire', label:'连接导线', Icon:Cable },
  { id:'meter', label:'电压表测量', Icon:Gauge },
  { id:'cut', label:'剪线', Icon:Scissors },
] as const

export function CircuitWorkbench() {
  const [leads, setLeads] = useState<readonly Lead[]>(presets.series)
  const [layout, setLayout] = useState(initialLayout)
  const [history, setHistory] = useState<(readonly Lead[])[]>([])
  const [example, setExample] = useState<Example|null>('series')
  const [voltage, setVoltage] = useState(6)
  const [r1, setR1] = useState(20)
  const [r2, setR2] = useState(10)
  const [closed, setClosed] = useState(true)
  const [powered, setPowered] = useState(true)
  const [mode, setMode] = useState<WiringTool>('wire')
  const [first, setFirst] = useState<Terminal|null>(null)
  const [probes, setProbes] = useState<Lead|null>(['lamp:a','lamp:b'])
  const [inspected, setInspected] = useState<PartId>('lamp')
  const [selectedWire, setSelectedWire] = useState<number|null>(null)
  const [message, setMessage] = useState('')
  const [records, setRecords] = useState<string[][]>([])

  const result = useMemo(()=>solveCircuit(leads,powered?voltage:0,closed,r1,r2),[leads,powered,voltage,closed,r1,r2])
  const currents = useMemo(()=>leads.map((_,i)=>result.leadCurrent(i)),[leads,result])
  const fault = useMemo(()=>result.short?shortPath(leads,closed):[],[leads,closed,result.short])
  const reading = probes ? result.measure(...probes) : null
  const amp = result.readings.ammeter.current
  const overRange = Math.abs(amp)>3+1e-8
  const status = result.short ? '电源短路，模拟读数已暂停。剪掉高亮通路中的任意一根导线后再检查。'
    : !powered ? '电源已关闭，可以调整接线。'
    : overRange ? '电流表超量程。检查它是否直接接到了电源两端。'
    : result.total>1e-8 ? '回路闭合。沿导线上的光点观察常规电流方向。'
    : '当前没有负载电流。检查开关和接线是否形成闭合通路。'
  const activeLead = selectedWire===null ? undefined : leads[selectedWire]
  const sourceReading = result.short?'—':currentText(result.total)
  const ampsReading = result.short?'—':overRange?'超量程':currentText(amp)
  const voltsReading = reading===null?'—':fmt(reading)+' V'
  const lampReading = result.short?'—':fmt(result.readings.lamp.power)+' W'
  const measured = inspected==='source'||inspected==='switch'?undefined:result.readings[inspected]
  const inspector = measured ? [
    ['端电压',result.short?'—':fmt(measured.voltage)+' V'],
    ['通过电流',result.short?'—':currentText(measured.current)],
    ['电功率',result.short?'—':fmt(measured.power)+' W'],
  ] : inspected==='source' ? [['输出设定',fmt(voltage)+' V'],['总电流',sourceReading]]
    : [['状态',closed?'闭合':'断开'],
      ['两端压差',result.measure('switch:a','switch:b')===null?'—':fmt(result.measure('switch:a','switch:b')!)+' V']]

  function load(next: Example) {
    setLeads(presets[next])
    setLayout(examples[next].layout)
    setExample(next)
    setHistory([])
    setClosed(true)
    setPowered(true)
    setVoltage(6)
    setR1(20)
    setR2(10)
    setMode('wire')
    setFirst(null)
    setProbes(['lamp:a','lamp:b'])
    setInspected('lamp')
    setSelectedWire(null)
    setMessage('')
  }

  function replaceWires(next: readonly Lead[]) {
    setHistory(stack=>[...stack,leads])
    setLeads(next)
    setSelectedWire(null)
    setFirst(null)
    setMessage('')
  }

  function selectTool(next: WiringTool) {
    setMode(next)
    setFirst(null)
    setSelectedWire(null)
    setMessage('')
  }

  function choosePin(terminal: Terminal) {
    if (mode==='cut') {
      setMessage('请直接点要拆掉的彩色导线，也可以展开导线列表。')
      return
    }
    setMessage('')
    if (terminal===first) setFirst(null)
    else if (!first) setFirst(terminal)
    else {
      if (mode==='meter') setProbes([first,terminal])
      else if (hasLead(leads,first,terminal)) setMessage('这两个接线柱已经相连。')
      else replaceWires([...leads,[first,terminal]])
      setFirst(null)
    }
  }

  function removeLead(index: number) {
    replaceWires(leads.filter((_,i)=>i!==index))
  }

  function undo() {
    const previous=history.at(-1)
    if (!previous) return
    setLeads(previous)
    setHistory(history.slice(0,-1))
    setFirst(null)
    setSelectedWire(null)
    setMessage('')
  }

  const instructions = message || (first
    ? '已选'+pinName(first)+'，请选择另一端。'
    : mode==='wire' ? '点两个端子完成连线。拖动元件可重新排布，导线会跟随。'
      : mode==='meter' ? '先点红表笔的位置，再点黑表笔的位置。'
        : '点一下彩色导线即可拆除。交叉处以接线端子为准。')

  return <div className="workbench circuit-workbench">
    <div className="bench-toolbar bench-scenarios" role="group" aria-label="载入电路示例">
      {exampleIds.map(id=><button type="button" className="btn-outline" key={id} aria-pressed={example===id}
        onClick={()=>load(id)}>{examples[id].label}</button>)}
      <button type="button" className="btn-outline" disabled={!leads.length} onClick={()=>{
        replaceWires([]);setProbes(null);setExample(null);setMode('wire')
      }}>清空接线</button>
    </div>
    <div className="bench-layout">
      <section className="bench-station" aria-label="自由接线">
        <div className="bench-station-head">
          <div className="lab-switch bench-mode" role="group" aria-label="接线工具">
            {tools.map(({id,label,Icon})=><button type="button" aria-pressed={mode===id} key={id} onClick={()=>selectTool(id)}>
              <Icon size={15} aria-hidden="true"/>{label}
            </button>)}
          </div>
          <button type="button" className="btn-outline" disabled={!history.length} onClick={undo}>
            <Undo2 size={15} aria-hidden="true"/>撤销接线
          </button>
        </div>
        <p className="bench-instructions" role="status">{instructions}</p>
        <CircuitBoardView layout={layout} leads={leads} probes={probes} currents={currents} fault={fault}
          power={result.readings.lamp.power} closed={closed} tool={mode} first={first} inspected={inspected}
          selectedWire={selectedWire} onPin={choosePin} onLead={index=>mode==='cut'?removeLead(index):setSelectedWire(index)}
          onInspect={setInspected} onMove={(part,x,y)=>setLayout(current=>movePart(current,part,x,y))}/>
        <div className="bench-legend">
          <span><i className="legend-wire"/>导线　<i className="legend-probe"/>电压表笔位置</span>
          <span>{leads.length} 根导线 · 交叉处通过端子连接</span>
        </div>
        {activeLead && <div className="bench-active-wire">
          <span>{pinName(activeLead[0])} ↔ {pinName(activeLead[1])}</span>
          <button type="button" className="btn-outline" onClick={()=>removeLead(selectedWire!)}><Trash2 size={14} aria-hidden="true"/>拆除这根</button>
        </div>}
        <p className={'bench-feedback'+(result.short||overRange?' bench-alert':'')} aria-live="polite">{status}</p>
      </section>
      <aside className="bench-console" aria-label="电路读数与控制">
        <div className="bench-console-block">
          <h3><Activity size={17} aria-hidden="true"/>实时读数</h3>
          <div className="bench-measurements">
            <div><b>电源电流</b><strong>{sourceReading}</strong></div>
            <div><b>电流表</b><strong>{ampsReading}</strong></div>
            <div><b>电压表</b><strong>{voltsReading}</strong></div>
            <div><b>灯泡功率</b><strong>{lampReading}</strong></div>
          </div>
          {probes&&<p className="bench-small">红：{pinName(probes[0])} · 黑：{pinName(probes[1])}
            {reading===null&&!result.short?'。两个探点之间的电压无法确定。':''}</p>}
        </div>
        <div className="bench-console-block">
          <div className="bench-toolbar bench-power">
            <button type="button" className="btn-outline" aria-pressed={powered} onClick={()=>setPowered(value=>!value)}>
              <Power size={15} aria-hidden="true"/>{powered?'电源开启':'电源关闭'}
            </button>
            <button type="button" className="btn-outline" aria-pressed={closed} onClick={()=>setClosed(value=>!value)}>
              {closed?'断开开关':'闭合开关'}
            </button>
          </div>
          <div className="bench-control-stack">
            <Slider label="电源电压" value={voltage} min={1} max={12} step={.5} unit="V" change={setVoltage}/>
            <Slider label="电阻 R₁" value={r1} min={2} max={60} unit="Ω" change={setR1}/>
            <Slider label="电阻 R₂" value={r2} min={2} max={60} unit="Ω" change={setR2}/>
          </div>
        </div>
        <div className="bench-console-block bench-inspector">
          <label>查看元件<select value={inspected} onChange={event=>setInspected(event.target.value as PartId)}>
            {partIds.map(part=><option key={part} value={part}>{parts[part]}</option>)}
          </select></label>
          <dl>{inspector.map(([key,value])=><div key={key}><dt>{key}</dt><dd>{value}</dd></div>)}</dl>
        </div>
      </aside>
    </div>
    {example&&<p className="bench-task"><strong>试一试</strong>　{examples[example].task}</p>}
    {leads.length>0&&<details className="bench-wires">
      <summary>已连导线（{leads.length} 根）</summary>
      <div className="bench-toolbar">
        {leads.map(([a,b],index)=><button key={a+'/'+b} type="button" className="btn-outline" onClick={()=>removeLead(index)}
          aria-label={'拆除'+pinName(a)+'与'+pinName(b)+'之间的导线'}>
          <Trash2 size={14} aria-hidden="true"/>{pinName(a)} ↔ {pinName(b)}
        </button>)}
      </div>
    </details>}
    <BenchRecords headers={['电源设定','R₁ / R₂','电源电流','表笔位置','表笔电压','灯泡功率']} rows={records}
      onRecord={()=>setRecords(rows=>[...rows,[powered?fmt(voltage)+' V':'关闭',r1+' / '+r2+' Ω',sourceReading,
        probes?pinName(probes[0])+' ↔ '+pinName(probes[1]):'—',voltsReading,lampReading]])} onClear={()=>setRecords([])}/>
    <p className="lab-note">低压直流模型。导线和闭合开关视为理想，灯丝取 10 Ω，电流表内阻取 0.05 Ω。元件读数以左端到右端为正。</p>
  </div>
}
