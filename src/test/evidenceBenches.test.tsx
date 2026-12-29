import { it, expect } from 'vitest'
import { anglePair } from '../components/animations/ParallelAngles'
import { flightSeconds } from '../components/animations/LightDelay'
import { gasPressure } from '../components/animations/GasVolume'
import { historyForExperiment } from '../data/history'
import { lessonsForLab } from '../lib/labLessons'

it('标角方式不改变平行关系，只有同旁内角检查互补',()=>{
  expect(anglePair(70,110,0)).toMatchObject({sum:180,parallel:false})
  expect(anglePair(70,70,2)).toMatchObject({upper:110,sum:180,parallel:true})
  for(const a of [55,70,90,125])for(const b of [55,70,90,125])
    for(const mode of [0,1,2])expect(anglePair(a,b,mode).parallel).toBe(a===b)
})

it('单程光多走九千万千米就多用五分钟',()=>{
  expect(flightSeconds(60)).toBe(2000)
  expect(flightSeconds(69)-flightSeconds(60)).toBe(300)
})

it('恒温下乘积随份数变化，固定份数则不随体积变化',()=>{
  for(let v=20;v<=80;v+=5)for(const n of [1,2,3])
    expect(gasPressure(v,n)*v).toBeCloseTo(6000*n)
})

it('每个模型都能回到对应人物和课文',()=>{
  for(const [id,story,title] of [
    ['parallel-angles','xu','平行线及其判定'],
    ['light-delay','roemer','光的直线传播'],
    ['gas-volume','boyle','化学是一门以实验为基础的科学'],
  ] as const){
    const links=historyForExperiment(id)
    expect(links.map(link=>link.event.id)).toEqual([story])
    expect(links[0].cue).toBeTruthy()
    expect(lessonsForLab(id)[0].section.title).toBe(title)
  }
})
