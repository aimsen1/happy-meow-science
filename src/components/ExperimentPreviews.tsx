import { Link } from 'react-router-dom'
import { animationTopics } from '../data/animationTopics'
import { catalog } from '../lib/catalog'
import { subjects } from '../data/subjects'

export function ExperimentPreviews({ all = false }: { all?: boolean }) {
  const rows = catalog.filter(row => row.section.animationIds.length > 0)
  const selected = all ? rows : subjects.flatMap(s => rows.filter(row => row.book.subject === s.id).slice(0, 1))
  return <section className="experiment-previews"><h2>实验预习</h2><div className="subject-grid">
    {selected.map(row => <Link key={row.path} to={row.path} className={'subject-card ' + row.book.subject}>
      <div className="card-top"><small>{row.label}</small><h3>{animationTopics[row.section.animationIds[0] as keyof typeof animationTopics]}</h3></div>
      <div className="card-bottom">预习本节知识</div></Link>)}
  </div></section>
}
