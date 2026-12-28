import {it,expect} from 'vitest'
import {render,screen,fireEvent,within} from '@testing-library/react'
import {solubilityAt,solutionState,SolubilityLab} from '../components/animations/SolubilityLab'

it('三种溶质在每个可选温度下分别检查临界点及上下一个刻度',()=>{
  for(const id of ['caoh2','nacl','kno3'] as const){
    const delta=id==='caoh2'?.001:.1
    for(let t=0;t<=80;t+=2){
      const s=solubilityAt(id,t)
      expect(solutionState(id,t,s-delta).status).toBe('不饱和溶液')
      expect(solutionState(id,t,s)).toMatchObject({status:'恰好饱和',dissolved:s,undissolved:0})
      expect(solutionState(id,t,s+delta)).toMatchObject({status:'饱和溶液（有未溶晶体）',dissolved:s,undissolved:delta})
    }
  }
})

it('熟石灰的千分位读数在滑块、烧杯与记录表一致',()=>{
  render(<SolubilityLab/>)
  fireEvent.change(screen.getByRole('combobox'),{target:{value:'caoh2'}})
  expect(screen.getByText('0.165 g / 100 g 水')).toBeTruthy()
  fireEvent.click(screen.getByText('调至恰好饱和'))
  const slider=screen.getByRole('slider',{name:/加入溶质/})
  expect(slider).toHaveValue('0.165')
  fireEvent.change(slider,{target:{value:'0.166'}})
  expect(screen.getByText('未溶 0.001 g')).toBeTruthy()
  fireEvent.click(screen.getByText('记录一组读数'))
  expect(within(screen.getByRole('table')).getByText('0.001 g')).toBeTruthy()
})
