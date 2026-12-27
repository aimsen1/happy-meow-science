import { bounds, chord, intervalIntegers, mirrorDistance, pascal, studio, views } from '../components/animations/MathStudio'
import { describe, expect, it, vi } from 'vitest'
import { act, fireEvent, render, screen, within } from '@testing-library/react'
import { models } from '../data/physics/models'
import { createLab } from '../components/animations/PhysicsBench'
import { lensResult } from '../components/animations/Lens'
import { circuitResult } from '../components/animations/Circuit'
import { Parabola } from '../components/animations/Parabola'
import { Conservation } from '../components/animations/Conservation'
import { registry } from '../components/animations/registry'
import { catalog } from '../lib/catalog'
import { elements,shells } from '../data/chemistry/elements'
import { BuoyancyLab, MotionLab, leverTorques } from '../components/animations/PhysicsExperiments'
import { DilutionLab, IndicatorLab } from '../components/animations/ChemistryExperiments'
import { CircuitWorkbench } from '../components/animations/CircuitWorkbench'
import { type Lead, presets, shortPath, solveCircuit } from '../components/animations/circuitWorkbenchModel'
import { initialLayout, movePart, routeLeads } from '../components/animations/circuitBoard'
import { OpticsWorkbench } from '../components/animations/OpticsWorkbench'
import { interfaceAngles, traceBench } from '../components/animations/opticsWorkbenchModel'
import { FrequencyLab } from '../components/animations/FrequencyLab'
import { dieFrame, type DieFace } from '../components/animations/diceMotion'
import { DensityLab } from '../components/animations/DensityLab'
import { hydrostaticReading, PressureLab } from '../components/animations/PressureLab'
import { MeltingLab, thermalReading } from '../components/animations/MeltingLab'
import { buildCongruenceScene, ssaSolutions, TriangleCongruenceLab } from '../components/animations/TriangleCongruenceLab'
import { circleAngles, CircleAngleLab } from '../components/animations/CircleAngleLab'
import { hyperbolaMetrics, InverseProportionLab } from '../components/animations/InverseProportionLab'
import { evaluateGasPrep, GasPrepLab } from '../components/animations/GasPrepLab'
import { solubilityAt, solutionState, SolubilityLab } from '../components/animations/SolubilityLab'
import { neutralizationState, NeutralizationLab } from '../components/animations/NeutralizationLab'

