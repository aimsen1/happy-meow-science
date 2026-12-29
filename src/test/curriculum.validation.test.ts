import { mathNotes } from '../data/math/notes'
import { puzzles } from '../data/math/puzzles'
import { describe, expect, it } from 'vitest'
import { existsSync } from 'node:fs'
import { join } from 'node:path'
import { physicsNotes } from '../data/physics/notebook'
import { challenges } from '../data/physics/challenges'
import { registry, type AnimationId } from '../components/animations/registry'
import { catalog } from '../lib/catalog'
import { books } from '../data/books'
import { validateCurriculum } from '../lib/validateCurriculum'
import type { Difficulty, Exercise } from '../types/curriculum'
import { featuredChapters } from '../data/featured'
import katex from 'katex'
import 'katex/contrib/mhchem'
import { lessonFigures, mathFigures } from '../components/MathFigure'
import { chemistryExploreIndex } from '../data/chemistry/explore'
import { historyInquiries } from '../data/history/inquiries'
import { historyTrails } from '../data/history/trails'
import { historySubjects } from '../data/history/types'
import { gw150914 } from '../data/history/gw150914'
import { scienceHistories } from '../data/history'
import { historyArchive } from '../data/history/exhibits'
import { fullereneMass, jupiterObservations } from '../data/history/observations'
import { animationTopics } from '../data/animationTopics'
import { animationGuides } from '../data/animationGuides'
import { mathLessonFigures } from '../components/MathLessonFigures'
import { physicsLessonFigures } from '../components/PhysicsLessonFigures'
import { chemistryLessonFigures } from '../components/chemistryFigures/LessonMaps'
import { conceptVisualFigures } from '../components/chemistryFigures/ConceptVisuals'
import { teachingFigures } from '../components/TeachingFigures'
import { lifePhysics } from '../data/physics/life'
import { formulas, units } from '../data/physics/reference'

