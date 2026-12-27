import { expect, it } from 'vitest'
import { fireEvent, render, screen } from '@testing-library/react'
import { intersections, Parabola } from '../components/animations/Parabola'

it('交点满足原方程，极端平移和最宽开口下仍在画布内',()=>{
  for (const a of [-3,-0.25,0.25,3]) for (const h of [-5,5])
    for (const k of [-4,4]) for (const m of [-4,0,4]) {
      const roots=intersections(a,h,k,m)
      if (roots==='all') throw Error('非零二次项不可能恒等')
      expect(roots).toHaveLength(k===m ? 1 : a*(m-k)>0 ? 2 : 0)
      for (const r of roots) {
        expect(a*(r-h)**2+k).toBeCloseTo(m)
        expect(Math.abs(r)*23+8).toBeLessThan(260)
      }
    }
})

it('移动水平线观察交点合并、消失，区分重合与平行',()=>{
  render(<Parabola/>)
  const slide=(label:string,value:number)=>fireEvent.change(screen.getByLabelText(label),{target:{value}})
  fireEvent.click(screen.getByText('找两个零点'))
  expect(screen.getByText(/x = -1，x = 3/)).toBeVisible()
  fireEvent.click(screen.getByText('开口向下'))
  slide('水平线 m',2)
  expect(screen.getByText(/相切/)).toBeVisible()
  slide('水平线 m',3)
  expect(screen.getByText(/没有交点/)).toBeVisible()
  slide('系数 a',0)
  expect(screen.getByText(/没有交点/)).toBeVisible()
  slide('水平线 m',2)
  expect(screen.getByText(/任意实数都是解/)).toBeVisible()
})