describe('实验模型',()=>{
  it('每个注册实验均有章节入口',()=>{
    expect(Object.keys(registry)).toHaveLength(46)
    for(const id of Object.keys(registry))expect(catalog.some(r=>r.section.animationIds.includes(id))).toBe(true)
  })
  it('气体制取实验能识别发生装置与收集方法正误并记录方案', () => {
    expect(evaluateGasPrep('co2-caco3', 'solid-liquid', 'upward-air').valid).toBe(true)
    expect(evaluateGasPrep('co2-caco3', 'solid-liquid', 'water').valid).toBe(false)
    expect(evaluateGasPrep('o2-kmno4', 'solid-heat', 'water').valid).toBe(true)
    expect(evaluateGasPrep('h2-zn', 'solid-liquid', 'downward-air').valid).toBe(true)
    render(<GasPrepLab />)
    expect(screen.getAllByText(/装置匹配正确/)[0]).toBeVisible()
    fireEvent.change(screen.getByRole('combobox', { name: '收集方法' }), { target: { value: 'water' } })
    expect(screen.getAllByText(/不能用排水法收集/)[0]).toBeVisible()
    fireEvent.click(screen.getByRole('button', { name: '记录装置方案' }))
    expect(within(screen.getByRole('table', { name: '最近 8 组制气装置对照记录' })).getByText('需调整')).toBeVisible()
  })
  it('溶解度实验计算各温度溶解度、析晶量与质量分数，支持降温对照', () => {
    expect(solubilityAt('kno3', 60)).toBe(110)
    expect(solubilityAt('kno3', 20)).toBe(31.6)
    expect(solutionState('kno3', 60, 80).status).toBe('不饱和溶液')
    expect(solutionState('kno3', 20, 80)).toMatchObject({ undissolved: 48.4, status: '饱和溶液（有未溶晶体）' })
    render(<SolubilityLab />)
    expect(screen.getByText('不饱和溶液')).toBeVisible()
    fireEvent.click(screen.getByRole('button', { name: '降温至 20 ℃' }))
    expect(screen.getByText('饱和溶液（有未溶晶体）')).toBeVisible()
    fireEvent.click(screen.getByRole('button', { name: '记录一组读数' }))
    expect(within(screen.getByRole('table', { name: '最近 8 组溶解度与析晶对照' })).getByText('20 ℃')).toBeVisible()
  })
  it('酸碱中和实验在 10 mL 处恰好中和 pH=7，过量呈酸性并可记录', () => {
    expect(neutralizationState(0).ph).toBeGreaterThan(12)
    expect(neutralizationState(10)).toMatchObject({ ph: 7.0, soluteText: '仅含 NaCl' })
    expect(neutralizationState(16)).toMatchObject({ soluteText: 'HCl 与 NaCl' })
    expect(neutralizationState(16).ph).toBeLessThan(3)
    render(<NeutralizationLab />)
    fireEvent.click(screen.getByRole('button', { name: '跳到恰好中和（10 mL）' }))
    expect(screen.getByText('仅含 NaCl')).toBeVisible()
    fireEvent.click(screen.getByRole('button', { name: '记录当前滴加点' }))
    expect(within(screen.getByRole('table', { name: '最近 8 组酸碱中和 pH 记录' })).getByText('10 mL')).toBeVisible()
  })
  it('三角形全等判定实验在 SSA 模式下展示双解反例、支持切换对比，且极限参数下不越界', () => {
    expect(ssaSolutions(6, 4, 30).count).toBe(2)
    expect(ssaSolutions(6, 3, 30).count).toBe(1)
    expect(ssaSolutions(6, 2, 30).count).toBe(0)
    for (const scene of [
      buildCongruenceScene('ASA', 8, 4, 7, 80, 85),
      buildCongruenceScene('SSA', 8, 8, 7, 15, 55),
      buildCongruenceScene('SSA', 8, 8, 7, 80, 55),
      buildCongruenceScene('SSS', 8, 8, 3, 32, 55),
    ]) {
      expect(scene.count).toBeGreaterThanOrEqual(1)
      for (const t of scene.triangles) {
        for (const p of [t.a, t.b, t.c]) {
          expect(p.x).toBeGreaterThanOrEqual(30)
          expect(p.x).toBeLessThanOrEqual(400)
          expect(p.y).toBeGreaterThanOrEqual(30)
          expect(p.y).toBeLessThanOrEqual(220)
        }
      }
    }
    render(<TriangleCongruenceLab />)
    expect(screen.getByText('2 个')).toBeVisible()
    expect(screen.getByRole('button', { name: '只看 △ABC₁' })).toBeVisible()
    fireEvent.click(screen.getByRole('button', { name: '只看 △ABC₂' }))
    fireEvent.click(screen.getByRole('button', { name: '记录当前组合' }))
    const table = screen.getByRole('table', { name: '最近 8 组全等条件对照' })
    expect(within(table).getByText('SSA')).toBeVisible()
    fireEvent.change(screen.getByRole('combobox', { name: '判定条件模式' }), { target: { value: 'SAS' } })
    expect(screen.getByText('1 个')).toBeVisible()
  })
  it('圆心角与圆周角实验满足同弧一半、直径直角与劣弧互补关系并可记录', () => {
    expect(circleAngles(110, 260)).toMatchObject({ inscribedDeg: 55, onMajorArc: true, isDiameter: false })
    expect(circleAngles(180, 260)).toMatchObject({ inscribedDeg: 90, isDiameter: true })
    expect(circleAngles(110, 90)).toMatchObject({ inscribedDeg: 125, onMajorArc: false })
    render(<CircleAngleLab />)
    expect(screen.getByText('55°')).toBeVisible()
    fireEvent.click(screen.getByRole('button', { name: '设为直径（180°）' }))
    expect(screen.getByText('90°')).toBeVisible()
    fireEvent.click(screen.getByRole('button', { name: '记录一组读数' }))
    expect(within(screen.getByRole('table', { name: '最近 8 组圆周角与圆心角对照' })).getByText('90°')).toBeVisible()
  })
  it('反比例函数实验验证动点围成的矩形与三角形面积恒定不变并可记录', () => {
    expect(hyperbolaMetrics(6, 2)).toEqual({ y: 3, rectArea: 6, triArea: 3, quadrant: '第一象限' })
    expect(hyperbolaMetrics(-8, 4)).toEqual({ y: -2, rectArea: 8, triArea: 4, quadrant: '第四象限' })
    render(<InverseProportionLab />)
    expect(screen.getByText('(2, 3) · 第一象限')).toBeVisible()
    fireEvent.click(screen.getByRole('button', { name: '记录一组读数' }))
    fireEvent.change(screen.getByRole('slider', { name: '动点横坐标 x' }), { target: { value: '3' } })
    expect(screen.getByText('(3, 2) · 第一象限')).toBeVisible()
    fireEvent.click(screen.getByRole('button', { name: '记录一组读数' }))
    const table = screen.getByRole('table', { name: '最近 8 组双曲线动点面积对照' })
    expect(within(table).getAllByText('6')).toHaveLength(4)
  })
  it('密度台以排水差和液体质量差计算密度，改样品后重置步骤', () => {
    render(<DensityLab/>)
    expect(screen.getByRole('button',{name:/浸没后读数/})).toBeDisabled()
    fireEvent.click(screen.getByRole('button',{name:/读量筒初值/}))
    fireEvent.click(screen.getByRole('button',{name:/浸没后读数/}))
    expect(screen.getByText('60 mL')).toBeVisible()
    fireEvent.click(screen.getByRole('button',{name:'核对计算'}))
    expect(screen.getByText(/2.7 g\/cm³/)).toBeVisible()
    fireEvent.click(screen.getByRole('button',{name:'测液体'}))
    fireEvent.change(screen.getByRole('combobox',{name:'选择样品'}),{target:{value:'2'}})
    fireEvent.click(screen.getByRole('button',{name:/倒入并读量筒/}))
    fireEvent.click(screen.getByRole('button',{name:/称杯和余液/}))
    expect(screen.queryByText(/2.7 g\/cm³/)).toBeNull()
    fireEvent.click(screen.getByRole('button',{name:'核对计算'}))
    expect(screen.getByText(/1.2 g\/cm³/)).toBeVisible()
  })
  it('液体压强随深度、密度改变，探头转向时不变，记录保留各次条件', () => {
    expect(hydrostaticReading(1200,24)).toEqual({pressure:2880,difference:28.8})
    expect(hydrostaticReading(1000,0)).toEqual({pressure:0,difference:0})
    render(<PressureLab/>)
    const select = screen.getByRole('combobox',{name:'薄膜朝向'})
    expect(screen.getByText('800 Pa')).toBeVisible()
    fireEvent.click(screen.getByRole('button',{name:'记录一组读数'}))
    fireEvent.change(select,{target:{value:'0'}})
    fireEvent.click(screen.getByRole('button',{name:'记录一组读数'}))
    const table = screen.getByRole('table',{name:'最近 8 组对照读数'})
    expect(within(table).getAllByText('800 Pa')).toHaveLength(2)
    fireEvent.change(screen.getByRole('slider',{name:'探头深度'}),{target:{value:'12'}})
    expect(screen.getByText('1200 Pa')).toBeVisible()
    fireEvent.click(screen.getByRole('button',{name:'清空记录'}))
    expect(screen.queryByRole('table')).toBeNull()
  })
  it('晶体熔化有温度平台，高功率缩短平台用时，非晶体对照可记录', () => {
    expect(thermalReading('ice',6,80)).toEqual({temperature:0,phase:'固液共存',fraction:.5})
    expect(thermalReading('ice',6,120).temperature).toBe(2)
    expect(thermalReading('model',6,80).temperature).toBe(2)
    render(<MeltingLab/>)
    fireEvent.change(screen.getByRole('slider',{name:'加热进度'}),{target:{value:'33'}})
    expect(screen.getByText('固液共存')).toBeVisible()
    fireEvent.click(screen.getByRole('button',{name:'保存虚线对照'}))
    fireEvent.click(screen.getByRole('button',{name:'非晶体模型'}))
    expect(screen.getByText('虚线对照：冰（晶体） · 80 W')).toBeVisible()
    fireEvent.change(screen.getByRole('slider',{name:'加热进度'}),{target:{value:'33'}})
    fireEvent.click(screen.getByRole('button',{name:'记录当前温度'}))
    expect(within(screen.getByRole('table',{name:'最近 8 次温度记录'})).getByText('逐渐软化')).toBeVisible()
  })
  it.each([[30,15],[20,20],[15,30],[10,null],[5,-10]])('物距 %s 的像距为 %s', (u,v)=>{
    expect(lensResult(u!,10).v).toBe(v)
  })
  it('无电压、串联、并联遵守电流与功率关系',()=>{
    expect(circuitResult(true,0,8).power).toBe(0)
    expect(circuitResult(false,6,20)).toMatchObject({total:.2,lampU:2})
    const p=circuitResult(true,6,20)
    expect(p.total).toBeCloseTo(.9);expect(p.power).toBeCloseTo(3.6)
  })
  it('自由接线的串联分压、并联分流和混联读数都符合结点方程',()=>{
    const series=solveCircuit(presets.series,6,true,20,10)
    expect(series.total).toBeCloseTo(6/30.05,8)
    expect(series.readings.lamp.current).toBeCloseTo(series.readings.resistor1.current,8)
    expect(series.measure('lamp:a','lamp:b')).toBeCloseTo(10*series.total,8)
    expect(series.measure('lamp:b','lamp:a')).toBeCloseTo(-10*series.total,8)
    const parallel=solveCircuit(presets.parallel,6,true,20,10)
    expect(parallel.total).toBeCloseTo(parallel.readings.lamp.current+parallel.readings.resistor1.current,8)
    expect(parallel.readings.lamp.voltage).toBeCloseTo(parallel.readings.resistor1.voltage,8)
    const mixed=solveCircuit(presets.mixed,6,true,20,10)
    expect(mixed.total).toBeCloseTo(6/(10.05+20/3),8)
    expect(mixed.total).toBeCloseTo(mixed.readings.resistor2.current,8)
  })
  it('处理孤立端点、开路、灯泡旁路和电源短路',()=>{
    const open=solveCircuit(presets.series,6,false,20,10)
    expect(open.total).toBeCloseTo(0,8)
    expect(open.measure('switch:a','switch:b')).toBeCloseTo(6,8)
    expect(open.measure('resistor2:b','source:a')).toBeNull()
    const bypass: Lead=['lamp:a','lamp:b']
    const bypassed=solveCircuit([...presets.series,bypass],6,true,20,10)
    expect(bypassed.readings.lamp.power).toBe(0)
    expect(bypassed.total).toBeCloseTo(6/20.05,8)
    const short=solveCircuit([['source:a','switch:a'],['switch:b','source:b']],6,true,20,10)
    expect(short.short).toBe(true)
    expect(short.measure('source:a','source:b')).toBeNull()
  })
  it('有唯一分流路径的导线支持带方向电流，理想导线环路不捏造电流分配',()=>{
    const parallel=solveCircuit(presets.parallel,6,true,20,10)
    const series=solveCircuit(presets.series,6,true,20,10)
    expect(series.leadCurrent(0)).toBeCloseTo(series.total,8)
    expect(parallel.leadCurrent(3)).toBeCloseTo(parallel.readings.resistor1.current,8)
    const cycle:Lead[]=[['source:a','lamp:a'],['lamp:a','switch:a'],['switch:a','source:a'],['lamp:b','source:b']]
    expect(solveCircuit(cycle,6,false,20,10).leadCurrent(0)).toBeNull()
    const fault:Lead[]=[['source:a','switch:a'],['switch:b','source:b'],['resistor2:a','ammeter:a']]
    expect(shortPath(fault,true)).toEqual([0,1])
    expect(shortPath(fault,false)).toEqual([])
  })
  it('移动元件后重算线径，并保留元件碰撞边界',()=>{
    const moved=movePart(initialLayout,'lamp',49,22)
    expect(moved).not.toBe(initialLayout)
    expect(routeLeads(presets.series,moved)).not.toEqual(routeLeads(presets.series,initialLayout))
    expect(movePart(moved,'lamp',30,7)).toBe(moved)
  })
  it('电路台可用键盘接线，识别短路和超量程，并能拆除导线',()=>{
    render(<CircuitWorkbench/>)
    expect(screen.getByText('电源电流').parentElement).toHaveTextContent('0.2 A')
    fireEvent.click(screen.getByRole('button',{name:'清空接线'}))
    const pin=(name:string)=>screen.getByRole('button',{name})
    fireEvent.keyDown(pin('电源正极'),{key:'Enter'})
    fireEvent.keyDown(pin('电源负极'),{key:' '})
    expect(screen.getByText(/电源短路，模拟读数已暂停/)).toBeVisible()
    fireEvent.click(screen.getByText('已连导线（1 根）'))
    fireEvent.click(screen.getByRole('button',{name:'拆除电源正极与电源负极之间的导线'}))
    expect(screen.getByText(/当前没有负载电流/)).toBeVisible()
    fireEvent.click(pin('电源正极')); fireEvent.click(pin('电流表左端'))
    fireEvent.click(pin('电流表右端')); fireEvent.click(pin('电源负极'))
    expect(screen.getByText('超量程')).toBeVisible()
    fireEvent.click(screen.getByRole('button',{name:'电压表测量'}))
    fireEvent.click(pin('电源负极')); fireEvent.click(pin('电源正极'))
    expect(screen.getByText('-6 V')).toBeVisible()
  })
  it('可从图上剪线、撤销并保留不同电源状态的实验记录',()=>{
    render(<CircuitWorkbench/>)
    fireEvent.click(screen.getByRole('button',{name:'剪线'}))
    const board=within(screen.getByRole('group',{name:'电路接线板'}))
    fireEvent.click(board.getByRole('button',{name:'拆除电源正极与开关左端之间的导线'}))
    expect(screen.getByText('电源电流').parentElement).toHaveTextContent('0 A')
    fireEvent.click(screen.getByRole('button',{name:'撤销接线'}))
    expect(screen.getByText('电源电流').parentElement).toHaveTextContent('0.2 A')
    fireEvent.click(screen.getByRole('button',{name:'记录当前读数'}))
    fireEvent.click(screen.getByRole('button',{name:'电源开启'}))
    fireEvent.click(screen.getByRole('button',{name:'记录当前读数'}))
    expect(screen.getByRole('table').querySelectorAll('tbody tr')).toHaveLength(2)
    expect(screen.getByRole('table')).toHaveTextContent('关闭')
  })
  it('光具座将实像、虚像和平行光算在正确一侧，屏上三条光线对焦时重合',()=>{
    const focused=traceBench({object:10,lens:40,screen:70},15)
    expect(focused.v).toBeCloseTo(30,8)
    expect(focused.image).toMatchObject({real:true,height:-6})
    expect(focused.span).toBeCloseTo(0,8)
    expect(traceBench({object:10,lens:40,screen:60},15).span).toBeGreaterThan(1)
    expect(traceBench({object:25,lens:40,screen:70},15).v).toBeNull()
    expect(traceBench({object:30,lens:40,screen:70},15).image?.real).toBe(false)
    expect(traceBench({object:10,lens:40,screen:70},-15).v).toBeCloseTo(-10,8)
  })
  it('介质切换支持法线入射、折射和超过临界角的全反射',()=>{
    expect(interfaceAngles(0,'air','water').refraction).toBe(0)
    expect(interfaceAngles(30,'air','glass').refraction).toBeCloseTo(19.47,2)
    const critical=interfaceAngles(50,'glass','air').critical!
    expect(interfaceAngles(critical,'glass','air').refraction).toBeCloseTo(90,5)
    expect(interfaceAngles(50,'glass','air')).toMatchObject({reflection:50,refraction:null,totalReflection:true})
  })
  it('光路台能移动屏、换透镜，并可切换反射和全反射操作',()=>{
    render(<OpticsWorkbench/>)
    expect(screen.getByText('光屏接近清晰成像位置')).toBeVisible()
    fireEvent.change(screen.getByLabelText('光屏位置'),{target:{value:'55'}})
    expect(screen.getByText('光屏尚未对焦')).toBeVisible()
    fireEvent.click(screen.getByRole('button',{name:'自动对焦'}))
    expect(screen.getByLabelText('光屏位置')).toHaveValue('70')
    fireEvent.click(screen.getByRole('button',{name:'记录当前读数'}))
    fireEvent.click(screen.getByRole('button',{name:'凹透镜成像'}))
    expect(screen.getByText('正立缩小虚像')).toBeVisible()
    expect(screen.getByRole('button',{name:'自动对焦'})).toBeDisabled()
    fireEvent.click(screen.getByRole('button',{name:'平面镜反射'}))
    fireEvent.change(screen.getByLabelText('入射角'),{target:{value:'55'}})
    expect(screen.getByText('反射角').parentElement).toHaveTextContent('55°')
    fireEvent.click(screen.getByRole('button',{name:'介质界面折射'}))
    fireEvent.click(screen.getByRole('button',{name:'全反射示例'}))
    expect(screen.getByText(/发生全反射/)).toBeVisible()
    fireEvent.click(screen.getByRole('button',{name:'透镜成像'}))
    expect(screen.getByText('正立缩小虚像')).toBeVisible()
    expect(screen.getByRole('table').querySelectorAll('tbody tr')).toHaveLength(1)
  })
  it('前 20 号元素及离子电子层守恒',()=>{
    expect(elements.length).toBe(20)
    elements.forEach((_,i)=>expect(shells(i+1).reduce((a,b)=>a+b)).toBe(i+1))
    expect(shells(19)).toEqual([2,8,8,1]);expect(shells(10)).toEqual([2,8]);expect(shells(18)).toEqual([2,8,8])
  })
  it('零二次项退化为常函数',()=>{
    render(<Parabola/>)
    fireEvent.change(screen.getByLabelText('系数 a'),{target:{value:'0'}})
    expect(screen.getByText(/水平直线，此时为常函数/)).toBeVisible()
  })
  it('骰子落定时六种结果各自显示对应的朝上点数',()=>{
    for (const face of [1,2,3,4,5,6] as DieFace[]) {
      const toss={face,yaw:.37,drift:3,turns:2.8}
      expect(dieFrame(toss,1).sides.filter(side=>side.top).map(side=>side.face)).toEqual([face])
      expect(dieFrame(toss,1).lift).toBe(0)
      expect(dieFrame(toss,.6).lift).toBeGreaterThan(0)
    }
  })
  it('掷骰子落定后才记账，批量和清空后的统计独立',()=>{
    const frames:FrameRequestCallback[]=[]
    const request=vi.spyOn(window,'requestAnimationFrame').mockImplementation(callback=>frames.push(callback))
    const cancel=vi.spyOn(window,'cancelAnimationFrame').mockImplementation(()=>{})
    const random=vi.spyOn(Math,'random').mockReturnValue(.94)
    try {
      const view=render(<FrequencyLab/>)
      fireEvent.click(screen.getByRole('button',{name:'掷 1 次'}))
      expect(screen.getByText(/骰子滚动中/)).toBeVisible()
      expect(screen.getByText('0 / 0 次')).toBeVisible()
      act(()=>frames.shift()!(performance.now()+1500))
      expect(screen.getByText('0 / 1 次')).toBeVisible()
      expect(view.container.querySelector('[data-top="6"]')).toBeInTheDocument()
      fireEvent.click(screen.getByRole('button',{name:'掷 20 次'}))
      act(()=>frames.shift()!(performance.now()+1500))
      expect(screen.getByText('0 / 21 次')).toBeVisible()
      fireEvent.click(screen.getByRole('button',{name:'掷 100 次'}))
      fireEvent.click(screen.getByRole('button',{name:'清空记录'}))
      act(()=>frames.shift()!(performance.now()+1500))
      expect(screen.getByText('0 / 0 次')).toBeVisible()
    } finally {
      request.mockRestore();cancel.mockRestore();random.mockRestore()
    }
  })
  it('三组水分子扫过整段动画仍有全部18个原子',()=>{
    const view=render(<Conservation/>)
    fireEvent.change(screen.getByLabelText('水分子组数'),{target:{value:'3'}})
    for(const p of [0,25,50,75,100]){
      fireEvent.change(screen.getByLabelText('演示进度'),{target:{value:String(p)}})
      expect(view.container.querySelectorAll('.particle-label')).toHaveLength(18)
      expect(screen.getAllByText('108')).toHaveLength(3)
    }
  })
  it('小车停留时刻计入全程平均速度',()=>{
    render(<MotionLab/>)
    fireEvent.change(screen.getByLabelText('运动进度'),{target:{value:'50'}})
    expect(screen.getByText('停留 · 5 s')).toBeVisible()
    expect(screen.getByText('3.6 m/s')).toBeVisible()
  })
  it('完全浸没后加深位置不改变排液体积和浮力',()=>{
    render(<BuoyancyLab/>)
    const depth=screen.getByLabelText('浸入深度（相对块高）')
    for(const value of ['100','140']){
      fireEvent.change(depth,{target:{value}})
      expect(screen.getByText('1000 cm³')).toBeVisible()
      expect(screen.getByText('10 N / 6 N')).toBeVisible()
    }
    expect(leverTorques(4,2,3)).toEqual({load:12,effort:12})
  })
  it('松手后轻块漂浮，重块沉底并显示支持力',()=>{
    vi.stubGlobal('matchMedia',()=>({matches:true}))
    try {
      render(<BuoyancyLab/>)
      fireEvent.click(screen.getByRole('button',{name:'松手观察'}))
      expect(screen.getByText('在液面漂浮')).toBeVisible()
      expect(screen.getByText('6 N / 6 N')).toBeVisible()
      fireEvent.change(screen.getByLabelText('物体密度'),{target:{value:'1200'}})
      fireEvent.click(screen.getByRole('button',{name:'松手观察'}))
      expect(screen.getByText(/沉到容器底/)).toBeVisible()
    } finally {
      vi.unstubAllGlobals()
    }
  })
  it('稀释保留溶质质量，紫甘蓝随样品酸碱改变颜色',()=>{
    render(<><DilutionLab/><IndicatorLab/></>)
    fireEvent.change(screen.getByLabelText('加水量'),{target:{value:'60'}})
    expect(screen.getByText('120 g · 10%')).toBeVisible()
    expect(screen.getByText('两杯的溶质质量').parentElement).toHaveTextContent('12 g')
    fireEvent.click(screen.getByRole('button',{name:'食醋'}))
    expect(screen.getByText('酸性 · 玫红')).toBeVisible()
  })
})

