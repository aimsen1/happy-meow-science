import { describe,it,expect } from 'vitest'
import { render,fireEvent,screen } from '@testing-library/react'
import { HistoryClaim } from '../components/HistoryClaim'
import { claims } from '../data/history/claims'
import { scienceHistories } from '../data/history'

describe('学科史证据判断',()=>{
  it('各学科故事独立配题，两类判断均有练习',()=>{
    const ids=Object.values(scienceHistories).flatMap(s=>s.events.map(e=>e.id))
    expect(Object.keys(claims).sort()).toEqual(ids.sort())
    for(const {events} of Object.values(scienceHistories)){
      expect(new Set(events.map(e=>claims[e.id][2])).size).toBe(2)
      for(const {id} of events){
        const [given,claim,,reason]=claims[id]
        expect(new Set([given,claim,reason]).size).toBe(3)
        expect(reason.length).toBeGreaterThan(20)
      }
    }
  })
  it('作答前隐藏解释，支持重新判断',async()=>{
    render(<HistoryClaim id="bounds"/>)
    fireEvent.click(screen.getByText(/证据够不够/))
    expect((await screen.findByRole('status')).textContent).toBe('')
    fireEvent.click(screen.getByText('证据不足或矛盾'))
    expect(screen.getByRole('status').textContent).toContain('再核对一下')
    fireEvent.click(screen.getByText('有证据支持'))
    expect(screen.getByRole('status').textContent).toContain('判断正确')
    expect(screen.getByRole('status').textContent).toContain(claims.bounds[3])
  })
})
