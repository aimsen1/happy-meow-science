import { describe, expect, it } from 'vitest'
import { fireEvent, render, screen } from '@testing-library/react'
import { lensResult } from '../components/animations/Lens'
import { circuitResult } from '../components/animations/Circuit'
import { Parabola } from '../components/animations/Parabola'
import { Conservation } from '../components/animations/Conservation'
import { registry } from '../components/animations/registry'
import { catalog } from '../lib/catalog'
import { elements,shells } from '../data/chemistry/elements'

describe('实验模型',()=>{
  it('十二个注册实验均有章节入口',()=>{
    expect(Object.keys(registry)).toHaveLength(12)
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
})
