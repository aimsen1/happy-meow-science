import { describe, expect, it } from 'vitest'
import { fireEvent, render, screen } from '@testing-library/react'
import { CircleAngleLab, circleAngles } from '../components/animations/CircleAngleLab'
import { LabNotes, difference, controlledPairs } from '../components/animations/LabNotes'
import { animationTopics } from '../data/animationTopics'
import { labQuestions, type NoteId } from '../data/labQuestions'

describe('实验对照报告',()=>{
  it('有对应标题、条件和探究问题',()=>{
    for(const id of Object.keys(labQuestions) as NoteId[]){
      expect(animationTopics[id]).toBeTruthy()
      expect(labQuestions[id][0]).toBeGreaterThan(0)
      expect(labQuestions[id][1]).toContain('？')
    }
  })
  it('只比较同单位，区分百分比和百分点',()=>{
    expect(difference('1.2 g','1.1 g')).toBe('减少 0.1g')
    expect(difference('−2 ℃','3 ℃')).toBe('增加 5℃')
    expect(difference('0.5%','2%')).toBe('增加 1.5 个百分点')
    expect(difference('1 m','3 cm')).toBe('不同')
    expect(difference('1','1.0')).toBe('相同')
  })
  it('写结论时保留证据，切换方向后可恢复最新读数',async()=>{
    const view=(rows:string[][])=><LabNotes id="echo-lab" headers={['距离','声速','时间']} rows={rows}/>
    const a=['10 m','100 m/s','0.2 s'], b=['20 m','100 m/s','0.4 s'], c=['60 m','200 m/s','0.6 s']
    const {rerender}=render(view([b,b]))
    fireEvent.click(screen.getByText(/比较两组数据/))
    await screen.findByText(/先改变一项条件/)
    rerender(view([b,a]))
    fireEvent.change(screen.getByRole('textbox'),{target:{value:'时间加倍'}})
    rerender(view([c,b]))
    expect(screen.getByText('增加 10m')).toBeTruthy()
    fireEvent.click(screen.getByText('交换甲乙'))
    expect(screen.getByText('减少 10m')).toBeTruthy()
    fireEvent.click(screen.getByText('改用最近两组'))
    expect(screen.getByText(/多项条件不同/)).toBeTruthy()
    expect(screen.getByDisplayValue('时间加倍')).toBeTruthy()
  })
  it('只比较条件列，跳过等值和多变量，最近一组优先',()=>{
    const rows=[['4','水','2'],['4.0','水','3'],['2','油','5'],['1','水','6'],['1','油','7']]
    expect([...controlledPairs(rows,2)]).toEqual([[0,[3,0]],[1,[4,3]]])
    expect(controlledPairs(rows.slice(0,3),2).size).toBe(0)
  })
  it('找到旧记录中的单变量对照并保留草稿',async()=>{
    const rows=[['60 m','200 m/s','0.6 s'],['20 m','100 m/s','0.4 s'],['10 m','100 m/s','0.2 s']]
    render(<LabNotes id="echo-lab" headers={['距离','声速','时间']} rows={rows}/>)
    fireEvent.click(screen.getByText(/比较两组数据/))
    await screen.findByText(/多项条件不同/)
    fireEvent.change(screen.getByRole('textbox'),{target:{value:'先核对'}})
    fireEvent.click(screen.getByText('找只改变一项条件的记录'))
    expect(screen.getByText(/缺少只改变「声速」/)).toBeTruthy()
    fireEvent.click(screen.getByText('只变距离 · 3 → 2'))
    expect(screen.getByText('增加 10m')).toBeTruthy()
    expect(screen.getByDisplayValue('先核对')).toBeTruthy()
  })
  it('圆周角在端点无定义，越过端点后取另一弧对应的角',()=>{
    for(const p of [35,145,395]) expect(circleAngles(110,p).inscribedDeg).toBeNull()
    expect(circleAngles(180,0).inscribedDeg).toBeNull()
    expect(circleAngles(110,34).inscribedDeg).toBe(55)
    expect(circleAngles(110,36).inscribedDeg).toBe(125)
    render(<CircleAngleLab/>)
    fireEvent.change(screen.getAllByRole('slider')[1],{target:{value:'35'}})
    expect(screen.getByText('无定义')).toBeTruthy()
    expect(screen.getByRole('button',{name:'记录一组读数'}).hasAttribute('disabled')).toBe(true)
  })
})
