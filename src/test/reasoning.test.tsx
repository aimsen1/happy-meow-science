import { practicePicks } from '../components/PracticePicks'
import { expect,it } from 'vitest'
import { MemoryRouter,Routes,Route } from 'react-router-dom'
import { render,screen,fireEvent } from '@testing-library/react'
import ReasoningPage from '../pages/ReasoningPage'
import { reasoning,reasoningPath,reasoningKey } from '../data/reasoning'
import { exportStudy,importStudy,readStudy } from '../lib/study'

it('跳步和错误断言有不同提示，数据合并兼容旧版',()=>{
  const item=reasoning[0]
  const old=exportStudy()
  render(<MemoryRouter initialEntries={[reasoningPath(item)]}><Routes>
    <Route path="/reasoning/:subject/:number" element={<ReasoningPage/>}/>
  </Routes></MemoryRouter>)
  fireEvent.click(screen.getByText('标出图中线索'))
  expect(screen.getByText(/各跨过几个单位格/)).toBeVisible()
  fireEvent.click(screen.getByText('隐藏线索'))
  fireEvent.click(screen.getByText(item.steps[2]))
  expect(screen.getByRole('status')).toHaveTextContent(item.hints[0])
  fireEvent.click(screen.getByText(item.distractor))
  expect(screen.getByRole('status')).toHaveTextContent(item.correction)
  expect(readStudy().reasoned).toBeUndefined()
  for(const step of item.steps)fireEvent.click(screen.getByText(step))
  expect(screen.getByText('推理完成')).toBeVisible()
  fireEvent.click(screen.getByText('对照推理'))
  expect(screen.getByText(item.extension[1])).toBeVisible()
  const backup=exportStudy()
  fireEvent.click(screen.getByText('打乱重做'))
  expect(screen.queryByText('推理完成')).toBeNull()
  localStorage.clear()
  importStudy(old)
  importStudy(backup)
  expect(importStudy(backup).reasoned).toEqual([reasoningKey(item)])
  expect(()=>importStudy(backup.replace(reasoningKey(item),'unknown'))).toThrow('推理进度')
  expect(readStudy().completed).toEqual([])
  localStorage.clear()
})

it('首页优先补齐已开始的读图题，并分学科跳过已完成的推理题',()=>{
  const study=readStudy()
  const ids=['spring/predict','spring/transfer','echo/measure']
  const picks=practicePicks({...study,graphSteps:ids,reasoned:['math-1.2']})
  expect(picks[0].href).toBe('/graphs/spring?step=measure')
  expect(picks[1].href).toBe('/reasoning/math/3.4')
  expect(picks[2].href).toBe('/reasoning/physics/1.4')
  expect(practicePicks({...study,reasoned:reasoning.map(reasoningKey)})[1].href).toBe('/reasoning/math')
})
