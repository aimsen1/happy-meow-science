import { useId, useRef, useState, type PointerEvent } from 'react'
import { clamp, fmt, pointerPosition, Slider } from './Controls'
import { interfaceAngles, media, objectHeight, screenHalfHeight, traceBench, type BenchPositions, type Medium } from './opticsWorkbenchModel'
import './workbenches.css'

type Item = keyof BenchPositions
const itemLabels: Record<Item, string> = { object: '物体', lens: '透镜', screen: '光屏' }
const defaultBench: BenchPositions = { object: 10, lens: 40, screen: 70 }
const benchModes = [
  ['lens', '单透镜光具座'], ['mirror', '平面镜反射'], ['surface', '介质界面折射'],
] as const
const opticalSetups = [
  { name: '等大实像', positions: defaultBench, lens: 'convex', focal: 15 },
  { name: '放大虚像', positions: { object: 30, lens: 40, screen: 75 }, lens: 'convex', focal: 15 },
  { name: '凹透镜成像', positions: defaultBench, lens: 'concave', focal: 15 },
] as const
const benchWidth = 525
const scale = benchWidth / 120
const axisY = 111
const benchX = (distance: number) => 26 + distance * scale
const benchY = (height: number) => axisY - height * scale
const rayColors = ['var(--orange)', 'var(--blue)', 'var(--green)']
const degrees = (angle: number) => fmt(angle) + '°'

function limits(item: Item, { object, lens, screen }: BenchPositions) {
  if (item === 'object') return [0, lens - 4] as const
  if (item === 'lens') return [object + 4, screen - 4] as const
  return [lens + 4, 120] as const
}

function arrowPath(x: number, y: number, tip: number) {
  const back = tip < y ? 8 : -8
  return 'M' + x + ' ' + y + 'V' + tip + 'M' + (x - 5) + ' ' + (tip + back) + 'L' + x + ' ' + tip + 'l5 ' + back
}