describe('物理测量与对照',()=>{
  it('检验模型中的单位、方向、极限与定量关系',()=>{
    expect(models['echo-lab'].value(85,340)).toBe(500)
    expect(models['pinhole-lab'].value(40,20)).toBe(5)
    expect(models['spring-lab'].value(4,50)).toBe(8)
    expect(models['friction-lab'].value(10,.3)).toBe(3)
    expect(models['pulley-lab'].value(40,10)).toBe(80)
    expect(models['calorimetry-lab'].value(.5,4200)).toBe(4)
    expect(models['joule-lab'].value(2,20)).toBe(800)
    expect(models['compass-lab'].value(2,2)).toBeCloseTo(-45)
    expect(models['compass-lab'].value(-2,2)).toBeCloseTo(45)
    for(const {x,y,value} of Object.values(models)){
      for(const a of [x[2],x[3]])for(const b of [y[2],y[3]])expect(Number.isFinite(value(a,b))).toBe(true)
    }
  })
  it('记录后能区分单变量和多变量，保留八组并可清空',()=>{
    const Bench=createLab('joule-lab')
    render(<Bench/>)
    const record=screen.getByRole('button',{name:'记录读数'})
    const [current,time]=screen.getAllByRole('slider')
    fireEvent.click(record)
    expect(record).toBeDisabled()
    fireEvent.change(current,{target:{value:2}})
    expect(screen.getByRole('status')).toHaveTextContent('增加 600 J')
    fireEvent.click(screen.getByText('看变量关系图'))
    expect(screen.getByText(/同条件记录（1 组）/)).toBeVisible()
    fireEvent.click(screen.getByRole('button',{name:'横轴 · 通电时间'}))
    expect(screen.getByText(/同条件记录（0 组）/)).toBeVisible()
    fireEvent.change(time,{target:{value:5}})
    expect(screen.getByRole('status')).toHaveTextContent('两项条件都变了')
    for(let i=0;i<10;i++){
      fireEvent.change(current,{target:{value:i/10}})
      fireEvent.click(record)
    }
    expect(within(screen.getByRole('table')).getAllByRole('row')).toHaveLength(9)
    fireEvent.click(screen.getByText('清空本次记录'))
    expect(screen.queryByRole('table')).toBeNull()
  })
})

