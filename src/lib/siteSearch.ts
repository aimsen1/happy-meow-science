import { reasoning, reasoningPath } from '../data/reasoning'
import { graphs, graphPath } from '../data/graphs'
import { workshops } from '../data/workshops'
import { predictions } from '../data/chemistry/predictions'
import { puzzles } from '../data/math/puzzles'
import { challenges } from '../data/physics/challenges'
import { registry, type AnimationId } from '../components/animations/registry'
import { animationTopics } from '../data/animationTopics'
import { animationGuides } from '../data/animationGuides'
import { chemistryResourcePath, chemistryResources } from '../data/chemistry/resourceLinks'
import { conceptPaths } from './conceptPaths'
import { chemistryLifeCases } from '../data/chemistry/lifeCases'
import { substances } from '../data/chemistry/substances'
import { historyEventPath, historyInquiryPath, historyPath, scienceHistories } from '../data/history'
import { historyInquiries } from '../data/history/inquiries'
import { historyTrails } from '../data/history/trails'
import { historySubjects, historyTopics } from '../data/history/types'
import { projects } from '../data/projects'
import { formulas, units } from '../data/physics/reference'
import { subjects } from '../data/subjects'
import type { SubjectId } from '../types/curriculum'
import { diagnosisLessons } from './diagnosis'
import { normalizeSearch, searchCatalog } from './catalog'

interface SearchHit {
  title: string
  path: string
  label: string
  lesson?: true
}

interface SearchEntry extends SearchHit {
  terms: string[]
  aliases?: string[]
}

