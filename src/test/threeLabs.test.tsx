import { it, expect } from 'vitest'
import { fireEvent, render, screen } from '@testing-library/react'
import RotationLab, { rotatePoint } from '../components/animations/RotationLab'
import InductionLab, { induction } from '../components/animations/InductionLab'
import BalanceLab, { atomLedger, reactions } from '../components/animations/BalanceLab'

it('任意整数角度保持旋转半径，反向转回原点位',()=>{
  for(let angle=-360;angle<=360;angle++){
    const result=rotatePoint([4,1],[2,0],angle)
    expect(Math.hypot(result[0]-2,result[1])).toBeCloseTo(Math.sqrt(5))
    const [x,y]=rotatePoint(result,[2,0],-angle)
    expect(x).toBeCloseTo(4)
    expect(y).toBeCloseTo(1)
  }
})
it('改变中心保留角度，半周后的对应点连线经过中心',()=>{
  render(<RotationLab/>)
  fireEvent.click(screen.getByText('180°'))
  expect(screen.getByRole('img')).toHaveAccessibleName(/B′ 为 \(-4，-1\)/)
  fireEvent.click(screen.getByText('中心 (2，0)'))
  expect(screen.getByRole('img')).toHaveAccessibleName(/B′ 为 \(0，-1\)/)
  fireEvent.click(screen.getByText('记录 B′ 坐标'))
  expect(screen.getByText('记录 B′ 坐标')).toBeDisabled()
})

it('匀强磁场中反转一个方向改变电流方向，两次反向抵消，断路及静止无电流',()=>{
  for(const speed of [0.5,1,2]){
    expect(induction(speed,0.4,true).current).toBeCloseTo(speed/10)
    expect(induction(-speed,0.4,true).direction).toBe('向下')
    expect(induction(-speed,-0.4,true).direction).toBe('向上')
    expect(induction(speed,0.4,false)).toMatchObject({current:0,voltage:speed*0.2})
    expect(induction(speed,0,true).direction).toBe('无电流')
  }
  expect(induction(0,0.4,true).current).toBe(0)
})
it('断路与静止可以独立控制',()=>{
  render(<InductionLab/>)
  fireEvent.click(screen.getByText('断开电路'))
  fireEvent.click(screen.getByText('向右滑动'))
  expect(screen.getByText(/回路断开/)).toBeVisible()
  fireEvent.click(screen.getByText('停住导体棒'))
  expect(screen.getByText(/棒停止/)).toBeVisible()
  fireEvent.click(screen.getByText('补记上次读数'))
  expect(screen.getByText('上次读数已记录')).toBeDisabled()
  expect(screen.getByRole('listitem')).toHaveTextContent('向右1 m/s · 向里 · 断开 · 0.2 V')
})

it('五组配平的最简解、倍数和不守恒情况逐一核验',()=>{
  const solutions=[[2,2,1],[3,2,1],[2,2,1],[1,2,1,2],[4,3,2]]
  expect(reactions).toHaveLength(solutions.length)
  reactions.forEach((r,i)=>{
    const solution=solutions[i]
    expect(atomLedger(r,solution)).toMatchObject({balanced:true,factor:1})
    expect(atomLedger(r,solution.map(n=>2*n))).toMatchObject({balanced:true,factor:2})
    for(let j=0;j<solution.length;j++) expect(atomLedger(r,solution.map((n,k)=>j===k?n+1:n)).balanced).toBe(false)
  })
})
it('化学式下标固定，翻倍和约分可逆，切换反应重新计数',()=>{
  const {container}=render(<BalanceLab/>)
  for(const label of ['H2O 系数','H2 系数'])fireEvent.change(screen.getByLabelText(label),{target:{value:2}})
  expect(screen.getByText(/配平成功/)).toBeVisible()
  fireEvent.click(screen.getByText('把系数都翻倍'))
  fireEvent.click(screen.getByText('约成最简整数比'))
  expect(screen.getByLabelText('H2O 系数')).toHaveValue('2')
  for(const reaction of reactions){
    fireEvent.click(screen.getByText(reaction.name))
    expect(container.querySelector('.katex-error')).toBeNull()
  }
  expect(screen.getByLabelText('Al 系数')).toHaveValue('1')
})
