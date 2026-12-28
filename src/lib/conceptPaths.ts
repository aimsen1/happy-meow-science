import { catalog, normalizeSearch } from './catalog'
import { pathIndex } from '../data/pathIndex'
import { scienceHistories } from '../data/history'
import { animationTopics } from '../data/animationTopics'

export const conceptPaths=pathIndex.map(entry=>{
  const steps=entry.paths.map(path=>catalog.find(r=>r.path===path)!)
  const subject=steps[0].book.subject
  const storyEvent=scienceHistories[subject].events.find(e=>e.id===entry.story)!
  const terms=[entry.title,entry.keywords,animationTopics[entry.lab],storyEvent.title,...steps.map(r=>r.section.title)]
  return {...entry,steps,subject,storyEvent,terms}
})

export function matchingPaths(subject:string,grade:string,q:string){
  const words=normalizeSearch(q).split(/\s+/).filter(Boolean)
  return conceptPaths.filter(p=>
    (!subject||p.subject===subject)&&(!grade||p.steps.some(r=>String(r.book.grade)===grade))&&
    words.every(word=>normalizeSearch(p.terms.join(' ')).includes(word)))
}
