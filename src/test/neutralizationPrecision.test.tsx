import {it,expect} from 'vitest'
import {render,screen,fireEvent} from '@testing-library/react'
import {neutralizationState,NeutralizationLab} from '../components/animations/NeutralizationLab'

it('全程电荷平衡、pH 不升，只有一个中性读数',()=>{
  let previous=14
  for(let i=0;i<=200;i++){
    const s=neutralizationState(i/10)
    expect(s.clCount+s.ohCount).toBe(100+s.hCount)
    expect(s.ohCount*s.hCount).toBe(0)
    expect(s.ph).toBeLessThanOrEqual(previous)
    expect(Math.sign(s.ph-7)).toBe(Math.sign(100-i))
    previous=s.ph
  }
  expect(neutralizationState(9.9)).toMatchObject({ph:10.7,soluteText:'NaOH 与 NaCl',ohCount:1})
  expect(neutralizationState(10)).toMatchObject({ph:7,soluteText:'仅含 NaCl'})
  expect(neutralizationState(10.1)).toMatchObject({ph:3.3,soluteText:'HCl 与 NaCl',hCount:1})
  expect(neutralizationState(20).ph).toBe(1.5)
})

it('手动调节后复位能回到起始溶液',()=>{
  render(<NeutralizationLab/>)
  fireEvent.click(screen.getByText('中和前 9.9 mL'))
  expect(screen.getByText('NaOH 与 NaCl')).toBeVisible()
  fireEvent.click(screen.getByText('中和后 10.1 mL'))
  expect(screen.getByText('HCl 与 NaCl')).toBeVisible()
  fireEvent.click(screen.getByText('复位'))
  expect(screen.getByText('仅含 NaOH')).toBeVisible()
  expect(screen.getByRole('slider',{name:'加入稀盐酸体积'})).toHaveValue('0')
})
