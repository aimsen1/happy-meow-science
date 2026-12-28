import { it, expect } from 'vitest'
import { fireEvent,render,screen } from '@testing-library/react'
import CompassGeometry,{ construction } from '../components/animations/CompassGeometry'
import { track } from '../components/animations/InclineTiming'
import { oxygenRatio } from '../components/animations/MassRatios'
import { historyForExperiment } from '../data/history'
import { lessonsForLab } from '../lib/labLessons'

it('双圆交点满足两条半径，内切和外切都不成三角形',()=>{
  for(let d=2;d<=10;d++) for(let a=1;a<=10;a++) for(let b=1;b<=10;b++){
    const {x,y,count}=construction(d,a,b)
    const [p,q,r]=[a,b,d].sort((l,h)=>l-h)
    expect(count).toBe(p+q===r?1:p+q>r?2:0)
    if(count){
      expect(Math.hypot(x,y)).toBeCloseTo(a)
      expect(Math.hypot(x-d,y)).toBeCloseTo(b)
    }
  }
  render(<CompassGeometry/>)
  fireEvent.click(screen.getByText('刚好外切'))
  expect(screen.getByText('外切')).toBeTruthy()
  fireEvent.click(screen.getByText('都取 AB 长'))
  expect(screen.getByText('等边三角形')).toBeTruthy()
})

it('分段路程之和等于累计值',()=>{
  for(let v=0;v<=8;v++){
    const parts=[1,2,3,4].map(t=>track(v,t)-track(v,t-1))
    expect(parts).toEqual([2+v,6+v,10+v,14+v])
    expect(parts.reduce((a,b)=>a+b)).toBe(track(v,4))
  }
})

it('原样与等碳的氧质量比',()=>{
  expect(oxygenRatio(2,1)).toBe('1∶1')
  expect(oxygenRatio(3,5)).toBe('3∶10')
  for(let i=1;i<=6;i++) expect(oxygenRatio(i,i)).toBe('1∶2')
})

it('三项实验能回到对应史料与课时',()=>{
  expect(lessonsForLab('mass-ratios').map(r=>r.section.title)).toEqual(['化学式与化合价','分子和原子','二氧化碳和一氧化碳'])
  for(const [id,story,title] of [
    ['compass-geometry','euclid','等腰三角形'],
    ['incline-timing','incline','测量平均速度'],
    ['mass-ratios','dalton','化学式与化合价'],
  ] as const){
    const links=historyForExperiment(id)
    expect(links.map(link=>link.event.id)).toEqual([story])
    expect(links[0].cue).toBeTruthy()
    expect(lessonsForLab(id)[0].section.title).toBe(title)
  }
})
