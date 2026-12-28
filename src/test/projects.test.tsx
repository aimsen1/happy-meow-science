import { expect,it } from 'vitest'
import { fireEvent, render, screen } from '@testing-library/react'
import { MemoryRouter, Route, Routes } from 'react-router-dom'
import Projects,{numericValue} from '../pages/Projects'
import { projects } from '../data/projects'
import { catalog } from '../lib/catalog'
import { registry } from '../components/animations/registry'
import { searchSite } from '../lib/siteSearch'

it('数值接受全角负号和小数，拒绝空值、单位、表达式和非有限值',()=>{
  expect(numericValue(' －２ ')).toBe(-2)
  expect(numericValue('−2')).toBe(-2)
  expect(numericValue('０．５４')).toBe(0.54)
  for (const invalid of ['',' ','4克','2+3','0xff','..','NaN','Infinity','1e2']) expect(numericValue(invalid)).toBeNull()
})

it('每个探究有可访问的实验和课时，表格数据与计算相符',()=>{
  expect(new Set(projects.map(p=>p.id)).size).toBe(18)
  expect(searchSite('生活探究').filter(hit=>hit.path.startsWith('/projects/'))).toHaveLength(18)
  const values=[-12+8+7-5,Math.floor(18/(3.5-2))+1,2*(8+5)-2,(16+15+5)*10,
    (6+9)*60/(12+3+15),54/(60-40),Math.hypot(90,120),(330-120)/30,
    80*0.15/0.075-120,80-31.6,(18*6-30*3)*30/1000,186.4-184.2,3+1,Math.floor((100-10)/20),10-4-1,(45-9)/3,16*9/6,3+1+1+2]
  projects.forEach((p,i)=>{
    expect(p.expected,p.id).toBeCloseTo(values[i])
    expect(registry[p.lab]).toBeTruthy()
    expect(p.data.every(r=>r.length===p.data[0].length)).toBe(true)
    for(const [subject,number] of p.lessons) expect(catalog.filter(row=>row.book.subject===subject&&row.number===number),p.id).toHaveLength(1)
  })
})

it('按年级进入，读表反馈、数值核对、换题清空、返回保留筛选',()=>{
  render(<MemoryRouter initialEntries={['/projects']}><Routes><Route path="/projects/:projectId?" element={<Projects/>}/></Routes></MemoryRouter>)
  const click=(text:string)=>fireEvent.click(screen.getByText(text))
  click('七年级')
  expect(screen.getByText('6 个探究')).toBeVisible()
  click(projects[0].title)
  click('−12＋8＋7')
  expect(screen.getByText('选对了。')).toBeVisible()
  const field=screen.getByPlaceholderText('填写数值')
  click('核对结果')
  expect(screen.getByText(/请填一个整数/)).toBeVisible()
  fireEvent.change(field,{target:{value:'－２'}})
  click('核对结果')
  expect(screen.getByText(/结果正确/)).toBeVisible()
  click('收起计算过程')
  expect(screen.queryByText(/中午的水位为/)).toBeNull()
  fireEvent.click(screen.getByText(/下一题 ·/))
  expect(screen.getByPlaceholderText('填写数值')).toHaveValue('')
  click('回到生活探究')
  expect(screen.getByText('七年级')).toHaveAttribute('aria-pressed','true')
})
