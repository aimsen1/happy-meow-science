import { existsSync } from 'node:fs'
import { join } from 'node:path'
import katex from 'katex'
import 'katex/contrib/mhchem'
import { describe, expect, it } from 'vitest'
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
import { matchesChem } from '../pages/ChemistryResourceFrame'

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
    const match=part.match(/^(?:(\d+)\s*)?([A-Z(][A-Za-z0-9()]*)(?: [^ ]+)?$/)
    if (!match) throw Error('Unparsed term '+part)
    const [,coefficient='1',formula]=match
    const groups:Record<string,number>[]=[{}]
    const tokens=Array.from(formula.matchAll(/([A-Z][a-z]?|\(|\))(\d*)/g))
    if (tokens.map(token=>token[0]).join('')!==formula) throw Error('Unparsed formula '+formula)
    for (const [,token,digits] of tokens) {
      const amount=Number(digits||1)
      if (token==='(') groups.push({})
      else if (token===')') {
        const atoms=groups.pop()!
        const parent=groups.at(-1)!
        for (const [element,n] of Object.entries(atoms)) parent[element]=(parent[element]??0)+n*amount
      } else {
        const group=groups.at(-1)!
        group[token]=(group[token]??0)+amount
      }
    }
    expect(groups,formula).toHaveLength(1)
    for (const [element,n] of Object.entries(groups[0])) totals[element]=(totals[element]??0)+n*Number(coefficient)
  }
  return totals
}

describe('化学实验与速查数据',()=>{
  it('42 条反应逐元素配平，反应及物质化学式均可由 mhchem 渲染',()=>{
    expect(reactions).toHaveLength(42)
    expect(new Set(reactions.map(row=>row[0])).size).toBe(reactions.length)
    for (const [id,,type,theme,equation,conditions,observation,why,lesson] of reactions) {
      const [left,right]=equation.split(' -> ')
      expect(countAtoms(left),id).toEqual(countAtoms(right))
      expect(renderChemical(equation),id).toContain('class="katex"')
      for (const [,formula] of (why as string).matchAll(/\$\\ce\{([^}]+)\}\$/g)) renderChemical(formula)
      expect(conditions&&observation&&why,id).toBeTruthy()
      expect(reactionTypes[type]&&reactionThemes[theme],id).toBeTruthy()
      expect(lessonExists(lesson),id).toBe(true)
    }
    expect(substances).toHaveLength(44)
    expect(new Set(substances.map(row=>row[0])).size).toBe(substances.length)
    for (const [id,kind,formula,name,properties,use,distinction,lesson] of substances) {
      expect(renderChemical(formula),id).toContain('class="katex"')
      expect(name&&properties&&use&&distinction,id).toBeTruthy()
      expect(substanceTypes).toContain(kind)
      expect(lessonExists(lesson),id).toBe(true)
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
