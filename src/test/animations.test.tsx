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

describe('实验模型',()=>{
  it('每个注册实验均有章节入口',()=>{
    expect(Object.keys(registry)).toHaveLength(19)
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
