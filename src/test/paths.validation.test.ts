import { reasoning,reasoningKey,reasoningPath } from '../data/reasoning'
import { graphs,graphPath,ticks,rounded } from '../data/graphs'
import { catalog } from '../lib/catalog'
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

describe('数学与物理读图探究',()=>{
  it('每个情境有三条课时链接、三条选项解析和独立变式',()=>{
    expect(new Set(graphs.map(g=>g.id)).size).toBe(graphs.length)
    for(const g of graphs){
      expect(searchSite(g.title)[0].path).toBe(graphPath(g.id))
      expect(catalog.filter(r=>r.book.subject==='math'&&[g.math,g.extra].includes(r.number))).toHaveLength(2)
      expect(catalog.filter(r=>r.book.subject==='physics'&&r.number===g.physics)).toHaveLength(1)
      expect(new Set(g.choices).size).toBe(3)
      expect(new Set(g.feedback).size).toBe(3)
      expect(g.feedback[g.correct]).toBeTruthy()
      const pairs=ticks(g).flatMap(a=>ticks(g).filter(b=>b>a).map(b=>g.matches(a,b)))
      expect(pairs,g.title).toContain(true)
      expect(pairs,g.title).toContain(false)
      expect(g.matches(g.start,5),g.title).toBe(false)
      expect(g.transfer[2]).not.toBe(g.transfer[5])
      expect(ticks(g).every(x=>Number.isFinite(g.value(x))&&g.calc(x).length>0)).toBe(true)
    }
  })
  it('核对分段边界、反比例不变量和各图的代表读数',()=>{
    const values=Object.fromEntries(graphs.map(g=>[g.id,g.value]))
    expect([0,2,3,4,6].map(values.walk)).toEqual([0,8,8,8,12])
    expect([0,2,6].map(values.melt)).toEqual([-8,0,0])
    expect([0,3,4,6].map(values.float)).toEqual([0,3,4,4])
    for(const [id,k] of Object.entries({work:60,lever:24,ohm:3})){
      for(let x=1;x<=6;x++)expect(values[id](x)*x).toBeCloseTo(k)
    }
    expect(['spring','echo','mass','depth','heat','power'].map(id=>rounded(values[id](4)))).toEqual([18,680,15.2,40,8.4,4])
  })
})

it('推理题可直达课时，每个步骤有独立提示且干扰项不重复',()=>{
  expect(new Set(reasoning.map(reasoningKey)).size).toBe(reasoning.length)
  for(const subject of ['math','physics','chemistry']) expect(reasoning.filter(r=>r.subject===subject)).toHaveLength(12)
  for(const item of reasoning){
    expect(catalog.filter(r=>r.book.subject===item.subject&&r.number===item.number)).toHaveLength(1)
    expect(searchSite(item.title).some(h=>h.path===reasoningPath(item))).toBe(true)
    expect(new Set([...item.steps,item.distractor]).size).toBe(4)
    expect(item.extension.every(text=>text.length>10)).toBe(true)
    expect(new Set(item.hints).size).toBe(3)
    for(const value of [...item.hints,...item.steps,item.correction,item.takeaway])expect(value.trim()).toBeTruthy()
  }
})