const subjectName = (id: SubjectId) => subjects.find(subject => subject.id === id)!.name
const entries: SearchEntry[] = [
  {title:'化学证据与推理',label:'化学',path:'/reasoning/chemistry',terms:['推理练习','化学推断题']},
  {title:'化学回练',label:'化学',path:'/chem-review',terms:['化学错题','课内判断']},
  {title:'数学证明与推理',label:'数学',path:'/reasoning/math',terms:['推理练习','数学证明题']},
  {title:'物理实验与推理',label:'物理',path:'/reasoning/physics',terms:['推理练习','物理实验题']},
  ...reasoning.map(r=>({title:r.title,label:subjectName(r.subject)+' · 逐步推理',path:reasoningPath(r),terms:[r.question,'推理练习',r.number]})),
  {title:'数学与物理读图探究',label:'跨学科',path:'/graphs',terms:['函数图像','读图题','物理图像']},
  ...graphs.map(g=>({title:g.title,label:'数学与物理 · '+g.kind,path:graphPath(g.id),terms:[g.question,g.x,g.y,g.kind,g.setup,'读图探究']})),
  ...subjects.map(s=>({title:s.name+'本节必记',label:'按章连读',path:'/compare?subject='+s.id+'&mode=read',terms:[s.name,'知识点速记','整章必记','打印复习','背诵']})),
  {title:'实验报告',label:'动画实验室',path:'/animations?report=1',terms:['写实验报告','实验数据对照','下载报告','控制变量']},
  ...subjects.map(s=>({title:s.name+'易混概念复习',label:'按章自测',path:'/compare?subject='+s.id,terms:[s.name,'概念辨析','章节复习','自测卡']})),
  ...diagnosisLessons.map(({book,chapter,task,path})=>({
    title:task.title, path, label:subjectName(book.subject)+' · 错因诊断 · '+chapter.title,
    terms:[subjectName(book.subject), '错因诊断', chapter.title, task.prompt, task.check],
  })),
  ...historySubjects.flatMap(subject => {
    const collection = scienceHistories[subject]
    const path = historyPath(subject)
    return [
      { title: collection.title, path, label: subjectName(subject) + ' · 拓展', terms: [subjectName(subject), '科学发展史'] },
      ...historyTrails[subject].map(trail => ({
        title: trail.title, path: historyEventPath(subject, trail.stops[0][0], trail.id),
        label: subjectName(subject) + ' · 科学史专题',
        terms: [subjectName(subject), '科学史', '专题导读', trail.question],
      })),
      ...collection.events.flatMap(event => {
        const story = {
          title: event.title, path: historyEventPath(subject, event.id),
          label: subjectName(subject) + ' · 科学史 · ' + event.date,
          terms: [subjectName(subject), '科学史', historyTopics[event.topic], event.question, event.date],
        }
        const inquiry = historyInquiries[event.id]
        const task = workshops[event.id]
        const hits = [story]
        if (task) hits.push({
          title: task.title, path: story.path + '&view=workshop',
          label: subjectName(subject) + ' · 动手拓展',
          terms: [subjectName(subject), '动手拓展', event.title, task.setup, task.goal, task.transfer],
        })
        if (!inquiry) return hits
        return [...hits, {
          title: inquiry.title, path: historyInquiryPath(subject, event.id),
          label: subjectName(subject) + ' · 证据练习',
          terms: [subjectName(subject), '证据练习', event.title, ...inquiry.tasks.map(task => task.label)],
        }]
      }),
    ]
  }),
  ...(Object.keys(animationTopics) as AnimationId[]).map(id => ({
    title: animationTopics[id], path: '/animations/' + id,
    label: subjectName(registry[id].subject) + ' · 互动实验',
    terms: [subjectName(registry[id].subject), '互动动画', animationGuides[id].summary, challenges[id]?.title ?? puzzles[id]?.title ?? predictions[id]?.title ?? '', challenges[id]?.question ?? puzzles[id]?.question ?? predictions[id]?.question ?? ''],
    aliases: [...(animationGuides[id].aliases ?? [])],
  })),
  ...projects.map(item=>({
    title:item.title, path:'/projects/'+item.id, label:'生活探究 · '+item.topic,
    terms:['生活探究',item.topic,item.intro,item.problem,...item.lessons.map(([id])=>subjectName(id))],
  })),
  ...chemistryLifeCases.map(item=>({
    title: item.title, path: '/subject/chemistry/explore/life?case='+item.id,
    label: '化学与生活 · '+item.topic, terms: ['化学', item.scene, ...item.clues],
  })),
  ...chemistryResources.map(([id, title, description]) => ({
    title, path: chemistryResourcePath(id), label: '化学 · 学习工具',
    terms: [title, description, '化学'],
  })),
  ...substances.map(([, category, formula, name]) => ({
    title: name, path: chemistryResourcePath('substances') + '?q=' + encodeURIComponent(name),
    label: '化学 · 常见物质 · ' + formula, terms: ['化学', category, formula], aliases: [formula],
  })),
  {title:'趣味数学',path:'/subject/math/fun',label:'数学 · 预测与验证',terms:['数学实验','数学生活']},
  { title:'趣味物理', path:'/subject/physics/fun', label:'物理 · 预测与验证', terms:['物理实验','趣味物理'] },
  ...formulas.map(([, , title]) => ({
    title, path: '/subject/physics/reference?q=' + encodeURIComponent(title),
    label: '物理 · 公式速查', terms: ['物理', '物理公式'],
  })),
  ...conceptPaths.map(p=>({
    title:p.title, path:'/paths?topic='+p.id, label:subjectName(p.subject)+' · 概念学习路径',
    terms:[subjectName(p.subject),'概念学习路径','概念图谱',...p.terms],
  })),
  ...units.map(([, , title, notation]) => ({
    title, path: '/subject/physics/reference?mode=units&q=' + encodeURIComponent(title),
    label: '物理 · 单位速查', terms: ['物理', '单位换算', notation],
  })),
]

const index = entries.map(({ terms, aliases = [], ...hit }) => ({
  hit, content: normalizeSearch([hit.title, ...terms, ...aliases].join(' ')), aliases: aliases.map(normalizeSearch),
}))

export function searchSite(query: string): SearchHit[] {
  const normalized = normalizeSearch(query).trim().replace(/\s+/g, ' ')
  if (!normalized) return []
  const terms = normalized.split(' ')
  function titleScore(value: string) {
    const title = normalizeSearch(value)
    if (title === normalized) return 4
    if (title.startsWith(normalized)) return 3
    if (title.includes(normalized)) return 2
    return terms.every(term => title.includes(term)) ? 1 : 0
  }
  const course = searchCatalog(query).map(({ section, path, label }) => ({
    hit: { title: section.title, path, label, lesson: true as const }, rank: titleScore(section.title),
  }))
  const resources = index.filter(entry => terms.every(term => entry.content.includes(term))).map(entry => ({
    hit: entry.hit, rank: entry.aliases.includes(normalized) ? 4 : titleScore(entry.hit.title),
  }))
  return [...course, ...resources].sort((a, b) => b.rank - a.rank).map(({ hit }) => hit)
}
