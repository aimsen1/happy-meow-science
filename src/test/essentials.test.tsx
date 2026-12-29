import {it,expect} from 'vitest'
import katex from 'katex'
import 'katex/contrib/mhchem'
import {fireEvent,render,screen} from '@testing-library/react'
import {catalog} from '../lib/catalog'
import {essentials} from '../data/essentials'
import {EssentialsPanel} from '../components/EssentialsPanel'

it('必记条目对应教材，包含明确要点和示例且公式可渲染',()=>{
  const rows=catalog.filter(r=>r.essentials)
  expect(catalog).toHaveLength(216)
  expect(rows).toHaveLength(catalog.length)
  expect(rows.length).toBe(Object.values(essentials).flatMap(Object.keys).length)
  for(const row of rows){
    const items=row.essentials!
    expect(items.length).toBeGreaterThanOrEqual(3)
    expect(items.at(-1)?.[0]).toBe('例')
    expect(new Set(items.map(([key])=>key)).size).toBe(items.length)
    for(const [key,text] of items){
      expect(key.trim()&&text.trim()).toBeTruthy()
      expect(text.split('$').length%2).toBe(1)
      for(const [,formula] of text.matchAll(/\$([^$]+)\$/g)) katex.renderToString(formula,{throwOnError:true,strict:'error'})
    }
  }
})
it('先直接显示，背诵时可单独揭开，再恢复全部',()=>{
  render(<EssentialsPanel items={essentials.math['1.1']!}/>)
  expect(screen.getByText(/非负数包括/)).toBeVisible()
  fireEvent.click(screen.getByText('遮住内容背一遍'))
  expect(screen.getByText(/非负数包括/)).not.toBeVisible()
  fireEvent.click(screen.getByRole('button',{name:'查看零'}))
  expect(screen.getByText(/非负数包括/)).toBeVisible()
  expect(screen.getByText(/收入为正/)).not.toBeVisible()
  fireEvent.click(screen.getByText('显示全部'))
  expect(screen.getByText(/收入为正/)).toBeVisible()
})