describe('教材数据校验', () => {
  it('物理和化学 127 节都有重点、分项解释和可渲染的图，全部新图都有课时使用', () => {
    const figureIds = new Set<string>()
    const takeaways = new Set<string>()
    for (const book of books.filter(b=>b.subject!=='math')) {
      for (const chapter of book.chapters) for (const section of chapter.sections) {
        const map = section.lessonMap!
        expect(map,section.title).toBeDefined()
        expect(map.takeaway,section.title).toBeTruthy()
        expect(takeaways.has(map.takeaway),section.title).toBe(false)
        takeaways.add(map.takeaway)
        expect(new Set(map.nodes.map(([label])=>label)).size,section.title).toBe(map.nodes.length)
        const figure = map.figure!
        expect(figure.id,section.title).toMatch(new RegExp('^'+book.subject+'-'))
        expect(lessonFigures[figure.id],section.title).toBeTruthy()
        figureIds.add(figure.id)
        if (section.figure) figureIds.add(section.figure.id)
        for (const point of section.knowledge) if (point.figure) figureIds.add(point.figure.id)
      }
    }
    expect(takeaways.size).toBe(127)
    for (const [prefix,figures] of [['physics',physicsLessonFigures],['chemistry',chemistryLessonFigures]] as const) {
      for (const id of Object.keys(figures)) expect(figureIds.has(prefix+'-'+id),id).toBe(true)
    }
  })
  it.each([
    ['physics',3,22,85,640],
    ['chemistry',2,12,42,289],
  ] as const)('%s 全册均有讲解、示意图、跟做例题及分层题', (subject, bookCount, chapterCount, sectionCount, exerciseCount) => {
    const volumes = books.filter(book=>book.subject===subject)
    const chapters = volumes.flatMap(book=>book.chapters)
    const sections = chapters.flatMap(chapter=>chapter.sections)
    expect(volumes).toHaveLength(bookCount)
    expect(chapters).toHaveLength(chapterCount)
    expect(sections).toHaveLength(sectionCount)
    expect(sections.flatMap(section=>section.exercises)).toHaveLength(exerciseCount)
    for (const section of sections) {
      expect(section.knowledge.length,section.title).toBeGreaterThanOrEqual(2)
      expect(new Set(section.knowledge.map(point=>point.title)).size,section.title).toBe(section.knowledge.length)
      expect(section.knowledge.some(point=>point.tip?.trim()),section.title).toBe(true)
      expect(section.examPoints.length,section.title).toBeGreaterThan(0)
      expect(new Set(section.examPoints.map(point=>point.title)).size,section.title).toBe(section.examPoints.length)
      expect(section.pitfalls.length,section.title).toBeGreaterThan(0)
      expect(section.workedExample?.steps.length,section.title).toBeGreaterThanOrEqual(2)
      expect(section.figure?.caption.trim(),section.title).toBeTruthy()
      expect(Object.hasOwn(lessonFigures,section.figure!.id),section.title).toBe(true)
      expect(section.exercises.length,section.title).toBeGreaterThanOrEqual(4)
      for (const difficulty of ['easy','medium','hard']) expect(section.exercises.some(q=>q.difficulty===difficulty),section.title).toBe(true)
      expect(section.exercises.some(q=>q.featured),section.title).toBe(true)
    }
  })
  it('物理每课均有概念对照且每章有一道原创证据推理题', () => {
    const chapters = books.filter(book=>book.subject==='physics').flatMap(book=>book.chapters)
    const titles = new Set<string>()
    for (const chapter of chapters) {
      const reviewed = chapter.sections.flatMap(section=>section.conceptComparisons ?? [])
      for(const section of chapter.sections) expect(section.conceptComparisons,section.title).toHaveLength(1)
      reviewed.forEach(({title})=>titles.add(title))
      const selected = chapter.sections.flatMap(section=>section.exercises.filter(q=>q.id.endsWith('-evidence-review')))
      expect(selected,chapter.title).toHaveLength(1)
      expect(selected[0].evidence?.caption,selected[0].id).toBeTruthy()
      expect(selected[0].steps.length,selected[0].id).toBeGreaterThanOrEqual(2)
    }
    expect(titles.size).toBe(85)
  })
  it('数学每课均有概念对照且每章有一道原创证据推理题', () => {
    const chapters = books.filter(book=>book.subject==='math').flatMap(book=>book.chapters)
    const titles = new Set<string>()
    for (const chapter of chapters) {
      const reviewed = chapter.sections.flatMap(section=>section.conceptComparisons ?? [])
      for(const section of chapter.sections) expect(section.conceptComparisons,section.title).toHaveLength(1)
      reviewed.forEach(({title})=>titles.add(title))
      const selected = chapter.sections.flatMap(section=>section.exercises.filter(q=>q.id.endsWith('-evidence-review')))
      expect(selected,chapter.title).toHaveLength(1)
      expect(selected[0].evidence?.caption,selected[0].id).toBeTruthy()
      expect(selected[0].steps.length,selected[0].id).toBeGreaterThanOrEqual(2)
    }
    expect(titles.size).toBe(89)
  })
  it('化学 12 个单元均有原创证据推理题', () => {
    const chapters = books.filter(book=>book.subject==='chemistry').flatMap(book=>book.chapters)
    expect(chapters).toHaveLength(12)
    for (const chapter of chapters) {
      const selected = chapter.sections.flatMap(section=>section.exercises.filter(q=>q.id.endsWith('-evidence-review')))
      expect(selected,chapter.title).toHaveLength(1)
      expect(selected[0].evidence?.caption,selected[0].id).toBeTruthy()
      expect(selected[0].steps.length,selected[0].id).toBeGreaterThanOrEqual(2)
    }
  })
  it('三科各四个重点课时有独立图解、跟做例题和不同条件的先做图表题', () => {
    const figureIds = new Set<string>()
    for (const subject of ['math','physics','chemistry']) {
      const sections = books.filter(book=>book.subject===subject)
        .flatMap(book=>book.chapters.flatMap(chapter=>chapter.sections)).filter(section=>section.visualExample)
      expect(sections).toHaveLength(4)
      for (const section of sections) {
        const id = section.lessonMap!.figure!.id
        expect(teachingFigures[id], section.title).toBeTruthy()
        figureIds.add(id)
        const practice = section.exercises[0]
        expect(practice.id, section.title).toContain('-diagram-transfer-')
        expect(practice.evidence, section.title).toBeDefined()
        expect(practice.prompt, section.title).not.toBe(section.visualExample!.prompt)
        expect(practice.steps.length, section.title).toBeGreaterThanOrEqual(2)
      }
    }
    expect(figureIds).toEqual(new Set(Object.keys(teachingFigures)))
  })
  it('物理每节含精讲、自检与原创图表题，各类证据都能显示', () => {
    const sections = books.filter(book=>book.subject==='physics').flatMap(book=>book.chapters.flatMap(chapter=>chapter.sections))
    const evidence = new Set<string>()
    for (const section of sections) {
      expect(section.knowledge.length,section.title).toBeGreaterThanOrEqual(5)
      expect(section.knowledge.filter(point=>!point.inquiry&&(point.details?.length??0)>=2),section.title).toHaveLength(3)
      expect(section.knowledgeCheck?.question,section.title).toBeTruthy()
      expect(section.knowledgeCheck?.answer,section.title).toBeTruthy()
      expect(section.reference,section.title).toMatch(/^\/subject\/physics\/reference\?group=/)
      for (const point of section.knowledge) {
        if (point.figure) expect(Object.hasOwn(lessonFigures,point.figure.id),point.title).toBe(true)
      }
      const visual = section.exercises.filter(q=>q.id.includes('-visual-'))
      expect(visual,section.title).toHaveLength(1)
      const question = visual[0]
      if (question.figure) expect(Object.hasOwn(lessonFigures,question.figure.id),question.id).toBe(true)
      expect(question.figure||question.evidence,question.id).toBeTruthy()
      expect(question.steps.length,question.id).toBeGreaterThanOrEqual(2)
      evidence.add(question.evidence?.kind??'figure')
    }
    expect(evidence).toEqual(new Set(['ruler','plot','table','figure']))
  })
  it('物理每节的应用讲解都有独立习题，覆盖三档难度、三种题型及三种图表证据', () => {
    const sections = books.filter(book=>book.subject==='physics').flatMap(book=>book.chapters.flatMap(chapter=>chapter.sections))
    const prompts = new Set<string>()
    const evidence = new Set<string>()
    const types = new Set<string>()
    const levels = new Set<string>()
    let visualCount = 0
    for (const section of sections) {
      const concepts = section.knowledge.filter(point=>point.inquiry)
      const questions = section.exercises.filter(question=>question.inquiry)
      expect(concepts,section.title).toHaveLength(1)
      expect(concepts[0].details,section.title).toHaveLength(2)
      expect(questions,section.title).toHaveLength(1)
      const [question] = questions
      expect(question.tags,question.id).toContain(concepts[0].title)
      expect(question.steps.length,question.id).toBeGreaterThanOrEqual(2)
      expect(prompts.has(question.prompt),question.id).toBe(false)
      expect(section.exercises.some(q=>q!==question&&q.prompt===question.prompt),question.id).toBe(false)
      if (question.type==='choice') {
        expect(question.options,question.id).toHaveLength(4)
        expect(new Set(question.options).size,question.id).toBe(4)
        expect(question.options?.[question.correctOption!],question.id).toBe(question.answer)
      }
      if (question.evidence) {
        evidence.add(question.evidence.kind)
        visualCount++
      }
      prompts.add(question.prompt)
      types.add(question.type)
      levels.add(question.difficulty)
    }
    expect(prompts.size).toBe(85)
    expect(visualCount).toBe(34)
    expect(evidence).toEqual(new Set(['table','diagram','plot']))
    expect(types).toEqual(new Set(['choice','fill','solution']))
    expect(levels).toEqual(new Set(['easy','medium','hard']))
  })
  it('物理生活照片保存在静态目录，案例和速查项关联有效课时', () => {
    const chapters = books.filter(book=>book.subject==='physics').flatMap(book=>book.chapters)
    expect(lifePhysics).toHaveLength(10)
    expect(formulas).toHaveLength(42)
    expect(units).toHaveLength(30)
    for (const {chapter,section,photo,figure} of lifePhysics) {
      expect(chapters.find(ch=>ch.number===chapter)?.sections[section-1]?.photo).toBe(photo)
      expect(existsSync(join('public',photo.file)),photo.file).toBe(true)
      expect(photo.source).toMatch(/^https:\/\/commons\.wikimedia\.org\/wiki\/File:/)
      expect(photo.author).toBeTruthy()
      expect(photo.license).toBeTruthy()
      expect(Object.hasOwn(lessonFigures,figure.id)).toBe(true)
    }
    for (const [,chapter,title] of [...formulas,...units]) {
      expect(chapters.some(ch=>ch.number===chapter),title).toBe(true)
    }
  })
  it('三科每章均有新增客观题和综合题，答案与选项对应', () => {
    let reviewed = 0
    let applied = 0
    for (const chapter of books.flatMap(book=>book.chapters)) {
      const questions = chapter.sections.flatMap(section=>section.exercises)
      const reviews = questions.filter(q=>/-review-\d+$/.test(q.id))
      expect(reviews.some(q=>q.type==='choice'),chapter.title).toBe(true)
      expect(reviews.some(q=>q.type==='solution'&&q.steps.length>=2),chapter.title).toBe(true)
      for (const q of reviews.filter(q=>q.type==='choice')) {
        expect(q.options?.[q.correctOption!],q.id).toBe(q.answer)
        expect(new Set(q.options).size,q.id).toBe(4)
      }
      reviewed += reviews.length
      applied += questions.filter(q=>/-applied-\d+$/.test(q.id)).length
    }
    expect(reviewed).toBe(138)
    expect(applied).toBe(123)
  })
  it('化学拓展的图解、实验和课时链接均有效', () => {
    expect(chemistryExploreIndex.map(([id])=>id)).toEqual(['life','fun','history'])
    for (const [id,module] of chemistryExploreIndex.filter(([id])=>id==='fun')) {
      expect(module.articles,id).toHaveLength(8)
      for (const article of module.articles) {
        const [book,chapter,section] = article.lesson
        const lesson = books.find(b=>b.id===book)?.chapters.find(c=>c.number===chapter)?.sections[section-1]
        expect(lesson,article.title).toBeDefined()
        expect(Object.hasOwn(lessonFigures,article.figure.id),article.title).toBe(true)
        expect(Object.hasOwn(lessonFigures,article.context.figure.id),article.title).toBe(true)
        expect(article.context.explanation.trim(),article.title).toBeTruthy()
        if (article.experiment) {
          expect(Object.hasOwn(animationTopics,article.experiment),article.title).toBe(true)
          expect(lesson?.animationIds,article.title).toContain(article.experiment)
        }
      }
    }
  })
  it('每项动画在实验目录中都有可操作的说明', () => {
    expect(Object.keys(animationGuides)).toEqual(Object.keys(animationTopics))
    expect(Object.values(animationGuides).every(guide => guide.summary.trim())).toBe(true)
  })
  it('三科科学史的史料、来源、课时和互动链接均有效', () => {
    const ids = new Set<string>()
    const files = new Set<string>()
    for (const [subject, history] of Object.entries(scienceHistories)) {
      expect(history.events.length).toBeGreaterThanOrEqual(subject==='math'?7:20)
      expect(new Set(history.events.map(event=>event.era))).toEqual(new Set(Object.keys(history.eras)))
      for (const event of history.events) {
        expect(ids.has(event.id), event.id).toBe(false)
        ids.add(event.id)
        expect(event.id).toMatch(/^[a-z]+(?:-[a-z]+)*$/)
        const [bookId, chapterNumber, sectionNumber] = event.lesson
        const book = books.find(book=>book.id===bookId && book.subject===subject)
        const section = book?.chapters.find(chapter=>chapter.number===chapterNumber)?.sections[sectionNumber-1]
        expect(section,event.id).toBeDefined()
        if (event.animation) {
          expect(Object.hasOwn(animationTopics, event.animation), event.id).toBe(true)
          expect(event.labCue?.trim(), event.id).toBeTruthy()
        }
        if (event.related) expect(scienceHistories[event.related[0]].events.some(item=>item.id===event.related?.[1]),event.id).toBe(true)
        const views = historyArchive(event)
        expect(new Set(views.map(view => view.label)).size, event.id).toBe(views.length)
        for (const { photo, points = [] } of views) {
          expect(existsSync(join('public', photo.file)), photo.file).toBe(true)
          expect(files.has(photo.file), photo.file).toBe(false)
          files.add(photo.file)
          expect(photo.width * photo.height).toBeGreaterThan(0)
          expect(photo.alt && photo.caption && photo.author && photo.license).toBeTruthy()
          expect(photo.source).toMatch(/^https:\/\/(?:commons\.wikimedia\.org\/wiki\/File:|archive\.org\/details\/|www\.metmuseum\.org\/art\/collection\/search\/\d+$)/)
          if (photo.license.startsWith('CC')) expect(photo.licenseUrl).toMatch(/^https:\/\/creativecommons\.org\//)
          expect(new Set(points.map(point => point.label)).size, photo.file).toBe(points.length)
          for (const point of points) {
            expect(point.label && point.description, photo.file).toBeTruthy()
            expect([point.x, point.y].every(value => value > 0 && value < 100), photo.file).toBe(true)
          }
        }
        expect(event.source[1]).toMatch(/^https:\/\//)
        for (const paragraph of [event.title, event.question, ...event.story, ...event.check]) {
          for (const [,formula] of paragraph.matchAll(/\$([^$]+)\$/g)) {
            expect(()=>katex.renderToString(formula,{throwOnError:true}),event.id).not.toThrow()
          }
        }
      }
    }
    expect(files.size).toBeGreaterThanOrEqual(43)
  })
  it('科学史证据练习有作品归属、可读数据及可核对的选项', () => {
    for (const science of Object.values(scienceHistories)) {
      expect(science.events.filter(event => historyInquiries[event.id]).length).toBeGreaterThanOrEqual(7)
    }
    const stories = Object.values(scienceHistories).flatMap(science => science.events)
    for (const [storyId, inquiry] of Object.entries(historyInquiries)) {
      expect(stories.some(story => story.id === storyId), storyId).toBe(true)
      expect(inquiry?.source[1], storyId).toMatch(/^https:\/\//)
      expect(inquiry?.tasks.length, storyId).toBeGreaterThanOrEqual(2)
      for (const task of inquiry?.tasks ?? []) {
        expect(new Set(task.choices).size, task.label).toBe(3)
        expect(task.choices[task.answer], task.label).toBeTruthy()
        expect(task.feedback.every(Boolean), task.label).toBe(true)
        const { observation } = task
        if (observation.kind === 'table') {
          for (const row of observation.rows) expect(row.length, task.label).toBe(observation.headers.length)
        }
        if (observation.kind === 'bars') {
          expect(observation.bars.every(([,count]) => count >= 0 && count <= observation.ticks.at(-1)!), task.label).toBe(true)
        }
      }
    }
    expect(Object.values(historyInquiries).flatMap(inquiry => inquiry?.tasks ?? [])).toHaveLength(43)
    expect(jupiterObservations.map(record => record.offsets?.length ?? null)).toEqual([3, 4, 4, null, 2])
    expect(jupiterObservations[0].offsets).toEqual([-1.5, 2, 12])
    expect(fullereneMass.observed / fullereneMass.carbon12).toBe(60)
    expect(gw150914.map(([time]) => time)).toEqual(Array.from({length:121}, (_, index) => index+325))
    expect(gw150914.every(([,h1,l1]) => [h1,l1].every(sample => Number.isFinite(sample) && Math.abs(sample) <= 1.2))).toBe(true)
  })
  it('三科的专题导读依时代顺序连接同学科故事，证据任务标识可用于保存进度', () => {
    for (const subject of historySubjects) {
      const routes = historyTrails[subject]
      expect(routes.length).toBeGreaterThanOrEqual(3)
      expect(new Set(routes.flatMap(route=>route.stops.map(([id])=>id)))).toEqual(new Set(scienceHistories[subject].events.map(event=>event.id)))
      expect(new Set(routes.map(route=>route.id)).size).toEqual(routes.length)
      for (const route of routes) {
        expect(route.stops.length).toBeGreaterThanOrEqual(3)
        const order = route.stops.map(([id,cue]) => {
          expect(cue).toBeTruthy()
          return scienceHistories[subject].events.findIndex(event=>event.id===id)
        })
        expect(order[0]).toBeGreaterThanOrEqual(0)
        expect(order.slice(1).every((index,i)=>index>order[i]),route.id).toBe(true)
      }
    }
    for (const inquiry of Object.values(historyInquiries)) {
      const ids = inquiry?.tasks.map(task=>task.id) ?? []
      expect(new Set(ids).size).toBe(ids.length)
      expect(ids.every(id=>/^[a-z]+(?:-[a-z]+)*$/.test(id))).toBe(true)
    }
  })
  it('科学史里的关键公式保留 LaTeX 反斜杠与化学式标记', () => {
    const matter = scienceHistories.chemistry.events.find(event=>event.id==='avogadro')
    const pressure = scienceHistories.physics.events.find(event=>event.id==='torricelli')
    expect(matter?.story.join(' ')).toContain('\\ce{2H2 + O2 -> 2H2O}')
    expect(pressure?.story.join(' ')).toContain('p\\approx\\rho gh')
    const incline = scienceHistories.physics.events.find(event=>event.id==='incline')
    expect(incline?.check[1]).toContain('2\\times 2^2=8\\ \\mathrm{cm}')
  })
  it('化学 42 个课时都配有六项精讲、实物照片、至少两张不同图和一道自检', () => {
    const sections = books.filter(book=>book.subject==='chemistry').flatMap(book=>book.chapters.flatMap(chapter=>chapter.sections))
    let figures = 0
    const usedConceptVisuals = new Set<string>()
    for (const section of sections) {
      expect(section.knowledge.length,section.title).toBeGreaterThanOrEqual(6)
      expect(section.photo,section.title).toBeDefined()
      expect(existsSync(join('public',section.photo!.file)),section.photo!.file).toBe(true)
      expect(section.knowledgeCheck?.question,section.title).toBeTruthy()
      expect(section.knowledgeCheck?.answer,section.title).toBeTruthy()
      const ids = new Set<string>()
      for (const point of section.knowledge) {
        expect(point.details?.length,point.title).toBeGreaterThanOrEqual(2)
        if (!point.figure) continue
        expect(Object.hasOwn(lessonFigures,point.figure.id),point.title).toBe(true)
        expect(point.figure.caption.trim(),point.title).toBeTruthy()
        ids.add(point.figure.id)
        const bare = point.figure.id.replace(/^chemistry-/,'')
        if (Object.hasOwn(conceptVisualFigures,bare)) usedConceptVisuals.add(bare)
        figures++
      }
      expect(ids.size,section.title).toBeGreaterThanOrEqual(2)
    }
    expect(figures).toBeGreaterThanOrEqual(106)
    expect(usedConceptVisuals).toEqual(new Set(Object.keys(conceptVisualFigures)))
  })
  it('数学六册每一节均有知识、联想、考点、易错辨析与原创练习', () => {
    const volumes = books.filter(book => book.subject === 'math')
    expect(volumes).toHaveLength(6)
    const chapters = volumes.flatMap(book => book.chapters)
    const sections = chapters.flatMap(chapter => chapter.sections)
    expect(chapters).toHaveLength(29)
    expect(sections).toHaveLength(89)
    expect(sections.flatMap(section=>section.exercises)).toHaveLength(636)
    const usedNewFigures = new Set<string>()
    const evidenceTypes = new Set<string>()
    const questionTypes = new Set<string>()
    for (const section of sections) {
      const concepts = section.knowledge.filter(point=>point.core)
      const extension = concepts.filter(point=>point.details?.length)
      expect(extension,section.title).toHaveLength(1)
      expect(extension[0].details![0].trim(),section.title).toBeTruthy()
      expect(concepts.length,section.title).toBeGreaterThanOrEqual(3)
      expect(new Set(concepts.map(point=>point.title)).size,section.title).toBe(concepts.length)
      expect(section.knowledge.find(point=>!point.core)?.details,section.title).toHaveLength(2)
      expect(section.lessonMap?.takeaway,section.title).toBeTruthy()
      const mapFigure = section.lessonMap!.figure!
      expect(mathFigures[mapFigure.id],section.title).toBeTruthy()
      if (Object.hasOwn(mathLessonFigures,mapFigure.id.slice(5))) usedNewFigures.add(mapFigure.id.slice(5))
      expect(section.knowledge.some(point => point.tip?.trim()), section.title).toBe(true)
      expect(section.examPoints.length, section.title).toBeGreaterThan(0)
      expect(section.pitfalls.length, section.title).toBeGreaterThan(0)
      expect(section.exercises.length, section.title).toBeGreaterThanOrEqual(4)
      expect(new Set(section.exercises.map(q=>q.difficulty)).size, section.title).toBe(3)
      expect(section.workedExample, section.title).toBeDefined()
      const example=section.workedExample!
      expect(example.strategy.trim(),section.title).toBeTruthy()
      expect(example.steps.length,section.title).toBeGreaterThanOrEqual(2)
      expect(section.exercises.some(q=>q.prompt===example.prompt),section.title).toBe(false)
      expect(section.followUpExample?.prompt,section.title).toBeTruthy()
      expect(section.followUpExample?.prompt,section.title).not.toBe(example.prompt)
      expect(section.figure, section.title).toBeDefined()
      expect(Object.hasOwn(mathFigures, section.figure!.id), section.title).toBe(true)
      expect(section.figure!.caption.trim()).toBeTruthy()
      const visual = section.exercises.filter(q=>/-visual-1$/.test(q.id))
      expect(visual,section.title).toHaveLength(1)
      const question = visual[0]
      expect(question.evidence?.caption.trim(),section.title).toBeTruthy()
      expect(question.steps.length,section.title).toBeGreaterThanOrEqual(2)
      if(question.type==='choice') {
        expect(question.options,section.title).toHaveLength(4)
        expect(new Set(question.options).size,section.title).toBe(4)
        expect(question.options?.[question.correctOption!],section.title).toBe(question.answer)
      }
      evidenceTypes.add(question.evidence!.kind)
      questionTypes.add(question.type)
      for (const question of section.exercises) {
        if (question.figure) {
          expect(Object.hasOwn(mathFigures, question.figure.id), question.id).toBe(true)
          expect(question.figure.caption.trim()).toBeTruthy()
        }
      }
    }
    for (const chapter of chapters) {
      const added = chapter.sections.flatMap(section=>section.exercises).filter(q=>q.id.endsWith('-extension-1'))
      expect(added,chapter.title).toHaveLength(1)
      expect(added[0].tags).toContain('进阶应用')
      expect(added[0].steps.length,chapter.title).toBeGreaterThanOrEqual(2)
      if (added[0].type==='choice') expect(added[0].options?.[added[0].correctOption!]).toBe(added[0].answer)
    }
    expect(usedNewFigures).toEqual(new Set(Object.keys(mathLessonFigures)))
    expect(evidenceTypes).toEqual(new Set(['diagram','table','plot','bars']))
    expect(questionTypes).toEqual(new Set(['choice','fill','solution']))
  })
  it('三科各有至少两章完整样板，逐章检查三档习题与教学内容', () => {
    const totals = { math:0, physics:0, chemistry:0 }
    const seen = new Set<string>()
    for (const ref of featuredChapters) {
      const book = books.find(b => b.id === ref.bookId)!
      const chapter = book.chapters.find(ch => ch.id === ref.chapterId)!
      const key = book.id + '/' + chapter.id
      expect(seen.has(key)).toBe(false)
      seen.add(key)
      totals[book.subject]++
      for (const section of chapter.sections) expect(section.knowledge.length, section.title).toBeGreaterThanOrEqual(2)
      expect(chapter.sections.flatMap(s=>s.examPoints).length, key).toBeGreaterThanOrEqual(3)
      expect(chapter.sections.flatMap(s=>s.pitfalls).length, key).toBeGreaterThanOrEqual(2)
      const questions = chapter.sections.flatMap(s=>s.exercises)
      for (const level of ['easy','medium','hard']) expect(questions.filter(q=>q.difficulty===level).length,key).toBeGreaterThanOrEqual(3)
      expect(questions.some(q=>q.featured)).toBe(true)
    }
    for (const count of Object.values(totals)) expect(count).toBeGreaterThanOrEqual(2)
  })
  it('实际题干、知识点、答案和解析中的公式均可由 KaTeX 与 mhchem 渲染', () => {
    const errors: string[] = []
    const lessons = books.flatMap(b=>b.chapters.flatMap(c=>c.sections)).map(section => {
      const examples=[section.workedExample,section.followUpExample,section.visualExample]
      const texts = [
        ...examples.flatMap(example=>example ? [example.prompt,example.strategy,example.answer,...example.steps,
          example.evidence?.caption ?? '', ...(example.evidence?.kind==='table'?[...example.evidence.headers,...example.evidence.rows.flat()]:[])] : []),
        section.figure?.caption ?? '',
        section.knowledgeCheck?.question ?? '', section.knowledgeCheck?.answer ?? '',
        section.conceptNote?.question ?? '', section.conceptNote?.answer ?? '',
        ...(section.conceptComparisons ?? []).flatMap(({ title, criterion, sides, check }) => [
          title, criterion, ...sides.flatMap(side => [side.label, side.explanation, side.example]), check.question, check.answer,
        ]),
        section.lessonMap?.takeaway ?? '', ...(section.lessonMap?.nodes.flat() ?? []), section.lessonMap?.figure?.caption ?? '',
        ...section.knowledge.flatMap(k=>[k.title,k.explanation,k.tip ?? '',...(k.details ?? []),k.figure?.caption ?? '']),
        ...section.examPoints.flatMap(p=>[p.title,p.method]), ...section.pitfalls.flatMap(p=>[p.cause,p.guide,p.example]),
        ...section.exercises.flatMap(q=>[q.prompt,...(q.options ?? []),q.answer,...q.steps,q.figure?.caption ?? '',
          q.evidence?.caption ?? '',...(q.evidence?.kind==='table'?[...q.evidence.headers,...q.evidence.rows.flat()]:[])]),
      ]
      return { title:section.title, texts }
    })
    const articles = chemistryExploreIndex.flatMap(([,module])=>module.articles).map(article=>({
      title:article.title, texts:[...article.paragraphs,article.question,article.answer,article.figure.caption,
        article.context.explanation,article.context.figure.caption],
    }))
    const physics = [
      ...formulas.map(([, ,title,equation,...details])=>({title,texts:['$'+equation+'$',...details]})),
      ...units.map(([, ,title,...texts])=>({title,texts})),
      ...lifePhysics.map(({title,body,why,answer,figure})=>({title,texts:[body,why,answer,figure.caption]})),
    ]
    for (const {title,texts} of [...lessons,...articles,...physics]) {
      for (const text of texts) {
        const formulas = text.match(/\$\$[\s\S]+?\$\$|\$[^$\n]+?\$/g) ?? []
        for (const formula of formulas) {
          const n = formula.startsWith('$$') ? 2 : 1
          try {
            katex.renderToString(formula.slice(n,-n), { throwOnError: true, strict: 'error' })
          } catch (error) {
            errors.push(title + ' ' + formula + ' ' + String(error))
          }
        }
      }
    }
    expect(errors).toEqual([])
  })
  it('每册教材使用独立的官方阅读页与备用详情页', () => {
    const pepBooks = books.filter(b => b.edition.startsWith('人教版'))
    const readers = pepBooks.map(b => b.textbook.officialUrl)
    const alternateIds = pepBooks.map(b => {
      const href = new URL(b.textbook.smartEduUrl!)
      expect(href.origin + href.pathname).toBe('https://basic.smartedu.cn/tchMaterial/detail')
      const id = href.searchParams.get('contentId')
      expect(id).toMatch(/^[\da-f]{8}(?:-[\da-f]{4}){3}-[\da-f]{12}$/)
      return id
    })
    for (const url of readers) expect(url).toMatch(/^https:\/\/book\.pep\.com\.cn\/\d+\/mobile\/index\.html$/)
    expect(new Set(readers).size).toBe(pepBooks.length)
    expect(new Set(alternateIds).size).toBe(pepBooks.length)
  })
  it('目录、引用和题库字段有效', () => {
    expect(validateCurriculum(books)).toEqual([])
    for (const book of books) if (book.textbook.localPdf) expect(existsSync(join('public', book.textbook.localPdf))).toBe(true)
  })
  it('包含本版要求的 11 册', () => {
    expect(books.filter(b => b.edition === '人教版（2011 课标体系）').map(b => b.id)).toEqual([
      'math-7a','math-7b','math-8a','math-8b','math-9a','math-9b','physics-8a','physics-8b','physics-9','chemistry-9a','chemistry-9b',
    ])
  })
  it('检出重复章 ID、错误动画和不完整习题', () => {
    const book = structuredClone(books[0])
    book.chapters[1].id = book.chapters[0].id
    const section = book.chapters[0].sections[0]
    section.animationIds.push('missing-animation')
    const q: Exercise = { id:'test-q', type:'choice', difficulty:'easy', featured:true, prompt:'计算 1+1。', options:['1','2'], answer:'2', steps:['相加得到 2。'], tags:['加法'] }
    section.exercises.push(q, { ...q, difficulty:'invalid' as Difficulty, steps:[] })
    q.evidence = { kind:'plot', caption:'矛盾数据', x:'自变量', y:'因变量', xTicks:[0,0], yTicks:[0,1], series:[] }
    const errors = validateCurriculum([book]).join(' ')
    expect(errors).toContain('未知动画 ID')
    expect(errors).toContain('习题难度或必填字段')
    expect(errors).toContain('题目图表数据无效')
    expect(errors).toContain('book/math-7a/ch-1 ID')
    expect(errors).toContain('exercise/test-q ID')
  })
})

it('物理笔记覆盖三册，实验预测和注册表逐个对应',()=>{
  const rows=catalog.filter(row=>row.book.subject==='physics')
  expect(Object.keys(physicsNotes)).toEqual(rows.map(row=>row.number))
  for(const {number,readingText} of rows){
    const note=physicsNotes[number]
    expect(note.points.length).toBeGreaterThanOrEqual(3)
    expect(new Set(note.points.map(([name])=>name)).size).toBe(note.points.length)
    for(const text of [note.question,note.answer,...note.points.flat()]){
      expect(text.trim(),number).toBeTruthy()
      expect(readingText).toContain(text)
    }
  }
  const ids=(Object.keys(registry) as AnimationId[]).filter(id=>registry[id].subject==='physics')
  expect(new Set(Object.keys(challenges))).toEqual(new Set(ids))
  for(const id of ids){
    const item=challenges[id]!
    expect(new Set(item.options).size).toBe(2)
    expect(item.options[item.correct]&&item.task&&item.reason,id).toBeTruthy()
  }
})

it('逐点读覆盖数学全部课时，挑战与数学实验一一对应',()=>{
  const rows=catalog.filter(row=>row.book.subject==='math')
  expect(rows).toHaveLength(89)
  expect(Object.keys(mathNotes).sort()).toEqual(rows.map(row=>row.number).sort())
  for (const row of rows){
    const {question,hint,answer,points}=mathNotes[row.number]
    expect(points.length).toBeGreaterThanOrEqual(2)
    expect(new Set(points.map(([key])=>key)).size).toBe(points.length)
    for(const text of [question,hint,answer,...points.flat()]){
      expect(text.trim()).toBeTruthy()
      expect(row.readingText).toContain(text)
    }
  }
  const ids=(Object.keys(registry) as AnimationId[]).filter(id=>registry[id].subject==='math')
  expect(Object.keys(puzzles).sort()).toEqual(ids.sort())
  for(const id of ids){
    const {options,correct,reason,task}=puzzles[id]!
    expect(new Set(options).size).toBe(2)
    expect(options[correct] && reason && task).toBeTruthy()
  }
})

it('两科每章至少有一处补充讲解，校验逐点笔记数量',()=>{
  for (const [notes,total,chapters,min] of [[mathNotes,219,29,2],[physicsNotes,280,22,3]] as const){
    const entries=Object.entries(notes)
    expect(entries.flatMap(([,note])=>note.points).length).toBeGreaterThanOrEqual(total)
    for(let ch=1;ch<=chapters;ch++){
      expect(entries.some(([n,note])=>n.startsWith(ch+'.')&&note.points.length>min)).toBe(true)
    }
  }
})

it('每个数理实验都有独立纠错线索和实验后追问',()=>{
  const all=Object.values({...challenges,...puzzles})
  expect(new Set(all.map(item=>item.hint)).size).toBe(all.length)
  expect(new Set(all.map(item=>item.after[0])).size).toBe(all.length)
  for(const item of all){
    expect(item.hint).not.toBe(item.reason)
    expect(item.question).not.toBe(item.after[0])
    for(const s of [item.hint,...item.after])expect(s.trim().length).toBeGreaterThan(8)
  }
})