describe('数学探究',()=>{
  it('端点重合、反向区间、相切和相离',()=>{
    expect(intervalIntegers(1,1,true,true)).toEqual([1])
    expect(intervalIntegers(1,1,false,true)).toEqual([])
    expect(intervalIntegers(3,1,true,true)).toEqual([])
    expect(chord(5,3)).toBe(8)
    expect(chord(5,5)).toBe(0)
    expect(chord(5,6)).toBeNull()
  })
  it('镜像最短路与逐步缩小的圆周率区间',()=>{
    for(const a of [1,2,3,4]){
      const {best,min}=mirrorDistance(a,0)
      expect(mirrorDistance(a,best).length).toBeCloseTo(min,10)
      expect(mirrorDistance(a,best+1).length).toBeGreaterThan(min)
    }
    let width=1
    for(const n of [6,12,24,48,96]){
      const [lo,hi]=bounds(n)
      expect(lo).toBeLessThan(Math.PI)
      expect(hi).toBeGreaterThan(Math.PI)
      expect(hi-lo).toBeLessThan(width)
      width=hi-lo
    }
  })
  it('杨辉三角边界与视图遮挡',()=>{
    expect(pascal(8,4)).toBe(70)
    expect(pascal(3,-1)).toBe(0)
    expect(views([0,1,3,2])).toEqual({front:[3,2],side:[3,1],total:6})
  })
  it('只记录变化后的读数，支持清空',()=>{
    const Demo=studio('circle-line')
    render(<Demo/>)
    const save=screen.getByText('记录这一组')
    fireEvent.click(save)
    expect(save).toBeDisabled()
    fireEvent.change(screen.getByLabelText('圆半径'),{target:{value:'7'}})
    fireEvent.click(save)
    expect(screen.getAllByRole('listitem')).toHaveLength(2)
    fireEvent.click(screen.getByText('清空记录'))
    expect(screen.queryByRole('listitem')).toBeNull()
  })
})
