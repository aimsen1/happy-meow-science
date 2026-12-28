import { Link } from 'react-router-dom'
import { projects } from '../data/projects'
import { catalog } from '../lib/catalog'
import type { AnimationId } from './animations/registry'

export function ProjectLinks(props: {lesson:string} | {lab:AnimationId}) {
  const row = 'lesson' in props ? catalog.find(r=>r.path===props.lesson) : undefined
  const related = projects.filter(p=>'lab' in props ? p.lab===props.lab :
    row && p.lessons.some(([subject,number])=>subject===row.book.subject && number===row.number))
  if(!related.length) return null
  return <nav aria-label="关联生活探究" className="my-4 space-y-2">
    {related.map(p=><Link className="text-link block" key={p.id} to={'/projects/'+p.id}>
      生活探究 · {p.title}
    </Link>)}
  </nav>
}
