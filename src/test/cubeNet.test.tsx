import { fireEvent, render, screen, within } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import { CubeNet } from '../components/animations/CubeNet'
import { corners, faceRelations, foldFrames, hingesFor } from '../components/animations/cubeGeometry'
import { cubeNets } from '../data/math/cubeNets'
import { catalog } from '../lib/catalog'

const key = (vector: readonly number[]) => vector.map(n=>Math.round(n*1e7)/1e7).join(',')
const labs = cubeNets.slice(0,11)

describe('正方体展开图', () => {
  it.each(labs)('$name 从平面沿真实公共边折成八个空间顶点', net => {
    const hinges=hingesFor(net)
    expect(hinges).toHaveLength(5)
    for (const progress of [0,.06,.26,.46,.66,.86,1]) {
      const frames=foldFrames(net,hinges,progress)
      for (const {face,parent} of hinges) {
        const edge=new Set(corners(frames[parent]).map(key))
        expect(corners(frames[face]).filter(vertex=>edge.has(key(vertex)))).toHaveLength(2)
      }
    }
    const frames=foldFrames(net,hinges,1)
    expect(new Set(frames.flatMap(frame=>corners(frame).map(key))).size).toBe(8)
    const faces=faceRelations(frames)
    expect(faces.opposite).toHaveLength(3)
    expect(faces.overlapping).toEqual([])
  })
  it.each(cubeNets.slice(11))('$name 的重复面实际出现在同一位置', net => {
    const frames=foldFrames(net,hingesFor(net),1)
    const {overlapping}=faceRelations(frames)
    expect(overlapping.length).toBeGreaterThan(0)
    for (const [a,b] of overlapping) expect(key(frames[a].center)).toBe(key(frames[b].center))
  })
  it('可逐步折叠、重置并切换反例，相对面按当前展开图计算', () => {
    render(<CubeNet/>)
    const range=screen.getByRole('slider',{name:'折叠进度'})
    fireEvent.click(screen.getByRole('button',{name:'下一步'}))
    expect(range).toHaveValue('20')
    const faces=screen.getByRole('group',{name:'选择要观察的面'})
    fireEvent.click(within(faces).getByRole('button',{name:'B'}))
    fireEvent.click(screen.getByRole('button',{name:'核对相对面'}))
    expect(screen.getByText('相对面是 B 与 D。它们不共边。')).toBeVisible()
    fireEvent.change(screen.getByRole('combobox',{name:'纸片形状'}),{target:{value:'12'}})
    expect(range).toHaveValue('0')
    fireEvent.click(screen.getByRole('button',{name:'查看重叠面'}))
    expect(screen.getByText('E 与 F 会占用同一面，另有位置空缺。')).toBeVisible()
  })
  it('第四章四节都有三档练习，空间图形与纸盒课时链接到实验',()=>{
    const rows=catalog.filter(row=>row.book.id==='math-7a' && row.chapter.number===4)
    expect(rows).toHaveLength(4)
    for(const {section} of rows) {
      expect(section.exercises.length).toBeGreaterThanOrEqual(9)
      expect(new Set(section.exercises.map(q=>q.difficulty)).size).toBe(3)
    }
    expect(rows.filter(row=>row.section.animationIds.includes('cube-net')).map(row=>row.section.id)).toEqual(['s-1','s-4'])
  })
})