function LensBench() {
  const [positions, setPositions] = useState(defaultBench)
  const [lensType, setLensType] = useState<'convex' | 'concave'>('convex')
  const [focal, setFocal] = useState(15)
  const clip = useId()
  const dragOffset = useRef(0)
  const { u, v, screenDistance, image, magnification, rays, span, hits } = traceBench(positions, lensType === 'convex' ? focal : -focal)
  const lensX = benchX(positions.lens)
  const screenX = benchX(positions.screen)
  const lensPath = lensType === 'convex'
    ? 'M' + lensX + ' 38Q' + (lensX - 18) + ' 111 ' + lensX + ' 184Q' + (lensX + 18) + ' 111 ' + lensX + ' 38Z'
    : 'M' + (lensX - 9) + ' 38h18q-15 73 0 146h-18q15-73 0-146Z'
  const imageOnBench = image && image.x >= 0 && image.x <= 120 && Math.abs(image.height) <= 21
  const screenLabel = !hits ? '示踪光线未落在屏面上' : !image ? '平行光没有在光屏上会聚'
    : !image.real ? '虚像无法用光屏承接'
    : span <= .65 && hits === rays.length ? '光屏接近清晰成像位置' : '光屏尚未对焦'
  const size = magnification === null || Math.abs(Math.abs(magnification) - 1) < 1e-8 ? '等大'
    : Math.abs(magnification) > 1 ? '放大' : '缩小'
  const rule = image ? (image.real ? '倒立' : '正立') + size + (image.real ? '实像' : '虚像') : '出射光平行，无有限距离的像'

  function move(item: Item, distance: number) {
    setPositions(current => {
      const [min, max] = limits(item, current)
      return { ...current, [item]: clamp(Math.round(distance), min, max) }
    })
  }

  function dragStart(item: Item, event: PointerEvent<SVGGElement>) {
    dragOffset.current = pointerPosition(event).x - benchX(positions[item])
    event.currentTarget.setPointerCapture(event.pointerId)
  }

  function dragMove(item: Item, event: PointerEvent<SVGGElement>) {
    if (event.currentTarget.hasPointerCapture(event.pointerId)) {
      move(item, (pointerPosition(event).x - dragOffset.current - 26) / scale)
    }
  }

  function apply(setup: typeof opticalSetups[number]) {
    setPositions(setup.positions)
    setLensType(setup.lens)
    setFocal(setup.focal)
  }

  return <>
    <div className="bench-toolbar" role="group" aria-label="光具座示例">
      {opticalSetups.map(setup => <button type="button" className="btn-outline" key={setup.name} onClick={() => apply(setup)}>{setup.name}</button>)}
    </div>
    <p className="bench-instructions">拖动矮箭头、透镜或光屏，也可用标尺滑块定位。观察出射光会不会在屏上会聚。</p>
    <svg className="lab-canvas optics-bench" viewBox="0 0 578 238" role="img" aria-label="带长刻度的光具座与三条示踪光线">
      <defs><clipPath id={clip}><rect x="13" y="12" width="552" height="193" /></clipPath></defs>
      <path className="axis" d={'M20 ' + axisY + 'H558'} />
      <g clipPath={'url(#' + clip + ')'}>
        <path d={lensPath} className="bench-lens" />
        {[-2, -1, 1, 2].map(coefficient => {
          const position = positions.lens + coefficient * focal
          if (position < 0 || position > 120) return null
          return <g key={coefficient}><circle cx={benchX(position)} cy={axisY} r="3" fill="var(--muted)" />
            <text x={benchX(position)} y={axisY + 16} textAnchor="middle" className="label-halo">{Math.abs(coefficient) === 2 ? '2F' : 'F'}</text></g>
        })}
        {rays.map((ray, i) => {
          const end = Math.abs(ray.screenHeight) <= screenHalfHeight ? positions.screen : 120
          return <g stroke={rayColors[i]} className="bench-ray" key={ray.height}>
            <path d={'M' + benchX(positions.object) + ' ' + benchY(objectHeight) + 'L' + lensX + ' ' + benchY(ray.height) +
              'L' + benchX(end) + ' ' + benchY(ray.height + (end - positions.lens) * ray.slope)} />
            {image && !image.real && <path strokeDasharray="4 5"
              d={'M' + lensX + ' ' + benchY(ray.height) + 'L' + benchX(image.x) + ' ' + benchY(image.height)} />}
          </g>
        })}
        {imageOnBench && <path className="bench-image" strokeDasharray={!image.real || image.x > positions.screen + .25 ? '5 3' : undefined}
          d={arrowPath(benchX(image.x), axisY, benchY(image.height))} />}
        <line x1={screenX} x2={screenX} y1={benchY(screenHalfHeight)} y2={benchY(-screenHalfHeight)} className="bench-screen" />
        {rays.map((ray, index) => Math.abs(ray.screenHeight) <= screenHalfHeight &&
          <circle cx={screenX} cy={benchY(ray.screenHeight)} r="4" fill={rayColors[index]} key={ray.height} />)}
        <path className="bench-object" d={arrowPath(benchX(positions.object), axisY, benchY(objectHeight))} />
      </g>
      <path className="axis" d="M26 211H551" />
      {Array.from({ length: 13 }, (_, i) => i * 10).map(n => <g key={n}>
        <path className="axis" d={'M' + benchX(n) + ' 207v7'} />
        <text x={benchX(n)} y="231" textAnchor="middle">{n}</text>
      </g>)}
      {(['object', 'lens', 'screen'] as const).map(item => <g key={item} className="bench-drag" data-optical-item={item}
        onPointerDown={event => dragStart(item, event)} onPointerMove={event => dragMove(item, event)}>
        <rect x={benchX(positions[item]) - 16} y={item === 'object' ? 48 : 30}
          width="32" height={item === 'object' ? 88 : 167} fill="transparent" />
        <text x={benchX(positions[item])} y={item === 'lens' ? 30 : item === 'screen' ? 190 : 61}
          textAnchor="middle" className="label-halo">{itemLabels[item]}</text>
      </g>)}
    </svg>
    <div className="bench-toolbar bench-selectors">
      <label>透镜类型<select value={lensType} onChange={e => setLensType(e.target.value as typeof lensType)}>
        <option value="convex">凸透镜</option><option value="concave">凹透镜</option>
      </select></label>
    </div>
    <div className="lab-controls">
      {(['object', 'lens', 'screen'] as const).map(item => {
        const [min, max] = limits(item, positions)
        return <Slider label={itemLabels[item] + '位置'} value={positions[item]} min={min} max={max}
          unit="cm" change={value => move(item, value)} key={item} />
      })}
      <Slider label="焦距大小" value={focal} min={5} max={28} unit="cm" change={setFocal} />
    </div>
    <div className="lab-result">
      <b>{rule}</b><p>{screenLabel}</p>
      <p>物距 {fmt(u)} cm · 光屏距透镜 {fmt(screenDistance)} cm · {v === null ? '像距无有限值' : '理论像距 ' + fmt(v) + ' cm'}</p>
      {image && !imageOnBench && <p>理论像超出画面范围。</p>}
    </div>
    <p className="lab-note">标尺单位为 cm。虚像在入射侧，虚线光路为出射光的反向延长线。箭头标出理论像。</p>
  </>
}

