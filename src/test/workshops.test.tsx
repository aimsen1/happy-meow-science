import WorkshopFigure from '../components/WorkshopFigure'
import { expect, it } from 'vitest'
import { fireEvent, render, screen } from '@testing-library/react'
import { Workshop } from '../components/Workshop'
import { workshops } from '../data/workshops'
import { searchSite } from '../lib/siteSearch'
import { scienceHistories } from '../data/history'

it('每项拓展都能从故事和搜索打开，且范围内恰有一个目标值',()=>{
  const events = Object.values(scienceHistories).flatMap(collection=>collection.events)
  for(const [id,task] of Object.entries(workshops)){
    expect(events.filter(event=>event.id===id)).toHaveLength(1)
    expect(searchSite(task.title)[0].path).toContain('event='+id+'&view=workshop')
    const [min,max,start] = task.range
    expect(task.meets(start)).toBe(false)
    const inputs=Array.from({length:max-min+1},(_,i)=>min+i)
    expect(inputs.filter(task.meets)).toHaveLength(1)
    expect(inputs.flatMap(task.model).every(Number.isFinite)).toBe(true)
  }
})

it('同位角、重力做功和铜锡质量都满足模型约束',()=>{
  for(let angle=70;angle<=110;angle++){
    const [top,bottom]=workshops.xu.model(angle)
    expect(workshops.xu.meets(angle)).toBe(top===bottom)
  }
  for(let n=1;n<=10;n++){
    const [work,water]=workshops.joule.model(n)
    expect(work-water).toBe(10*n)
    expect(workshops.joule.meets(n)).toBe(water===200)
  }
  for(let p=5;p<=20;p++){
    const [copper,tin]=workshops.bronze.model(p)
    expect(copper+tin).toBe(200)
    expect(tin/200).toBeCloseTo(p/100)
    expect(workshops.bronze.meets(p)).toBe(tin===24)
  }
})

it('逐点核对面积、路程增量和质量守恒',()=>{
  for(let n=1;n<=10;n++){
    const [triangles,space]=workshops.zhao.model(n)
    expect(triangles+space).toBe(n*n+36)
  }
  for(let t=1;t<=6;t++){
    const [s,delta]=workshops.incline.model(t)
    expect(s-delta).toBe(5*(t-1)**2)
  }
  for(let n=0;n<=8;n++){
    const [solid,gas]=workshops.lavoisier.model(n)
    expect(solid+gas).toBe(42)
  }
})

it('读数去重、保留最近四组，重置或切换故事时清除回答',async()=>{
  const {rerender}=render(<Workshop story="archimedes"/>)
  fireEvent.click(screen.getByText(/用一半的力/))
  const slider=await screen.findByRole('slider')
  for(const value of [2,3,5,6,4]){
    fireEvent.change(slider,{target:{value}})
    fireEvent.click(screen.getByText('记录这组'))
    expect(screen.getByText('这组已记录')).toBeDisabled()
  }
  expect(screen.getAllByRole('rowheader').map(x=>x.textContent)).toEqual(['4','6','5','3'])
  expect(screen.getByText(/达到目标/)).toBeVisible()
  fireEvent.click(screen.getByText('30 牛'))
  expect(screen.getByText('再想一想。')).toBeVisible()
  fireEvent.click(screen.getByText('15 牛'))
  expect(screen.getByText('答对了。')).toBeVisible()
  fireEvent.click(screen.getByText('重置探究'))
  expect(screen.queryByRole('table')).toBeNull()
  expect(slider).toHaveValue('2')
  fireEvent.click(screen.getByText('15 牛'))
  rerender(<Workshop story="soda"/>)
  expect(screen.queryByText('答对了。')).toBeNull()
})


it('各探究在两端和目标档均能绘制带文字说明的动态图',()=>{
  for(const [id,task] of Object.entries(workshops)){
    const [min,max]=task.range
    const {container,rerender,unmount}=render(<WorkshopFigure story={id} x={min}/>)
    const initial=container.innerHTML
    for(let x=min;x<=max;x++){
      if(x!==max && !task.meets(x)) continue
      rerender(<WorkshopFigure story={id} x={x}/>)
      expect(screen.getByRole('img')).toHaveAccessibleName()
      expect(container.innerHTML).not.toMatch(/NaN|Infinity/)
    }
    expect(container.innerHTML).not.toEqual(initial)
    unmount()
  }
})

it('圆面积内外界、同向电源、碳笼计数的目标与条件',()=>{
  for(let r=1;r<=8;r++){
    const [inside,outside]=workshops.bounds.model(r)
    expect(inside).toBeLessThan(Math.PI*r*r)
    expect(outside).toBeGreaterThan(Math.PI*r*r)
    expect(workshops.bounds.meets(r)).toBe(outside-inside===50)
  }
  for(let n=1;n<=6;n++)expect(workshops.volta.meets(n)).toBe(n*1.5===6)
  for(let p=0;p<=32;p++){
    const [faces,vertices]=workshops.fullerene.model(p)
    expect(faces).toBe(192-p)
    expect(workshops.fullerene.meets(p)).toBe(faces===vertices)
  }
})
