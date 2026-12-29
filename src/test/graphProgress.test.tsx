import { expect,it } from 'vitest'
import { MemoryRouter,Route,Routes } from 'react-router-dom'
import { screen,render,fireEvent } from '@testing-library/react'
import Graphs from '../pages/Graphs'
import { exportStudy,importStudy,readStudy } from '../lib/study'

it('读图探究纠错后计分，兼容旧备份、重复合并和错误数据',()=>{
  const old=exportStudy()
  render(<MemoryRouter initialEntries={['/graphs/walk']}><Routes>
    <Route path="/graphs/:id" element={<Graphs/>}/>
  </Routes></MemoryRouter>)
  fireEvent.click(screen.getByText('3 m/s'))
  expect(screen.getByText(/只算了运动/)).toBeVisible()
  fireEvent.click(screen.getByText('2 m/s'))
  const input=screen.getByLabelText('填写数值')
  fireEvent.change(input,{target:{value:'4'}})
  fireEvent.click(screen.getByText('核对答案'))
  expect(screen.getByText(/只加了骑行时间/)).toBeVisible()
  expect(readStudy().graphSteps).toEqual(['walk/predict'])
  fireEvent.change(input,{target:{value:'７'}})
  fireEvent.click(screen.getByText('核对答案'))
  fireEvent.click(screen.getByText('检验两点'))
  expect(screen.getByText(/再试一次/)).toBeVisible()
  fireEvent.change(screen.getByLabelText('A 点时间'),{target:{value:'2'}})
  fireEvent.change(screen.getByLabelText('B 点时间'),{target:{value:'4'}})
  fireEvent.click(screen.getByText('检验两点'))
  expect(screen.getByText(/找到了/)).toBeVisible()
  const backup=exportStudy()
  localStorage.clear()
  expect(importStudy(old).graphSteps).toBeUndefined()
  importStudy(backup)
  importStudy(old)
  expect(importStudy(backup).graphSteps).toEqual(['walk/predict','walk/transfer','walk/measure'])
  expect(()=>importStudy(backup.replace('walk/predict','unknown/predict'))).toThrow('读图探究')
  expect(exportStudy()).toBe(backup)
  localStorage.clear()
})