function AngleBench({ mirror }: { mirror: boolean }) {
  const [angle, setAngle] = useState(35)
  const [from, setFrom] = useState<Medium>('air')
  const [to, setTo] = useState<Medium>('water')
  const { reflection, refraction, critical, totalReflection } = interfaceAngles(angle, from, to)
  const cx = 254, cy = 132
  const rad = (value: number) => value * Math.PI / 180
  const end = (value: number, xSign: number, ySign: number, length = 108) =>
    [cx + xSign * length * Math.sin(rad(value)), cy + ySign * length * Math.cos(rad(value))]
  const incident = end(angle, -1, -1)
  const reflected = end(reflection, 1, -1)
  const refracted = refraction === null ? null : end(refraction, 1, 1)
  const arcEnd = end(angle, -1, -1, 27)
  const line = (point: number[]) => 'M' + cx + ' ' + cy + 'L' + point.join(' ')
  const label = mirror ? '反射角等于入射角'
    : totalReflection ? '发生全反射，第二种介质内没有折射光线'
    : critical !== null && Math.abs(angle - critical) < 0.05 ? '接近临界角，折射光接近沿界面传播'
    : refraction === angle || Math.abs(refraction! - angle) < 1e-8 ? '此时传播方向不偏折'
    : refraction! < angle ? '折射光向法线偏折' : '折射光远离法线'

  function drag(event: PointerEvent<SVGGElement>) {
    if (!event.currentTarget.hasPointerCapture(event.pointerId)) return
    const point = pointerPosition(event)
    setAngle(clamp(Math.round(Math.atan2(Math.abs(point.x - cx), Math.max(2, cy - point.y)) / rad(1)), 0, 85))
  }

  return <>
    <p className="bench-instructions">拖动左侧光源改变入射角，角度从虚线法线量起。</p>
    <svg className="lab-canvas optics-bench" viewBox="0 0 508 255" role="img" aria-label={mirror ? '平面镜的入射线、反射线和法线' : '介质界面的入射线、折射线、反射线和法线'}>
      <rect x="1" y={cy} width="506" height="123" className={mirror ? 'bench-mirror-plane' : 'bench-medium'} />
      <path className="axis bench-boundary" d={'M18 ' + cy + 'H490'} />
      <path className="axis" strokeDasharray="5 5" d={'M' + cx + ' 17V239'} />
      <text x={cx + 9} y="27" className="label-halo">法线</text>
      <text x="24" y="28" className="label-halo">{mirror ? '入射侧' : media[from].label}</text>
      <text x="24" y={cy + 27} className="label-halo">{mirror ? '平面镜' : media[to].label}</text>
      <path d={line(incident)} className="bench-ray incoming" />
      <path d={line(reflected)} strokeDasharray={!mirror && !totalReflection ? '4 5' : undefined} className="bench-ray reflected" />
      {!mirror && refracted && <path d={line(refracted)} className="bench-ray refracted" />}
      {angle > 5 && <path className="bench-ray incoming" d={'M' + cx + ' ' + (cy - 27) + 'A27 27 0 0 0 ' + arcEnd.join(' ')} />}
      <circle cx={cx} cy={cy} r="3" fill="var(--ink)" />
      <g className="bench-drag" onPointerDown={event => event.currentTarget.setPointerCapture(event.pointerId)} onPointerMove={drag}>
        <circle cx={incident[0]} cy={incident[1]} r="22" fill="transparent" />
        <circle cx={incident[0]} cy={incident[1]} r="8" className="bench-light" />
      </g>
    </svg>
    {!mirror && <div className="bench-toolbar bench-selectors">
      <label>入射介质<select value={from} onChange={e => setFrom(e.target.value as Medium)}>
        {Object.entries(media).map(([id, value]) => <option key={id} value={id}>{value.label}</option>)}
      </select></label>
      <label>另一侧介质<select value={to} onChange={e => setTo(e.target.value as Medium)}>
        {Object.entries(media).map(([id, value]) => <option key={id} value={id}>{value.label}</option>)}
      </select></label>
      <button className="btn-outline" type="button" onClick={() => { setFrom('glass'); setTo('air'); setAngle(50) }}>全反射示例</button>
    </div>}
    <div className="lab-controls"><Slider label="入射角" min={0} max={85} value={angle} unit="°" change={setAngle} /></div>
    <div className="lab-result">
      <b>{label}</b>
      <p>入射角 {degrees(angle)} · 反射角 {degrees(reflection)}
        {!mirror && refraction !== null && ' · 折射角 ' + degrees(refraction)}
        {!mirror && critical !== null && ' · 临界角 ' + degrees(critical)}</p>
    </div>
    <p className="lab-note">橙线为入射光，蓝线为反射光，青线为折射光。线条只表示方向。</p>
  </>
}

export function OpticsWorkbench() {
  const [mode, setMode] = useState<typeof benchModes[number][0]>('lens')
  return <div className="workbench">
    <div className="lab-switch" role="group" aria-label="光路实验类型">
      {benchModes.map(([id, name]) => <button type="button" key={id} aria-pressed={mode === id} onClick={() => setMode(id)}>{name}</button>)}
    </div>
    {mode === 'lens' ? <LensBench /> : <AngleBench key={mode} mirror={mode === 'mirror'} />}
  </div>
}
