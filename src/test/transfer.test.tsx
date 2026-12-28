import {it,expect,describe} from 'vitest'
import {render,fireEvent,screen,within} from '@testing-library/react'
import {MemoryRouter} from 'react-router-dom'
import {TransferPanel,readNumber} from '../components/TransferPanel'
import {catalog} from '../lib/catalog'
import {transfers} from '../data/transfer'
import {transferPaths} from '../data/transferPaths'

describe('跨学科迁移',()=>{
  it('每组对应三门学科各一课，课时与错因提示完整',()=>{
    const paths=transfers.flatMap(g=>g.tasks.map(t=>t.path))
    expect(paths.sort()).toEqual([...transferPaths].sort())
    for(const {tasks} of transfers){
      expect(tasks.map(t=>catalog.find(r=>r.path===t.path)?.book.subject)).toEqual(['math','physics','chemistry'])
      for(const t of tasks){
        expect(t.answer).not.toBe(t.trap)
        expect(t.hint.length).toBeGreaterThan(8)
        expect(t.why.length).toBeGreaterThan(15)
      }
    }
  })
  it('独立核算各题结果',()=>{
    const expected=[
      [-5-8,4-(-6),31-36],[12/8,20/8,6*8/3],[35-13,.9-.35,30-12-10],
      [6/2*5,19.6/2*5,44/4],[24/6,300*20/5,12/300*100],
      [(20+60)/5,(6+24)/5,32/400*100],[3**2,2**2,2*(12/4)**2],
      [32/80*100,400/500*100,200*.21],[(32-20)/3,150/5,36/2],
      [Math.floor(40/7),1.8-.5,12/.2],[6*10/4,12*20/60,5*.4/2],
      [65/250*100,4/20*100,3/50*500],
    ]
    expect(transfers.map(g=>g.tasks.map(t=>t.answer))).toEqual(expected)
  })
  it('兼容全角、负数与百分号，拒绝空值和混入的单位',()=>{
    expect(readNumber('−１３','米')).toBe(-13)
    expect(readNumber('４０％','%')).toBe(40)
    for(const raw of ['','12kg','3%','1e2','--3']) expect(readNumber(raw,'米')).toBeNull()
  })
  it('本课排首位，三题独立核对',async()=>{
    render(<MemoryRouter><TransferPanel path={transfers[0].tasks[1].path}/></MemoryRouter>)
    fireEvent.click(screen.getByText(/换个学科试一试/))
    await screen.findByText(/物理 · 温度/)
    const fields=screen.getAllByRole('textbox')
    expect(fields[0].getAttribute('aria-label')).toBe('物理答案')
    const card=within(fields[0].closest('section')!)
    fireEvent.change(fields[0],{target:{value:'-2'}})
    fireEvent.click(card.getByText('核对'))
    expect(card.getByRole('status').textContent).toContain('减去一个负数')
    fireEvent.change(fields[0],{target:{value:'10'}})
    fireEvent.click(card.getByText('核对'))
    expect(card.getByText(/跨过零点/)).toBeTruthy()
    expect(screen.getAllByText('看解题过程').length).toBe(2)
  })
})
