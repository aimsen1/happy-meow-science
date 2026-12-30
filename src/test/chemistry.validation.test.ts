import { existsSync } from 'node:fs'
import { join } from 'node:path'
import katex from 'katex'
import 'katex/contrib/mhchem'
import { describe, expect, it } from 'vitest'
import { predictions } from '../data/chemistry/predictions'
import { registry } from '../components/animations/registry'
import { reasoning } from '../data/reasoning'
import { searchSite } from '../lib/siteSearch'
import { atlas } from '../data/chemistry/atlas'
import { catalog } from '../lib/catalog'
import { books } from '../data/books'
import { equipmentDrawings } from '../components/chemistryFigures/Equipment'
import { elementPhotos } from '../data/chemistry/elementPhotos'
import { equipment, equipmentGroups } from '../data/chemistry/equipment'
import { labs } from '../data/chemistry/labModel'
import { elementFamilies, periodicElements, periodOf } from '../data/chemistry/periodic'
import { reactions, reactionThemes, reactionTypes } from '../data/chemistry/reactionBook'
import { chemistryLessonPath, chemistryResources } from '../data/chemistry/resourceLinks'
import { substances, substanceTypes } from '../data/chemistry/substances'
import { experimentVideos } from '../data/chemistry/videos'
import { chemistryGallery } from '../data/chemistry/gallery'
import { chemistryLifeCases } from '../data/chemistry/lifeCases'
import { substancePhotos } from '../components/SubstanceImages'
import { atomCounts } from '../lib/chemicalComposition'
import { matchesChem } from '../pages/ChemistryResourceFrame'

it('逐点读覆盖两册课题和实验，双图有效，每条笔记可被检索', () => {
  const rows=catalog.filter(row=>row.book.subject==='chemistry')
  expect(Object.keys(atlas)).toEqual(rows.map(row=>row.number))
  for (const {number,content} of rows) {
    const note=atlas[number]
    expect(new Set(note.photos).size).toBe(2)
    for(const photo of note.photos) expect(Object.hasOwn(chemistryGallery,photo),number).toBe(true)
    expect(note.summary && note.answer && note.cue && note.extend,number).toBeTruthy()
    expect(note.groups.length).toBeGreaterThanOrEqual(2)
    for (const {points} of note.groups) {
      expect(new Set(points.map(([label])=>label)).size).toBe(points.length)
      for(const [label,explanation] of points) {
        expect(label && explanation,number).toBeTruthy()
        expect(content).toContain(explanation)
      }
    }
  }
})

const lessonPaths = books.filter(book=>book.subject==='chemistry').flatMap(book=>
  book.chapters.flatMap(chapter=>chapter.sections.map((section,index)=>({
    section,path:'/subject/chemistry/book/'+book.id+'/chapter/'+chapter.id+'?section=s-'+(index+1),
  }))))
const lessonExists = (lesson:readonly [number,number]) => lessonPaths.some(({path})=>path===chemistryLessonPath(...lesson))
const assetExists = (type:string,file:string) => existsSync(join('public','chemistry',type,file))
const renderChemical = (notation:string) => katex.renderToString('\\ce{'+notation+'}',{strict:'error',throwOnError:true})

function countAtoms(side:string) {
  const totals:Record<string,number>={}
  for (const part of side.split(' + ')) {
    const atoms=atomCounts(part.replace(/ [\^v]$/,''))
    for (const [element,n] of Object.entries(atoms)) totals[element]=(totals[element]??0)+n
  }
  return totals
}

