import {expect,it,describe} from 'vitest'
import { conceptPaths,matchingPaths } from '../lib/conceptPaths'
import { activities } from '../data/pathActivities'
import { registry } from '../components/animations/registry'
import { searchSite } from '../lib/siteSearch'

describe('概念学习路径',()=>{
  it('三科路径可从站内搜索到达',()=>{
    const hits=searchSite('概念学习路径')
    for(const id of ['math','physics','chemistry']) expect(matchingPaths(id,'','').length).toBeGreaterThanOrEqual(4)
    for(const p of conceptPaths) expect(hits.some(h=>h.path==='/paths?topic='+p.id)).toBe(true)
    expect(conceptPaths.map(p=>p.id).sort()).toEqual(Object.keys(activities).sort())
  })
  it('三个关联课时与实验、故事属于同学科',()=>{
    for(const p of conceptPaths){
      expect(new Set(p.paths).size).toBe(3)
      expect(p.steps.every(s=>s.book.subject===p.subject)).toBe(true)
      expect(p.steps.some(s=>s.section.animationIds.includes(p.lab)),p.id).toBe(true)
      expect(registry[p.lab].subject).toBe(p.subject)
      expect(p.storyEvent.id).toBe(p.story)
    }
  })
  it('每条路径有解释、适用条件和迁移任务',()=>{
    for(const a of Object.values(activities)){
      for(const s of [a.definition,a.claim,a.why,a.goal,a.solution]) expect(s.length).toBeGreaterThan(14)
    }
  })
  it('年级按路径包含的课时匹配，可联合查找',()=>{
    expect(matchingPaths('math','7','斜率 图像').map(p=>p.id)).toEqual(['coordinates'])
    expect(matchingPaths('physics','7','')).toEqual([])
    expect(matchingPaths('chemistry','9','拉瓦锡').map(p=>p.id)).toEqual(['mass'])
  })
})
