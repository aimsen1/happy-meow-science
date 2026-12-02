import { describe, expect, it } from 'vitest'
import { fireEvent, render, screen } from '@testing-library/react'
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
import { type Lead, presets, solveCircuit } from '../components/animations/circuitWorkbenchModel'
import { OpticsWorkbench } from '../components/animations/OpticsWorkbench'
import { interfaceAngles, traceBench } from '../components/animations/opticsWorkbenchModel'

describe('实验模型',()=>{
  it('每个注册实验均有章节入口',()=>{
    expect(Object.keys(registry)).toHaveLength(21)
    for(const id of Object.keys(registry))expect(catalog.some(r=>r.section.animationIds.includes(id))).toBe(true)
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
    fireEvent.click(screen.getByRole('button',{name:'凹透镜成像'}))
    expect(screen.getByText('正立缩小虚像')).toBeVisible()
    fireEvent.click(screen.getByRole('button',{name:'平面镜反射'}))
    fireEvent.change(screen.getByLabelText('入射角'),{target:{value:'55'}})
    expect(screen.getByText('入射角 55° · 反射角 55°')).toBeVisible()
    fireEvent.click(screen.getByRole('button',{name:'介质界面折射'}))
    fireEvent.click(screen.getByRole('button',{name:'全反射示例'}))
    expect(screen.getByText(/发生全反射/)).toBeVisible()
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
  it('稀释保留溶质质量，紫甘蓝随样品酸碱改变颜色',()=>{
    render(<><DilutionLab/><IndicatorLab/></>)
    fireEvent.change(screen.getByLabelText('加水量'),{target:{value:'60'}})
    expect(screen.getByText('120 g · 10%')).toBeVisible()
    expect(screen.getByText('两杯的溶质质量').parentElement).toHaveTextContent('12 g')
    fireEvent.click(screen.getByRole('button',{name:'食醋'}))
    expect(screen.getByText('酸性 · 玫红')).toBeVisible()
  })
})