describe('化学实验与速查数据',()=>{
  it('78 条等号方程式均已配平并配有现象与用途，化学式可由 mhchem 渲染',()=>{
    expect(reactions).toHaveLength(78)
    expect(new Set(reactions.map(row=>row[0])).size).toBe(reactions.length)
    for (const [id,,type,theme,equation,conditions,observation,why,lesson,application] of reactions) {
      const sides=equation.split(' = ')
      expect(sides,id).toHaveLength(2)
      expect(equation,id).not.toContain('->')
      const [left,right]=sides
      expect(countAtoms(left),id).toEqual(countAtoms(right))
      for (const side of sides) expect(renderChemical(side),id).toContain('class="katex"')
      for (const [,formula] of (why as string).matchAll(/\$\\ce\{([^}]+)\}\$/g)) renderChemical(formula)
      expect(conditions&&observation&&why&&application,id).toBeTruthy()
      expect(reactionTypes[type]&&reactionThemes[theme],id).toBeTruthy()
      expect(lessonExists(lesson),id).toBe(true)
    }
    expect(substances).toHaveLength(87)
    expect(new Set(substances.map(row=>row[0])).size).toBe(substances.length)
    for (const [id,kind,formula,name,properties,use,distinction,lesson] of substances) {
      expect(renderChemical(formula),id).toContain('class="katex"')
      expect(Object.keys(atomCounts(formula)).length,id).toBeGreaterThan(0)
      expect(name&&properties&&use&&distinction,id).toBeTruthy()
      expect(substanceTypes).toContain(kind)
      expect(lessonExists(lesson),id).toBe(true)
    }
  })

  it('物质组成图能数清化学式中的括号、重复单元与结晶水',()=>{
    expect(atomCounts('Al2(SO4)3')).toEqual({Al:2,S:3,O:12})
    expect(atomCounts('CuSO4 * 5H2O')).toEqual({Cu:1,S:1,O:9,H:10})
    expect(atomCounts('(C6H10O5)n')).toEqual({C:6,H:10,O:5})
    expect(atomCounts('3Ca(HCO3)2')).toEqual({Ca:3,H:6,C:6,O:18})
    expect(atomCounts('Zn')).toEqual({Zn:1})
  })

  it('物质图片和 14 张生活照片均有本地资源、署名及许可证',()=>{
    expect(substances.filter(([id])=>substancePhotos(id).length>0).length).toBeGreaterThanOrEqual(60)
    expect(substancePhotos('carbon')).toHaveLength(2)
    expect(chemistryLifeCases).toHaveLength(20)
    expect(new Set(chemistryLifeCases.map(story=>story.photo)).size).toBe(20)
    for (const photo of Object.values(chemistryGallery)) {
      expect(existsSync(join('public',photo.file)),photo.file).toBe(true)
      expect(photo.width*photo.height).toBeGreaterThan(0)
      expect(photo.alt&&photo.caption&&photo.author&&photo.license,photo.file).toBeTruthy()
      expect(photo.source).toMatch(/^https:\/\/commons\.wikimedia\.org\/wiki\/File:/)
      if (photo.license!=='公有领域') expect(photo.licenseUrl,photo.file).toMatch(/^https?:\/\//)
    }
    for (const {id,photo,lesson,options,correct,answer,resource} of chemistryLifeCases) {
      expect(Object.hasOwn(chemistryGallery,photo),id).toBe(true)
      expect(lessonExists(lesson),id).toBe(true)
      expect(new Set(options).size,id).toBe(3)
      expect(Boolean(options[correct]&&answer),id).toBe(true)
      const [kind,query]=resource
      const q=new URLSearchParams(query).get('q')??''
      if (kind==='substances') expect(substances.some(row=>matchesChem(q,...row.slice(1,7).map(String))),id).toBe(true)
      if (kind==='equations') expect(reactions.some(row=>matchesChem(q,row[1],row[4],row[9])),id).toBe(true)
      if (kind==='periodic') expect(periodicElements[Number(new URLSearchParams(query).get('element'))-1],id).toBeTruthy()
    }
  })

  it('118 个元素的位置唯一，电子数守恒，每张样品照有署名、许可和本地文件',()=>{
    const positions=new Set<string>()
    expect(periodicElements).toHaveLength(118)
    periodicElements.forEach(([n,symbol,name,english,family,state,,column,row,shells,property,use],index)=>{
      expect(n).toBe(index+1)
      expect(symbol&&name&&english&&state&&property&&use).toBeTruthy()
      expect(elementFamilies).toContain(family)
      expect(shells.reduce((total,count)=>total+count,0),symbol).toBe(n)
      // Neutral palladium has an empty fifth shell in its ground state.
      expect(shells.length,symbol).toBe(periodOf(row)-(symbol==='Pd'?1:0))
      expect(column).toBeGreaterThanOrEqual(1)
      expect(column).toBeLessThanOrEqual(18)
      expect(row).toBeLessThanOrEqual(10)
      const position=column+':'+row
      expect(positions.has(position),symbol).toBe(false)
      positions.add(position)
    })
    expect(new Set(periodicElements.map(element=>element[1])).size).toBe(118)
    const photos=Object.values(elementPhotos).filter(photo=>photo!==undefined)
    expect(photos).toHaveLength(64)
    for (const [file,caption,author,license,url,source] of photos) {
      expect(assetExists('elements',file),file).toBe(true)
      expect(caption&&author&&license,file).toBeTruthy()
      expect(source).toMatch(/^https:\/\/commons\.wikimedia\.org\/wiki\/File:/)
      if (license!=='公有领域') expect(url,file).toMatch(/^https?:\/\//)
    }
  })

  it('仪器、实拍与模拟的素材和课程链接完整',()=>{
    expect(equipment).toHaveLength(22)
    expect(Object.keys(equipmentDrawings).sort()).toEqual(equipment.map(row=>row[0]).sort())
    for (const [id,group,name,use,method,caution,lesson] of equipment) {
      expect(equipmentGroups).toContain(group)
      expect(name&&use&&method&&caution,id).toBeTruthy()
      expect(lessonExists(lesson),id).toBe(true)
    }
    expect(experimentVideos).toHaveLength(5)
    for (const {id,duration,source,author,licenseUrl,cues,questions,lesson,lab} of experimentVideos) {
      expect(assetExists('videos',id+'.mp4'),id).toBe(true)
      expect(assetExists('videos',id+'.jpg'),id).toBe(true)
      expect(source).toMatch(/^https:\/\/commons\.wikimedia\.org\/wiki\/File:/)
      expect(author&&licenseUrl,id).toBeTruthy()
      expect(questions.length).toBeGreaterThanOrEqual(2)
      expect(lessonExists(lesson),id).toBe(true)
      expect(!lab||Object.hasOwn(labs,lab),id).toBe(true)
      let previous=-1
      for (const [seconds,title,observation] of cues) {
        expect(seconds).toBeGreaterThan(previous)
        expect(seconds).toBeLessThan(duration)
        expect(title&&observation).toBeTruthy()
        previous=seconds
      }
    }
    for (const lab of Object.values(labs)) {
      expect(lessonExists(lab.lesson)).toBe(true)
      expect(experimentVideos.some(clip=>clip.id===lab.video)).toBe(true)
    }
  })

  it('化学 42 个课时都有包含依据、双边例证与自检的概念对照', () => {
    expect(lessonPaths).toHaveLength(42)
    const titles = new Set<string>()
    for (const { section } of lessonPaths) {
      expect(section.conceptComparisons?.length, section.title).toBeGreaterThanOrEqual(1)
      for (const { title, sides, check } of section.conceptComparisons!) {
        expect(titles.has(title), title).toBe(false)
        titles.add(title)
        expect(sides[0].example, title).not.toBe(sides[1].example)
        expect(check.answer, title).not.toBe(check.question)
      }
    }
  })

  it('42 节概念辨析的链接打开对应实验、元素或非空筛选',()=>{
    const titles=new Set<string>()
    expect(lessonPaths).toHaveLength(42)
    for (const {section} of lessonPaths) {
      const {question,answer,links}=section.conceptNote!
      expect(question&&answer,section.title).toBeTruthy()
      expect(titles.has(question),section.title).toBe(false)
      titles.add(question)
      expect(links.length,section.title).toBeGreaterThan(0)
      for (const link of links) {
        const url=new URL(link.path,'https://example.org')
        const params=url.searchParams
        const q=params.get('q')??''
        const type=url.pathname.split('/').at(-1)
        expect(chemistryResources.some(([id])=>id===type),link.path).toBe(true)
        if (type==='videos') expect(experimentVideos.some(clip=>clip.id===params.get('clip')),link.path).toBe(true)
        if (type==='periodic') expect(periodicElements.some(row=>row[0]===Number(params.get('element'))),link.path).toBe(true)
        if (type==='lab') expect(Object.hasOwn(labs,params.get('experiment')??''),link.path).toBe(true)
        if (type==='equipment') expect(equipment.some(row=>matchesChem(q,...row.slice(1,6).map(String))),link.path).toBe(true)
        if (type==='substances') expect(substances.some(row=>matchesChem(q,...row.slice(1,7).map(String))),link.path).toBe(true)
        if (type==='equations') expect(reactions.some(([,title,kind,theme,equation,conditions,observation,why])=>
          (params.get('theme')===null||params.get('theme')===theme)&&matchesChem(q,title,equation,conditions,observation,why,reactionTypes[kind],reactionThemes[theme])),link.path).toBe(true)
      }
    }
  })
})

describe('化学课内推理', () => {
  it('42 个课时各有独立判断，每个单元有一组可对照图', () => {
    const titles = new Set<string>()
    const diagrams = new Set<string>()
    for (const book of books.filter(item => item.subject === 'chemistry')) {
      for (const chapter of book.chapters) {
        expect(chapter.sections.some(section => section.chemistryCase?.diagram), chapter.title).toBe(true)
        for (const section of chapter.sections) {
          const item = section.chemistryCase!
          expect(item, section.title).toBeDefined()
          expect(titles.has(item.title)).toBe(false)
          titles.add(item.title)
          expect(new Set(item.choices).size).toBe(2)
          expect(item.choices[item.answer]).toBeTruthy()
          if (item.diagram) {
            diagrams.add(item.diagram[0])
            expect(item.diagram[1]).not.toBe(item.diagram[2])
          }
          for (const field of [item.prompt, ...item.choices, item.misconception, item.reasoning, item.transfer]) {
            expect(field.trim(), item.title).toBeTruthy()
            expect(field.split('$').length % 2, item.title).toBe(1)
            for (const [,formula] of field.matchAll(/\$([^$]+)\$/g)) {
              katex.renderToString(formula, { throwOnError: true, strict: 'error' })
              if (formula.startsWith('\\ce{') && formula.includes('->')) {
                const [left, right] = formula.slice(4, -1).split(/->(?:\[[^\]]+\])?/)
                expect(countAtoms(left.trim()), item.title).toEqual(countAtoms(right.trim()))
              }
            }
          }
        }
      }
    }
    expect(titles.size).toBe(42)
    expect(diagrams.size).toBe(12)
  })
})

it('化学实验都有独立预测、误区提示、变式和检索入口',()=>{
  const ids=Object.entries(registry).filter(([,v])=>v.subject==='chemistry').map(([id])=>id)
  expect(Object.keys(predictions).sort()).toEqual(ids.sort())
  for(const [id,p] of Object.entries(predictions)){
    expect(new Set(p.options).size).toBe(2)
    expect(p.options[p.correct]).toBeTruthy()
    expect([p.hint,p.reason,p.task,...p.after].every(t=>t.length>8)).toBe(true)
    expect(searchSite(p.title).some(h=>h.path==='/animations/'+id)).toBe(true)
  }
  const units=reasoning.filter(item=>item.subject==='chemistry').map(item=>Number(item.number.split('.')[0]))
  expect(units).toEqual(Array.from({length:12},(_,i)=>i+1))
})
